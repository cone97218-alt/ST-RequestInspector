import {
  EXTENSION_SOURCE_NAMES,
  EXTENSION_SOURCE_PREFIXES,
  FINISH_REASON_LABELS,
  PARAM_LABELS,
  ROLE_META,
} from '../constants.js';

export const LEAD_LENGTH = 110;
const REDACTED = '[redacted]';

export function escapeHtml(str) {
  return String(str ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

export function formatCount(value) {
  if (typeof value !== 'number' || !Number.isFinite(value)) return '0';
  return value.toLocaleString('zh-CN');
}

export function formatBytes(bytes) {
  if (typeof bytes !== 'number' || !Number.isFinite(bytes) || bytes < 0) return '';
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
}

export function formatClock(ms) {
  if (!ms) return '';
  const d = new Date(ms);
  const pad = (n) => String(n).padStart(2, '0');
  return `${pad(d.getHours())}:${pad(d.getMinutes())}:${pad(d.getSeconds())}`;
}

export function formatDateTime(ms) {
  if (!ms) return '';
  const d = new Date(ms);
  const pad = (n) => String(n).padStart(2, '0');
  return `${pad(d.getMonth() + 1)}-${pad(d.getDate())} ${pad(d.getHours())}:${pad(d.getMinutes())}:${pad(d.getSeconds())}`;
}

export function clip(text, max = LEAD_LENGTH) {
  const s = String(text ?? '');
  return s.length <= max ? s : `${s.slice(0, max - 1)}…`;
}

export function firstLine(text, max = LEAD_LENGTH) {
  const line = String(text ?? '')
    .split('\n')
    .map((l) => l.trim())
    .find(Boolean) || '';
  return clip(line, max);
}

export function leadNear(text, offset, max = LEAD_LENGTH) {
  const s = String(text ?? '').trim();
  if (s.length <= max) return { lead: s, offset: Math.min(offset, s.length) };
  const start = Math.max(0, Math.min(offset - 24, s.length - max));
  const prefix = start > 0 ? '…' : '';
  const suffix = start + max < s.length ? '…' : '';
  const slice = s.slice(start, start + max - prefix.length - suffix.length);
  return {
    lead: `${prefix}${slice}${suffix}`,
    offset: Math.max(0, offset - start + prefix.length),
  };
}

export function isScalar(value) {
  return value === null || (typeof value !== 'object' && typeof value !== 'function');
}

export function prettyJson(value) {
  try {
    return JSON.stringify(value, null, 2);
  } catch {
    return String(value);
  }
}

export function compactJson(value) {
  try {
    return JSON.stringify(value);
  } catch {
    return String(value);
  }
}

export function getRoleMeta(role) {
  const key = String(role || 'system').toLowerCase();
  return ROLE_META[key] || { label: role || '消息', short: role || '消息', tone: 'system', icon: 'fa-message' };
}

export function getParamMeta(key) {
  const raw = String(key || '');
  const lower = raw.toLowerCase();
  return PARAM_LABELS[lower] || { label: raw, tip: `原始参数字段：${raw}` };
}

export function formatParamValue(value) {
  if (typeof value === 'boolean') return value ? '开启' : '关闭';
  if (value === null || value === undefined) return '无';
  if (typeof value === 'number') return String(value);
  if (typeof value === 'string') return value;
  if (Array.isArray(value)) {
    if (value.length === 0) return '空列表';
    if (value.every(isScalar)) return value.join('、');
    return `${value.length} 项`;
  }
  return clip(compactJson(value), 48);
}

export function formatFinishReason(reason) {
  if (!reason) return '';
  return FINISH_REASON_LABELS[reason] || reason;
}

export function promptName(identifier, promptNames) {
  if (identifier === undefined || identifier === null) return '';
  return (promptNames && promptNames[identifier]) || identifier;
}

export function pieceName(piece, promptNames) {
  const notes = [];
  let name = '';
  let category = 'other';

  if (piece.type === 'chat') {
    category = 'chat';
    name = piece.messageId === undefined ? '聊天记录' : `聊天 #${piece.messageId}`;
  } else if (piece.type === 'prompt') {
    category = 'preset';
    name = promptName(piece.identifier, promptNames) || '预设条目';
  } else {
    const key = piece.identifier ?? '';
    const known = EXTENSION_SOURCE_NAMES[key]
      || EXTENSION_SOURCE_PREFIXES.find(([prefix]) => key.startsWith(prefix))?.[1];
    category = 'world';
    name = known || key || '扩展注入';
    if (!known) {
      notes.push('扩展');
    }
  }

  if (piece.depth !== undefined) {
    notes.push(`深度 ${piece.depth}`);
  }
  const attached = (piece.attached || []).map((entry) => promptName(entry.identifier, promptNames)).filter(Boolean);
  if (attached.length > 0) {
    notes.push(`附带 ${attached.join('、')}`);
  }
  return { name, note: notes.join(' · '), category };
}

export function logLabel(entry) {
  const time = formatClock(entry.timestampMs);
  const model = entry.model || entry.source || '未知模型';
  const status = entry.ok === false ? ' [失败]' : '';
  return `#${entry.id} · ${time} · ${clip(model, 26)}${status}`;
}

export function hasInlineMedia(request) {
  const inline = (parts) => (parts || []).some((part) => (
    part.type === 'toolResult'
      ? inline(part.parts)
      : part.type === 'media' && part.encodedLength !== undefined
  ));
  return inline(request?.system) || (request?.messages || []).some((m) => inline(m.parts));
}

export function buildCurl(http, body) {
  if (!http || http.transport !== 'http') return null;
  const quoteSingle = (v) => `'${String(v).replaceAll("'", "'\\''")}'`;
  const escapeDouble = (v) => String(v).replace(/[\\"$`]/gu, '\\$&');
  const variable = (prefix, name) => `${prefix}_${String(name).toUpperCase().replace(/[^A-Z0-9]+/gu, '_')}`;

  const quoteUrl = (url) => {
    const query = url.indexOf('?');
    if (query < 0 || !url.includes(`=${REDACTED}`)) return quoteSingle(url);
    const params = url.slice(query + 1).split('&').map((param) => {
      const eq = param.indexOf('=');
      const name = eq >= 0 ? param.slice(0, eq) : param;
      return param === `${name}=${REDACTED}`
        ? `${escapeDouble(name)}=$${variable('QUERY', name)}`
        : escapeDouble(param);
    });
    return `"${escapeDouble(url.slice(0, query + 1))}${params.join('&')}"`;
  };

  const linesSet = new Set(String(body || '').split('\n'));
  let end = 'TT_REQUEST_BODY';
  for (let i = 1; linesSet.has(end); i++) end = `TT_REQUEST_BODY_${i}`;

  const lines = [
    `curl -X ${http.method} ${quoteUrl(http.url)}`,
    ...(http.headers || []).map(({ name, value }) => `-H ${
      value === REDACTED
        ? `"${escapeDouble(`${name}: `)}$${variable('HEADER', name)}"`
        : quoteSingle(`${name}: ${value}`)
    }`),
    `--data-binary @- <<${quoteSingle(end)}`,
  ];
  return `${lines.join(' \\\n  ')}\n${body}\n${end}\n`;
}

export function highlightNeedleHtml(text, needle) {
  const raw = String(text ?? '');
  if (!needle) return escapeHtml(raw);
  const lower = raw.toLowerCase();
  const q = needle.toLowerCase();
  let out = '';
  let from = 0;
  while (from < raw.length) {
    const idx = lower.indexOf(q, from);
    if (idx < 0) {
      out += escapeHtml(raw.slice(from));
      break;
    }
    if (idx > from) out += escapeHtml(raw.slice(from, idx));
    out += `<mark class="ri-mark">${escapeHtml(raw.slice(idx, idx + q.length))}</mark>`;
    from = idx + q.length;
  }
  return out;
}
