import {
  clip,
  escapeHtml,
  firstLine,
  formatCount,
  formatFinishReason,
  getRoleMeta,
  highlightNeedleHtml,
  prettyJson,
} from '../core/format.js';
import { requestMessages } from '../core/outline.js';

function rowToReaderHtml(row, needle) {
  const b = row.body;
  const tagsHtml = (row.tags || []).map((t) => `<span class="ri-row-tag">${escapeHtml(t)}</span>`).join('');
  const tokenHtml = row.tokens !== null && row.tokens !== undefined
    ? `<span class="ri-token-pill">${formatCount(row.tokens)} tok</span>`
    : '';

  let contentHtml = '';
  if (!b) {
    contentHtml = row.lead ? `<div class="ri-reader-prose">${highlightNeedleHtml(row.lead, needle)}</div>` : '';
  } else if (b.kind === 'text') {
    contentHtml = `<div class="ri-reader-prose">${highlightNeedleHtml(b.text, needle)}</div>`;
  } else if (b.kind === 'json') {
    contentHtml = `<pre class="ri-reader-code">${highlightNeedleHtml(prettyJson(b.value), needle)}</pre>`;
  } else if (b.kind === 'tool') {
    contentHtml = `
      ${b.description ? `<div class="ri-reader-prose" style="margin-bottom:8px;">${highlightNeedleHtml(b.description, needle)}</div>` : ''}
      ${b.schema ? `<pre class="ri-reader-code">${highlightNeedleHtml(prettyJson(b.schema), needle)}</pre>` : ''}
    `;
  }

  return `
    <div class="ri-reader-seg">
      <div class="ri-reader-seg-head">
        <div class="ri-reader-seg-meta">
          ${row.name ? `<span class="ri-reader-seg-name">${escapeHtml(row.name)}</span>` : ''}
          ${row.note ? `<span class="ri-row-note">${escapeHtml(row.note)}</span>` : ''}
          ${tagsHtml}
        </div>
        <div class="ri-reader-seg-right">
          ${tokenHtml}
          <button type="button" class="ri-mini-btn" data-ri-locate-row="${escapeHtml(row.id)}" title="查看来源并定位">
            <i class="fa-solid fa-location-crosshairs"></i> 定位
          </button>
          <button type="button" class="ri-mini-btn" data-ri-copy-row="${escapeHtml(row.id)}" title="复制此段">
            <i class="fa-regular fa-copy"></i>
          </button>
        </div>
      </div>
      ${contentHtml}
    </div>
  `;
}

function summarizeMessage(message) {
  const names = message.rows.map((r) => r.name).filter(Boolean);
  const firstText = message.rows.map((r) => r.lead || (r.body?.kind === 'text' ? firstLine(r.body.text, 90) : '')).find(Boolean) || '';
  const prefix = names.length > 0 ? `[${names.slice(0, 2).join(' / ')}${names.length > 2 ? '…' : ''}] ` : '';
  return clip(`${prefix}${firstText}`, 110);
}

function messageToReaderHtml(message, index, { needle, collapsedSet }) {
  const roleMeta = getRoleMeta(message.role);
  const isCollapsed = collapsedSet.has(message.id);
  const tokenHtml = message.tokens !== null && message.tokens !== undefined
    ? `<span class="ri-token-pill">${formatCount(message.tokens)} tok</span>`
    : '';
  const summary = isCollapsed ? summarizeMessage(message) : '';

  return `
    <article class="ri-reader-block${isCollapsed ? ' is-collapsed' : ''}" data-tone="${roleMeta.tone}">
      <div class="ri-reader-block-head" role="button" tabindex="0" data-ri-reader-toggle="${escapeHtml(message.id)}">
        <span class="ri-role-tag">
          <i class="fa-solid fa-chevron-${isCollapsed ? 'right' : 'down'} ri-reader-chev"></i>
          <span class="ri-reader-idx">#${index + 1}</span>
          <i class="fa-solid ${roleMeta.icon}"></i>
          <span>${escapeHtml(roleMeta.label)}</span>
        </span>
        <span class="ri-msg-meta">
          ${message.note ? `<span>${escapeHtml(message.note)}</span>` : ''}
          ${tokenHtml}
        </span>
      </div>
      ${isCollapsed
        ? (summary ? `<div class="ri-reader-collapsed-preview" role="button" tabindex="0" data-ri-reader-toggle="${escapeHtml(message.id)}">${highlightNeedleHtml(summary, needle)}</div>` : '')
        : `<div class="ri-reader-block-body">${message.rows.map((r) => rowToReaderHtml(r, needle)).join('')}</div>`}
    </article>
  `;
}

export function allReaderBlockIds(outline) {
  const ids = new Set();
  for (const m of requestMessages(outline)) ids.add(m.id);
  for (const m of (outline.response?.messages || [])) ids.add(m.id);
  return ids;
}

export function renderReaderView(outline, state) {
  const messages = requestMessages(outline);
  const parts = [];

  parts.push(`
    <div class="ri-section-title">
      <span class="ri-section-title-left"><i class="fa-solid fa-book-open"></i> 完整发送内容（共 ${messages.length} 段 · 点击任意标题可折叠）</span>
    </div>
  `);

  if (messages.length === 0) {
    parts.push(`<div class="ri-empty"><i class="fa-solid fa-magnifying-glass"></i><span>没有可阅读的发送内容</span></div>`);
  } else {
    parts.push(`<div class="ri-reader-stream">${messages.map((m, i) => messageToReaderHtml(m, i, state)).join('')}</div>`);
  }

  if (outline.response && outline.response.messages.length > 0) {
    const finish = formatFinishReason(outline.response.finishReason);
    parts.push(`
      <div class="ri-section-title" style="margin-top:8px;">
        <span class="ri-section-title-left"><i class="fa-solid fa-reply"></i> 模型返回内容</span>
        ${finish ? `<span class="ri-badge is-ok">${escapeHtml(finish)}</span>` : ''}
      </div>
      <div class="ri-reader-stream">
        ${outline.response.messages.map((m, i) => messageToReaderHtml(m, i, state)).join('')}
      </div>
    `);
  }

  return parts.join('');
}
