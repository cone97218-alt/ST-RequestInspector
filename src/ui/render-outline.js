import {
  clip,
  escapeHtml,
  formatCount,
  formatFinishReason,
  formatParamValue,
  getParamMeta,
  getRoleMeta,
  highlightNeedleHtml,
  prettyJson,
} from '../core/format.js';
import { changedRanges } from '../core/text-diff.js';

const TEXT_TRUNCATE_LIMIT = 4500;
const DIFF_CONTEXT_LINES = 3;

function renderRangesHtml(text, ranges, cls) {
  if (!ranges || ranges.length === 0) return escapeHtml(text);
  let out = '';
  let pos = 0;
  for (const r of ranges) {
    if (r.start > pos) out += escapeHtml(text.slice(pos, r.start));
    out += `<span class="${cls}">${escapeHtml(text.slice(r.start, r.end))}</span>`;
    pos = r.end;
  }
  if (pos < text.length) out += escapeHtml(text.slice(pos));
  return out;
}

function renderDiffBody(lines, needle) {
  const keep = new Array(lines.length).fill(false);
  for (let i = 0; i < lines.length; i++) {
    if (lines[i].op !== 'same') {
      for (let j = Math.max(0, i - DIFF_CONTEXT_LINES); j <= Math.min(lines.length - 1, i + DIFF_CONTEXT_LINES); j++) {
        keep[j] = true;
      }
    }
  }

  const html = [];
  let i = 0;
  while (i < lines.length) {
    if (!keep[i]) {
      let end = i;
      while (end < lines.length && !keep[end]) end += 1;
      html.push(`<div class="ri-diff-line is-skip">已省略 ${end - i} 行未变化内容</div>`);
      i = end;
      continue;
    }

    if (lines[i].op === 'removed') {
      const removed = [];
      while (i < lines.length && lines[i].op === 'removed') {
        removed.push(lines[i]);
        i += 1;
      }
      const added = [];
      while (i < lines.length && lines[i].op === 'added') {
        added.push(lines[i]);
        i += 1;
      }
      const pairCount = Math.min(removed.length, added.length);
      const ranges = [];
      for (let p = 0; p < pairCount; p++) {
        ranges.push(changedRanges(removed[p].text, added[p].text));
      }
      removed.forEach((line, idx) => {
        const r = idx < pairCount ? ranges[idx]?.before : null;
        const inner = r ? renderRangesHtml(line.text, r, 'ri-word-del') : highlightNeedleHtml(line.text, needle);
        html.push(`<div class="ri-diff-line is-del"><span class="ri-diff-gutter">−</span><span>${inner || ' '}</span></div>`);
      });
      added.forEach((line, idx) => {
        const r = idx < pairCount ? ranges[idx]?.after : null;
        const inner = r ? renderRangesHtml(line.text, r, 'ri-word-add') : highlightNeedleHtml(line.text, needle);
        html.push(`<div class="ri-diff-line is-add"><span class="ri-diff-gutter">+</span><span>${inner || ' '}</span></div>`);
      });
      continue;
    }

    const line = lines[i];
    const cls = line.op === 'added' ? 'is-add' : 'is-same';
    const sign = line.op === 'added' ? '+' : ' ';
    html.push(`<div class="ri-diff-line ${cls}"><span class="ri-diff-gutter">${sign}</span><span>${highlightNeedleHtml(line.text, needle) || ' '}</span></div>`);
    i += 1;
  }

  return `<div class="ri-diff-list">${html.join('')}</div>`;
}

function renderTableBody(entries, needle) {
  const rows = entries.map((entry) => {
    const meta = getParamMeta(entry.key);
    const valStr = formatParamValue(entry.value);
    let badge = '';
    if (entry.change?.kind === 'added') badge = '<span class="ri-change-sign is-add">+新增</span> ';
    else if (entry.change?.kind === 'removed') badge = '<span class="ri-change-sign is-del">−移除</span> ';
    else if (entry.change?.kind === 'changed') {
      badge = `<span class="ri-change-sign is-mod">~变更</span> <span class="ri-row-note">${escapeHtml(formatParamValue(entry.change.before))} → </span>`;
    }
    return `
      <tr title="${escapeHtml(meta.tip)}">
        <th>
          <div>${highlightNeedleHtml(meta.label, needle)}</div>
          ${meta.label !== entry.key ? `<div class="ri-param-key">${highlightNeedleHtml(entry.key, needle)}</div>` : ''}
        </th>
        <td>${badge}${highlightNeedleHtml(valStr, needle)}</td>
      </tr>
    `;
  });
  return `<table class="ri-kv-table"><tbody>${rows.join('')}</tbody></table>`;
}

function renderRowBody(row, state) {
  const b = row.body;
  if (!b) return '';
  const { needle, fullSet } = state;

  const toolbarBtns = [];
  toolbarBtns.push(`<button type="button" class="ri-mini-btn" data-ri-locate-row="${escapeHtml(row.id)}"><i class="fa-solid fa-location-crosshairs"></i> 定位</button>`);
  if (b.kind === 'text' || b.kind === 'json') {
    toolbarBtns.push(`<button type="button" class="ri-mini-btn" data-ri-copy-row="${escapeHtml(row.id)}"><i class="fa-regular fa-copy"></i> 复制</button>`);
    toolbarBtns.push(`<button type="button" class="ri-mini-btn" data-ri-view-row="${escapeHtml(row.id)}"><i class="fa-solid fa-expand"></i> 全屏</button>`);
  }
  if (row.path) {
    toolbarBtns.push(`<button type="button" class="ri-mini-btn" data-ri-reveal="${escapeHtml(row.path)}"><i class="fa-solid fa-code"></i> 报文</button>`);
  }
  const bar = toolbarBtns.length > 0 ? `<div class="ri-row-body-bar">${toolbarBtns.join('')}</div>` : '';

  if (b.kind === 'text') {
    const isFull = fullSet.has(row.id) || b.text.length <= TEXT_TRUNCATE_LIMIT;
    const shown = isFull ? b.text : b.text.slice(0, TEXT_TRUNCATE_LIMIT);
    const moreBtn = isFull
      ? ''
      : `<div style="margin-top:8px;"><button type="button" class="ri-mini-btn" data-ri-full-row="${escapeHtml(row.id)}">展开剩余 ${formatCount(b.text.length - TEXT_TRUNCATE_LIMIT)} 字</button></div>`;
    return `${bar}<pre class="ri-text-pre">${highlightNeedleHtml(shown, needle)}</pre>${moreBtn}`;
  }
  if (b.kind === 'json') {
    return `${bar}<pre class="ri-code-pre">${highlightNeedleHtml(prettyJson(b.value), needle)}</pre>`;
  }
  if (b.kind === 'table') {
    return renderTableBody(b.entries, needle);
  }
  if (b.kind === 'tool') {
    return `${bar}
      ${b.description ? `<pre class="ri-text-pre" style="margin-bottom:8px;">${highlightNeedleHtml(b.description, needle)}</pre>` : ''}
      ${b.schema ? `<pre class="ri-code-pre">${highlightNeedleHtml(prettyJson(b.schema), needle)}</pre>` : ''}
    `;
  }
  if (b.kind === 'diff') {
    return `${bar}${renderDiffBody(b.lines, needle)}`;
  }
  if (b.kind === 'rows') {
    return b.rows.map((sub) => renderRow(sub, state)).join('');
  }
  return '';
}

function renderChangePill(change) {
  if (!change) return '';
  if (change.kind === 'added') return '<span class="ri-change-sign is-add">+新增</span>';
  if (change.kind === 'removed') return '<span class="ri-change-sign is-del">−移除</span>';
  if (change.kind === 'changed') {
    const detail = (change.added || change.removed) ? ` +${change.added}/−${change.removed}` : '';
    return `<span class="ri-change-sign is-mod">~修改${detail}</span>`;
  }
  return '';
}

function renderRow(row, state) {
  const isOpen = state.expanded.has(row.id);
  const canOpen = Boolean(row.body);
  const changeAttr = row.change ? ` data-change="${row.change.kind}"` : '';
  const tagsHtml = (row.tags || []).map((t) => `<span class="ri-row-tag">${escapeHtml(t)}</span>`).join('');
  const tokenHtml = row.tokens !== null && row.tokens !== undefined
    ? `<span class="ri-token-pill">${formatCount(row.tokens)} tok</span>`
    : '';
  const leadHtml = row.lead
    ? `<div class="ri-row-lead${row.code ? ' is-code' : ''}">${highlightNeedleHtml(clip(row.lead, 130), state.needle)}</div>`
    : '';

  const isCodeBody = row.body && (row.body.kind === 'json' || row.body.kind === 'diff' || row.body.kind === 'tool');
  return `
    <div class="ri-row${isOpen ? ' is-open' : ''}"${changeAttr}>
      <div class="ri-row-trigger${canOpen ? '' : ' is-static'}" ${canOpen ? `role="button" tabindex="0" data-ri-toggle="${escapeHtml(row.id)}"` : ''}>
        <span class="ri-row-chevron">${canOpen ? '<i class="fa-solid fa-chevron-right"></i>' : '<i class="fa-solid fa-minus" style="opacity:.35"></i>'}</span>
        <div class="ri-row-main">
          ${(row.name || row.note || tagsHtml) ? `
            <div class="ri-row-top">
              ${row.name ? `<span class="ri-row-name">${highlightNeedleHtml(row.name, state.needle)}</span>` : ''}
              ${row.note ? `<span class="ri-row-note">${highlightNeedleHtml(row.note, state.needle)}</span>` : ''}
              ${tagsHtml}
            </div>
          ` : ''}
          ${!isOpen ? leadHtml : ''}
        </div>
        <div class="ri-row-right">
          ${renderChangePill(row.change)}
          ${tokenHtml}
        </div>
      </div>
      ${isOpen && canOpen ? `<div class="ri-row-body${isCodeBody ? ' is-code-body' : ''}">${renderRowBody(row, state)}</div>` : ''}
    </div>
  `;
}

function renderMessageCard(message, state) {
  const roleMeta = getRoleMeta(message.role);
  const tokenHtml = message.tokens !== null && message.tokens !== undefined
    ? `<span class="ri-token-pill">${formatCount(message.tokens)} tok</span>`
    : '';
  return `
    <section class="ri-msg-card" data-tone="${roleMeta.tone}">
      <div class="ri-msg-head">
        <span class="ri-role-tag">
          <i class="fa-solid ${roleMeta.icon}"></i>
          <span>${escapeHtml(roleMeta.label)}</span>
        </span>
        <span class="ri-msg-meta">
          ${message.note ? `<span>${escapeHtml(message.note)}</span>` : ''}
          ${tokenHtml}
        </span>
      </div>
      <div>${message.rows.map((row) => renderRow(row, state)).join('')}</div>
    </section>
  `;
}

function renderFoldCard(fold, state) {
  const isOpen = state.expanded.has(fold.id);
  const changeIcon = fold.change === 'added'
    ? '<span class="ri-change-sign is-add">+</span>'
    : fold.change === 'removed'
      ? '<span class="ri-change-sign is-del">−</span>'
      : '<i class="fa-solid fa-layer-group"></i>';
  const tokenHtml = fold.tokens !== null && fold.tokens !== undefined
    ? `<span class="ri-token-pill">${formatCount(fold.tokens)} tok</span>`
    : '';

  return `
    <div class="ri-fold">
      <div class="ri-fold-trigger" role="button" tabindex="0" data-ri-toggle="${escapeHtml(fold.id)}">
        <span class="ri-fold-left">
          <i class="fa-solid fa-chevron-${isOpen ? 'down' : 'right'}" style="font-size:11px;opacity:.7;flex-shrink:0;"></i>
          ${changeIcon}
          <strong style="color:var(--ri-text);font-weight:600;flex-shrink:0;">${escapeHtml(fold.label)}</strong>
          ${fold.note ? `<span class="ri-row-note" style="overflow:hidden;text-overflow:ellipsis;white-space:nowrap;">${escapeHtml(fold.note)}</span>` : ''}
        </span>
        ${tokenHtml}
      </div>
      ${isOpen ? `<div class="ri-fold-body">${fold.messages.map((m) => renderMessageCard(m, state)).join('')}</div>` : ''}
    </div>
  `;
}

export function renderOutlineView(outline, state) {
  const parts = [];

  if (outline.head.length > 0) {
    parts.push(`
      <div class="ri-section-title">
        <span class="ri-section-title-left"><i class="fa-solid fa-sliders"></i> 参数与工具配置</span>
      </div>
      <section class="ri-msg-card" data-tone="tool">
        ${outline.head.map((row) => renderRow(row, state)).join('')}
      </section>
    `);
  }

  parts.push(`
    <div class="ri-section-title">
      <span class="ri-section-title-left"><i class="fa-solid fa-list-ul"></i> 发送内容清单 (${outline.messageCount} 段)</span>
    </div>
  `);

  if (outline.items.length === 0) {
    parts.push(`<div class="ri-empty"><i class="fa-solid fa-magnifying-glass"></i><span>当前筛选条件下没有匹配内容</span></div>`);
  } else {
    for (const item of outline.items) {
      if (item.kind === 'message') parts.push(renderMessageCard(item.message, state));
      else parts.push(renderFoldCard(item.fold, state));
    }
  }

  if (outline.response && outline.response.messages.length > 0) {
    const finish = formatFinishReason(outline.response.finishReason);
    parts.push(`
      <div class="ri-section-title" style="margin-top:6px;">
        <span class="ri-section-title-left"><i class="fa-solid fa-reply"></i> 模型返回内容</span>
        ${finish ? `<span class="ri-badge is-ok">${escapeHtml(finish)}</span>` : ''}
      </div>
    `);
    for (const m of outline.response.messages) {
      parts.push(renderMessageCard(m, state));
    }
  }

  return parts.join('');
}

export function collectRowLookup(outline) {
  const map = new Map();
  const visitRow = (r) => {
    map.set(r.id, r);
    if (r.body?.kind === 'rows') r.body.rows.forEach(visitRow);
  };
  outline.head.forEach(visitRow);
  for (const item of outline.items) {
    const msgs = item.kind === 'message' ? [item.message] : item.fold.messages;
    msgs.forEach((m) => m.rows.forEach(visitRow));
  }
  (outline.response?.messages || []).forEach((m) => m.rows.forEach(visitRow));
  return map;
}
