import {
  escapeHtml,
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
  const hasHeader = Boolean(row.name || row.note || tagsHtml || tokenHtml);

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
      ${hasHeader ? `
        <div class="ri-reader-seg-head">
          <div class="ri-reader-seg-meta">
            ${row.name ? `<span class="ri-reader-seg-name">${escapeHtml(row.name)}</span>` : ''}
            ${row.note ? `<span class="ri-row-note">${escapeHtml(row.note)}</span>` : ''}
            ${tagsHtml}
          </div>
          <div class="ri-reader-seg-right">
            ${tokenHtml}
            <button type="button" class="ri-mini-btn" data-ri-copy-row="${escapeHtml(row.id)}" title="复制此段"><i class="fa-regular fa-copy"></i></button>
          </div>
        </div>
      ` : ''}
      ${contentHtml}
    </div>
  `;
}

function messageToReaderHtml(message, index, needle) {
  const roleMeta = getRoleMeta(message.role);
  const tokenHtml = message.tokens !== null && message.tokens !== undefined
    ? `<span class="ri-token-pill">${formatCount(message.tokens)} tok</span>`
    : '';

  return `
    <article class="ri-reader-block" data-tone="${roleMeta.tone}">
      <div class="ri-reader-block-head">
        <span class="ri-role-tag">
          <span class="ri-reader-idx">#${index + 1}</span>
          <i class="fa-solid ${roleMeta.icon}"></i>
          <span>${escapeHtml(roleMeta.label)}</span>
        </span>
        <span class="ri-msg-meta">
          ${message.note ? `<span>${escapeHtml(message.note)}</span>` : ''}
          ${tokenHtml}
        </span>
      </div>
      <div class="ri-reader-block-body">
        ${message.rows.map((r) => rowToReaderHtml(r, needle)).join('')}
      </div>
    </article>
  `;
}

export function renderReaderView(outline, { needle }) {
  const messages = requestMessages(outline);
  const parts = [];

  parts.push(`
    <div class="ri-section-title">
      <span class="ri-section-title-left"><i class="fa-solid fa-book-open"></i> 完整发送内容（按实际发送顺序 · 共 ${messages.length} 段）</span>
    </div>
  `);

  if (messages.length === 0) {
    parts.push(`<div class="ri-empty"><i class="fa-solid fa-magnifying-glass"></i><span>没有可阅读的发送内容</span></div>`);
  } else {
    parts.push(`<div class="ri-reader-stream">${messages.map((m, i) => messageToReaderHtml(m, i, needle)).join('')}</div>`);
  }

  if (outline.response && outline.response.messages.length > 0) {
    const finish = formatFinishReason(outline.response.finishReason);
    parts.push(`
      <div class="ri-section-title" style="margin-top:8px;">
        <span class="ri-section-title-left"><i class="fa-solid fa-reply"></i> 模型返回内容</span>
        ${finish ? `<span class="ri-badge is-ok">${escapeHtml(finish)}</span>` : ''}
      </div>
      <div class="ri-reader-stream">
        ${outline.response.messages.map((m, i) => messageToReaderHtml(m, i, needle)).join('')}
      </div>
    `);
  }

  return parts.join('');
}
