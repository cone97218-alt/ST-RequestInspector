import {
  clip,
  escapeHtml,
  formatCount,
  formatParamValue,
  getParamMeta,
  highlightNeedleHtml,
} from '../core/format.js';
import { parseJsonSafe, parseSseEvents, searchJsonTree } from '../core/json-tree.js';

const MAX_CHILDREN_BATCH = 80;

function jsonScalarHtml(value, needle) {
  if (value === null) return '<span class="ri-json-bool">null</span>';
  if (typeof value === 'boolean') return `<span class="ri-json-bool">${String(value)}</span>`;
  if (typeof value === 'number') return `<span class="ri-json-num">${String(value)}</span>`;
  const str = String(value);
  return `<span class="ri-json-str">"${highlightNeedleHtml(clip(str, 260), needle)}"</span>`;
}

function summarizeContainer(val) {
  if (Array.isArray(val)) return `[ ${val.length} 项 ]`;
  const keys = Object.keys(val || {});
  const preview = keys.slice(0, 3).join(', ');
  return `{ ${keys.length} 字段${preview ? `: ${preview}${keys.length > 3 ? '…' : ''}` : ''} }`;
}

function renderJsonNode(value, keyLabel, path, state, depth = 0) {
  const { openNodes, keepSet, needle, prefix } = state;
  if (keepSet && path && !keepSet.has(path)) return '';

  const nodeId = `${prefix}:${path || '$root'}`;
  const isContainer = value !== null && typeof value === 'object';
  const keyHtml = keyLabel !== null
    ? `<span class="ri-json-key">${highlightNeedleHtml(keyLabel, needle)}</span><span class="ri-json-dim">: </span>`
    : '';

  if (!isContainer) {
    return `<div class="ri-json-node">${keyHtml}${jsonScalarHtml(value, needle)}</div>`;
  }

  const isOpen = openNodes.has(nodeId) || (keepSet !== null) || depth === 0;
  const chevron = `<i class="fa-solid fa-chevron-${isOpen ? 'down' : 'right'}" style="font-size:10px;opacity:.65;width:11px;"></i>`;
  const summary = `<span class="ri-json-dim">${escapeHtml(summarizeContainer(value))}</span>`;

  let childrenHtml = '';
  if (isOpen) {
    const entries = Array.isArray(value)
      ? value.map((v, i) => [String(i), v, `${path}/${i}`])
      : Object.entries(value).map(([k, v]) => [k, v, `${path}/${k.replace(/~/g, '~0').replace(/\//g, '~1')}`]);

    const slice = entries.slice(0, MAX_CHILDREN_BATCH);
    const rendered = slice.map(([k, v, p]) => renderJsonNode(v, k, p, state, depth + 1)).join('');
    const extra = entries.length > MAX_CHILDREN_BATCH
      ? `<div class="ri-json-dim" style="padding:4px 0;">… 其余 ${formatCount(entries.length - MAX_CHILDREN_BATCH)} 项请点击右上角「查看完整报文」浏览</div>`
      : '';
    childrenHtml = `<div class="ri-json-children">${rendered}${extra}</div>`;
  }

  return `
    <div class="ri-json-node">
      <button type="button" class="ri-json-toggle" data-ri-json-toggle="${escapeHtml(nodeId)}">
        ${chevron}${keyHtml}${summary}
      </button>
      ${childrenHtml}
    </div>
  `;
}

export function renderPayloadView({ http, endpoint, parameters, rawState, openNodes, headersOpen, needle }) {
  const parts = [];

  // 1. 请求通道与地址卡片（人话化展示）
  const methodLabel = http?.transport === 'websocket' ? 'WebSocket' : (http?.method || 'POST');
  const url = http?.url || endpoint || '（未记录请求地址）';
  const headers = http?.headers || [];

  parts.push(`
    <div class="ri-section-title">
      <span class="ri-section-title-left"><i class="fa-solid fa-network-wired"></i> 请求通道与地址</span>
      <span class="ri-row-note">密钥字段已自动脱敏，可放心分享排查</span>
    </div>
    <div class="ri-http-card">
      <div class="ri-http-line">
        <span class="ri-http-method">${escapeHtml(methodLabel)}</span>
        <span class="ri-http-url">${highlightNeedleHtml(url, needle)}</span>
        ${headers.length > 0 ? `
          <button type="button" class="ri-mini-btn" data-ri-toggle-headers="1">
            <i class="fa-solid fa-chevron-${headersOpen ? 'down' : 'right'}"></i> 请求头 (${headers.length})
          </button>
        ` : ''}
      </div>
      ${headersOpen && headers.length > 0 ? `
        <table class="ri-kv-table" style="margin-top:4px;">
          <tbody>
            ${headers.map((h) => `
              <tr>
                <th>${highlightNeedleHtml(h.name, needle)}</th>
                <td>${highlightNeedleHtml(h.value, needle)}</td>
              </tr>
            `).join('')}
          </tbody>
        </table>
      ` : ''}
    </div>
  `);

  // 2. 人话参数速览卡片
  if (parameters && parameters.length > 0) {
    parts.push(`
      <div class="ri-section-title">
        <span class="ri-section-title-left"><i class="fa-solid fa-sliders"></i> 核心参数速览</span>
      </div>
      <div class="ri-param-grid">
        ${parameters.map((p) => {
          const meta = getParamMeta(p.key);
          return `
            <div class="ri-param-card" title="${escapeHtml(meta.tip)}">
              <div class="ri-param-label">
                <span>${escapeHtml(meta.label)}</span>
                ${meta.label !== p.key ? `<span class="ri-param-key">${escapeHtml(p.key)}</span>` : ''}
              </div>
              <div class="ri-param-val">${escapeHtml(formatParamValue(p.value))}</div>
            </div>
          `;
        }).join('')}
      </div>
    `);
  }

  // 3. 原始报文树
  if (!rawState || rawState.status === 'loading') {
    parts.push(`<div class="ri-empty"><i class="fa-solid fa-spinner fa-spin"></i><span>正在加载原始报文…</span></div>`);
    return parts.join('');
  }
  if (rawState.status === 'error') {
    parts.push(`<div class="ri-notice is-error">${escapeHtml(rawState.error)}</div>`);
    return parts.join('');
  }

  const payload = rawState.value;
  const reqObj = parseJsonSafe(payload.requestRaw);
  const reqSearch = needle ? searchJsonTree(reqObj, needle) : null;

  parts.push(`
    <div class="ri-section-title">
      <span class="ri-section-title-left">
        <i class="fa-solid fa-arrow-up-from-bracket"></i> 请求体报文 (JSON)
        ${reqSearch ? `<span class="ri-badge is-accent">命中 ${formatCount(reqSearch.count)} 处</span>` : ''}
      </span>
      <span style="display:inline-flex;gap:6px;">
        <button type="button" class="ri-mini-btn" data-ri-raw-view="request"><i class="fa-solid fa-expand"></i> 查看完整报文</button>
        <button type="button" class="ri-mini-btn" data-ri-raw-copy="request"><i class="fa-regular fa-copy"></i> 复制 JSON</button>
      </span>
    </div>
    <div class="ri-json-card">
      ${renderJsonNode(reqObj, 'request', '', { openNodes, keepSet: reqSearch?.keep || null, needle, prefix: 'req' })}
    </div>
  `);

  if (payload.responseRaw !== null && payload.responseRaw !== undefined) {
    const isSse = payload.responseRawKind === 'sse';
    const resObj = isSse ? parseSseEvents(payload.responseRaw) : parseJsonSafe(payload.responseRaw);
    const resSearch = needle ? searchJsonTree(resObj, needle) : null;
    const sseHint = isSse && Array.isArray(resObj) ? ` · 流式事件流 (${formatCount(resObj.length)} 个分片)` : '';

    parts.push(`
      <div class="ri-section-title" style="margin-top:4px;">
        <span class="ri-section-title-left">
          <i class="fa-solid fa-arrow-down-to-bracket"></i> 响应体报文${sseHint}
          ${resSearch ? `<span class="ri-badge is-accent">命中 ${formatCount(resSearch.count)} 处</span>` : ''}
        </span>
        <span style="display:inline-flex;gap:6px;">
          <button type="button" class="ri-mini-btn" data-ri-raw-view="response"><i class="fa-solid fa-expand"></i> 查看完整响应</button>
          <button type="button" class="ri-mini-btn" data-ri-raw-copy="response"><i class="fa-regular fa-copy"></i> 复制响应</button>
        </span>
      </div>
      <div class="ri-json-card">
        ${renderJsonNode(resObj, 'response', '', { openNodes, keepSet: resSearch?.keep || null, needle, prefix: 'res' })}
      </div>
    `);
  }

  return parts.join('');
}
