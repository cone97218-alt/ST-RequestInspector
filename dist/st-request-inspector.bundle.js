// ST-RequestInspector Bundle | build 0f42d17f | 2026-12-15T23:22:25.530Z
(function () {
  'use strict';
  const BUILD_HASH = '0f42d17f';

// === src/constants.js ===
const SCRIPT_ID = 'st-request-inspector';
const RUNTIME_KEY = Symbol.for('st-request-inspector-runtime');
const STYLE_ID = 'st-ri-style';
const ROOT_ID = 'st-ri-overlay';

const REPO_OWNER = 'cone97218-alt';
const REPO_NAME = 'ST-RequestInspector';
const BRANCH = 'main';
const BUNDLE_PATH = 'dist/st-request-inspector.bundle.js';
const VERSION_PATH = 'dist/version.json';

const IDB_NAME = 'st_ri_store_db';
const IDB_STORE = 'kv';
const PREFS_KEY = 'prefs_v1';
const LS_PREFS_KEY = 'st_ri_prefs_v1';

const LOADER_IDB_NAME = 'st_ri_loader_db';
const LOADER_IDB_STORE = 'kv';
const LOADER_KEY_CODE = 'loader_bundle_code';
const LOADER_KEY_HASH = 'loader_bundle_hash';
const LOADER_LS_HASH_KEY = 'st_ri_loader_hash';

const THEMES = [
  { id: 'smart', name: '酒馆自适应', desc: '跟随当前酒馆主题配色', dot: 'linear-gradient(135deg,#6b7280,#d97706)' },
  { id: 'kindle', name: 'Kindle 墨水屏', desc: '电子纸柔灰 · 极简护眼', dot: 'linear-gradient(135deg,#e9e7e0,#3f3f3c)' },
  { id: 'morandi-sage', name: '莫兰迪 · 灰绿', desc: '低饱和雾绿 · 温柔克制', dot: 'linear-gradient(135deg,#dce2d7,#5f7363)' },
  { id: 'morandi-rose', name: '莫兰迪 · 烟粉', desc: '干枯玫瑰雾 · 温润雅致', dot: 'linear-gradient(135deg,#ebdcdc,#9c666a)' },
  { id: 'morandi-blue', name: '莫兰迪 · 雾蓝', desc: '青黛灰蓝 · 沉静高级', dot: 'linear-gradient(135deg,#dce3ec,#526d82)' },
  { id: 'editorial', name: '极简纸墨', desc: '杂志浅白 · 清爽高对比', dot: 'linear-gradient(135deg,#faf9f6,#2563eb)' },
  { id: 'parchment', name: '暖雾羊皮纸', desc: '护眼米棕 · 长文阅读', dot: 'linear-gradient(135deg,#f4efe6,#b45309)' },
  { id: 'matcha', name: '京都抹茶和纸', desc: '温润竹青 · 自然清新', dot: 'linear-gradient(135deg,#e8eee2,#4a6b48)' },
  { id: 'obsidian', name: '午夜曜石', desc: '深邃暗夜 · 柔光玻璃', dot: 'linear-gradient(135deg,#11141c,#818cf8)' },
  { id: 'nordic', name: '静谧极光', desc: '北欧蓝灰 · 冷冽通透', dot: 'linear-gradient(135deg,#1c2433,#38bdf8)' },
  { id: 'espresso', name: '焦糖拿铁暗夜', desc: '暖黑咖啡 · 温润不刺眼', dot: 'linear-gradient(135deg,#231d19,#d49a6a)' },
  { id: 'plum-night', name: '暮色梅子暗夜', desc: '浆果深紫 · 柔和氛围', dot: 'linear-gradient(135deg,#211c2a,#c084fc)' },
];

const ROLE_META = {
  system: { label: '系统指令', short: '系统', tone: 'system', icon: 'fa-compass' },
  developer: { label: '系统指令', short: '系统', tone: 'system', icon: 'fa-compass' },
  user: { label: '用户输入', short: '用户', tone: 'user', icon: 'fa-user' },
  assistant: { label: '助手回复', short: '助手', tone: 'assistant', icon: 'fa-feather-pointed' },
  model: { label: '助手回复', short: '助手', tone: 'assistant', icon: 'fa-feather-pointed' },
  tool: { label: '工具交互', short: '工具', tone: 'tool', icon: 'fa-wrench' },
  function: { label: '工具交互', short: '工具', tone: 'tool', icon: 'fa-wrench' },
};

const PARAM_LABELS = {
  model: { label: '模型', tip: '本次调用的大语言模型标识' },
  temperature: { label: '采样温度', tip: '越高越有创意与随机性，越低越稳定严谨' },
  max_tokens: { label: '回复上限', tip: '单次回复最多生成的 Token 数量' },
  max_completion_tokens: { label: '回复上限', tip: '单次回复（含思考）最多生成的 Token 数量' },
  max_output_tokens: { label: '回复上限', tip: '单次输出最多生成的 Token 数量' },
  top_p: { label: '核采样 Top-P', tip: '仅从累计概率前 P 的候选词中抽样' },
  top_k: { label: 'Top-K 采样', tip: '每步仅从概率最高的前 K 个词中抽样' },
  min_p: { label: 'Min-P 过滤', tip: '过滤概率低于最高值一定比例的冷门词' },
  frequency_penalty: { label: '频率惩罚', tip: '正值降低重复用词，负值鼓励复用' },
  presence_penalty: { label: '存在惩罚', tip: '正值鼓励引入新话题与新词汇' },
  repetition_penalty: { label: '重复惩罚', tip: '大于 1 时抑制重复句式' },
  stream: { label: '流式输出', tip: '开启后逐字实时吐出，关闭则整段返回' },
  reasoning_effort: { label: '思考强度', tip: '控制模型深度思考的投入程度' },
  reasoning: { label: '思考配置', tip: '模型推理过程相关设置' },
  thinking: { label: '深度思考', tip: '开启或设定思考预算（Token 数）' },
  stop: { label: '停止词', tip: '生成遇到这些词时立即停止' },
  stop_sequences: { label: '停止词', tip: '生成遇到这些词时立即停止' },
  seed: { label: '随机种子', tip: '固定种子可让相同输入尽量产生一致结果' },
  n: { label: '候选数量', tip: '一次生成的回复版本数' },
  tool_choice: { label: '工具调用策略', tip: '控制模型是否自动或强制调用工具' },
  parallel_tool_calls: { label: '并行调用工具', tip: '允许模型在同一回合同时调用多个工具' },
  response_format: { label: '输出格式', tip: '约束模型返回 JSON 或特定结构' },
  service_tier: { label: '服务档位', tip: 'API 服务优先级或计费档位' },
  include_reasoning: { label: '返回思考', tip: '是否在响应中包含模型推理过程' },
  prompt_cache_key: { label: '缓存键', tip: '用于命中服务端上下文缓存的标识' },
};

const EXTENSION_SOURCE_NAMES = {
  '1_memory': '剧情摘要',
  '2_floating_prompt': '作者附言',
  '3_vectors': '向量记忆',
  '4_vectors_data_bank': '资料库',
  chromadb: '智能上下文',
  PERSONA_DESCRIPTION: '用户人设',
};

const EXTENSION_SOURCE_PREFIXES = [
  ['customDepthWI', '世界书'],
  ['DEPTH_PROMPT', '角色附言'],
];

const FINISH_REASON_LABELS = {
  stop: '正常完成',
  end_turn: '正常完成',
  length: '达到长度上限',
  max_tokens: '达到长度上限',
  MAX_TOKENS: '达到长度上限',
  STOP: '正常完成',
  tool_calls: '调用工具',
  tool_use: '调用工具',
  content_filter: '触发安全过滤',
  SAFETY: '触发安全过滤',
  RECITATION: '触发引用限制',
};

const CATEGORY_META = {
  preset: { label: '预设与规则', color: 'var(--ri-cat-preset)' },
  world: { label: '世界书与扩展', color: 'var(--ri-cat-world)' },
  chat: { label: '聊天记录', color: 'var(--ri-cat-chat)' },
  other: { label: '其他内容', color: 'var(--ri-cat-other)' },
};

// === src/host.js ===
const host = (window.parent && window.parent !== window) ? window.parent : window;
const doc = host.document;

function asElement(node) {
  if (!node) return null;
  if (node.nodeType === 1) return node;
  if (node.nodeType === 3 && node.parentElement) return node.parentElement;
  return null;
}

function createAbortController() {
  const Ctor = host.AbortController || AbortController;
  return new Ctor();
}

function getDevApi() {
  return host.__TAURITAVERN__?.api?.dev || null;
}

function notify(type, message, title = '请求查看器') {
  try {
    if (host.toastr && typeof host.toastr[type] === 'function') {
      host.toastr[type](String(message), title, { timeOut: type === 'error' ? 4500 : 2200 });
      return;
    }
  } catch {}
  if (type === 'error') {
    console.error(`[ST-RequestInspector] ${message}`);
  }
}

async function copyToClipboard(text) {
  const str = String(text ?? '');
  try {
    const bridge = host.__TAURITAVERN__?.clipboard?.writeText;
    if (typeof bridge === 'function') {
      await bridge(str);
      notify('info', '已复制到剪贴板');
      return true;
    }
  } catch {}

  try {
    if (host.navigator?.clipboard?.writeText) {
      await host.navigator.clipboard.writeText(str);
      notify('info', '已复制到剪贴板');
      return true;
    }
  } catch {}

  try {
    const ta = doc.createElement('textarea');
    ta.value = str;
    ta.style.cssText = 'position:fixed;top:-9999px;left:-9999px;opacity:0;';
    doc.body.appendChild(ta);
    ta.focus();
    ta.select();
    const ok = doc.execCommand('copy');
    ta.remove();
    if (ok) {
      notify('info', '已复制到剪贴板');
      return true;
    }
  } catch {}

  notify('error', '复制失败，请手动全选复制');
  return false;
}

function formatError(err) {
  if (!err) return '未知错误';
  if (typeof err === 'string') return err;
  if (typeof err.message === 'string' && err.message.trim()) return err.message;
  try {
    return JSON.stringify(err);
  } catch {
    return String(err);
  }
}

// === src/store.js ===
const DEFAULT_PREFS = {
  theme: 'smart',
  mode: 'read',
  hideScrollbar: true,
  compactMeta: false,
};

const VALID_THEMES = new Set(THEMES.map((t) => t.id));
const VALID_MODES = new Set(['read', 'structure', 'compare', 'payload']);

let cachedPrefs = { ...DEFAULT_PREFS };
let loaded = false;

function sanitizePrefs(raw) {
  const obj = raw && typeof raw === 'object' ? raw : {};
  return {
    theme: VALID_THEMES.has(obj.theme) ? obj.theme : DEFAULT_PREFS.theme,
    mode: VALID_MODES.has(obj.mode) ? obj.mode : DEFAULT_PREFS.mode,
    hideScrollbar: typeof obj.hideScrollbar === 'boolean' ? obj.hideScrollbar : DEFAULT_PREFS.hideScrollbar,
    compactMeta: typeof obj.compactMeta === 'boolean' ? obj.compactMeta : DEFAULT_PREFS.compactMeta,
  };
}

function openPrefsDB() {
  return new Promise((resolve, reject) => {
    try {
      const idb = host.indexedDB || window.indexedDB;
      if (!idb) return reject(new Error('IndexedDB unavailable'));
      const req = idb.open(IDB_NAME, 1);
      req.onupgradeneeded = () => {
        if (!req.result.objectStoreNames.contains(IDB_STORE)) {
          req.result.createObjectStore(IDB_STORE);
        }
      };
      req.onsuccess = () => resolve(req.result);
      req.onerror = () => reject(req.error);
    } catch (e) {
      reject(e);
    }
  });
}

async function idbRead(key) {
  try {
    const db = await openPrefsDB();
    return await new Promise((resolve, reject) => {
      const tx = db.transaction(IDB_STORE, 'readonly');
      const req = tx.objectStore(IDB_STORE).get(key);
      req.onsuccess = () => resolve(req.result);
      req.onerror = () => reject(req.error);
    });
  } catch {
    return null;
  }
}

async function idbWrite(key, value) {
  try {
    const db = await openPrefsDB();
    await new Promise((resolve, reject) => {
      const tx = db.transaction(IDB_STORE, 'readwrite');
      tx.objectStore(IDB_STORE).put(value, key);
      tx.oncomplete = () => resolve();
      tx.onerror = () => reject(tx.error);
    });
  } catch {}
}

function getPrefs() {
  if (!loaded) {
    try {
      const lsRaw = host.localStorage?.getItem(LS_PREFS_KEY);
      if (lsRaw) {
        cachedPrefs = sanitizePrefs(JSON.parse(lsRaw));
      }
    } catch {}
  }
  return { ...cachedPrefs };
}

async function loadPrefsAsync() {
  const fromIdb = await idbRead(PREFS_KEY);
  if (fromIdb && typeof fromIdb === 'object') {
    cachedPrefs = sanitizePrefs(fromIdb);
    loaded = true;
    return { ...cachedPrefs };
  }
  loaded = true;
  return getPrefs();
}

function savePrefs(patch) {
  cachedPrefs = sanitizePrefs({ ...cachedPrefs, ...(patch || {}) });
  loaded = true;
  idbWrite(PREFS_KEY, cachedPrefs).catch(() => {});
  try {
    host.localStorage?.setItem(LS_PREFS_KEY, JSON.stringify(cachedPrefs));
  } catch {}
  return { ...cachedPrefs };
}

// === src/core/format.js ===
const LEAD_LENGTH = 110;
const REDACTED = '[redacted]';

function escapeHtml(str) {
  return String(str ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function formatCount(value) {
  if (typeof value !== 'number' || !Number.isFinite(value)) return '0';
  return value.toLocaleString('zh-CN');
}

function formatBytes(bytes) {
  if (typeof bytes !== 'number' || !Number.isFinite(bytes) || bytes < 0) return '';
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
}

function formatClock(ms) {
  if (!ms) return '';
  const d = new Date(ms);
  const pad = (n) => String(n).padStart(2, '0');
  return `${pad(d.getHours())}:${pad(d.getMinutes())}:${pad(d.getSeconds())}`;
}

function formatDateTime(ms) {
  if (!ms) return '';
  const d = new Date(ms);
  const pad = (n) => String(n).padStart(2, '0');
  return `${pad(d.getMonth() + 1)}-${pad(d.getDate())} ${pad(d.getHours())}:${pad(d.getMinutes())}:${pad(d.getSeconds())}`;
}

function clip(text, max = LEAD_LENGTH) {
  const s = String(text ?? '');
  return s.length <= max ? s : `${s.slice(0, max - 1)}…`;
}

function firstLine(text, max = LEAD_LENGTH) {
  const line = String(text ?? '')
    .split('\n')
    .map((l) => l.trim())
    .find(Boolean) || '';
  return clip(line, max);
}

function leadNear(text, offset, max = LEAD_LENGTH) {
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

function isScalar(value) {
  return value === null || (typeof value !== 'object' && typeof value !== 'function');
}

function prettyJson(value) {
  try {
    return JSON.stringify(value, null, 2);
  } catch {
    return String(value);
  }
}

function compactJson(value) {
  try {
    return JSON.stringify(value);
  } catch {
    return String(value);
  }
}

function getRoleMeta(role) {
  const key = String(role || 'system').toLowerCase();
  return ROLE_META[key] || { label: role || '消息', short: role || '消息', tone: 'system', icon: 'fa-message' };
}

function getParamMeta(key) {
  const raw = String(key || '');
  const lower = raw.toLowerCase();
  return PARAM_LABELS[lower] || { label: raw, tip: `原始参数字段：${raw}` };
}

function formatParamValue(value) {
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

function formatFinishReason(reason) {
  if (!reason) return '';
  return FINISH_REASON_LABELS[reason] || reason;
}

function promptName(identifier, promptNames) {
  if (identifier === undefined || identifier === null) return '';
  return (promptNames && promptNames[identifier]) || identifier;
}

function pieceName(piece, promptNames) {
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

function logLabel(entry) {
  const time = formatClock(entry.timestampMs);
  const model = entry.model || entry.source || '未知模型';
  const status = entry.ok === false ? ' [失败]' : '';
  return `#${entry.id} · ${time} · ${clip(model, 26)}${status}`;
}

function hasInlineMedia(request) {
  const inline = (parts) => (parts || []).some((part) => (
    part.type === 'toolResult'
      ? inline(part.parts)
      : part.type === 'media' && part.encodedLength !== undefined
  ));
  return inline(request?.system) || (request?.messages || []).some((m) => inline(m.parts));
}

function buildCurl(http, body) {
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

function highlightNeedleHtml(text, needle) {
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

// === src/core/text-diff.js ===
const MAX_DIFFERENCES = 1500;
const MAX_COMPARISONS = 20_000_000;
const KEEP = 0;
const REMOVE = 1;
const ADD = 2;

function at(values, index) {
  return values[index] ?? 0;
}

function walkBack(rounds, differences, endX, endY) {
  const script = [];
  let x = endX;
  let y = endY;
  for (let round = differences; round > 0; round--) {
    const earlier = rounds[round - 1] ?? new Int32Array();
    const reached = (k) => at(earlier, k + round - 1);
    const k = x - y;
    const down = k === -round || (k !== round && reached(k - 1) < reached(k + 1));
    const fromK = down ? k + 1 : k - 1;
    const fromX = reached(fromK);
    const fromY = fromX - fromK;
    while (x > fromX && y > fromY) {
      script.push(KEEP);
      x -= 1;
      y -= 1;
    }
    script.push(down ? ADD : REMOVE);
    x = fromX;
    y = fromY;
  }
  for (; x > 0; x--) script.push(KEEP);
  return script.reverse();
}

function editScript(a, b) {
  const limit = Math.min(a.length + b.length, MAX_DIFFERENCES, Math.floor(MAX_COMPARISONS / (a.length + b.length + 1)));
  const origin = limit + 1;
  const reach = new Int32Array(2 * limit + 3);
  const rounds = [];

  for (let differences = 0; differences <= limit; differences++) {
    for (let k = -differences; k <= differences; k += 2) {
      const down = k === -differences || (k !== differences && at(reach, origin + k - 1) < at(reach, origin + k + 1));
      let x = down ? at(reach, origin + k + 1) : at(reach, origin + k - 1) + 1;
      let y = x - k;
      while (x < a.length && y < b.length && a[x] === b[y]) {
        x += 1;
        y += 1;
      }
      reach[origin + k] = x;
      if (x >= a.length && y >= b.length) {
        return walkBack(rounds, differences, a.length, b.length);
      }
    }
    rounds.push(reach.slice(origin - differences, origin + differences + 1));
  }
  return null;
}

function diffSequences(before, after, keyFn) {
  const ids = new Map();
  const encode = (items) => Int32Array.from(items, (item) => {
    const k = keyFn(item);
    let id = ids.get(k);
    if (id === undefined) {
      id = ids.size;
      ids.set(k, id);
    }
    return id;
  });
  const a = encode(before);
  const b = encode(after);

  const shortest = Math.min(a.length, b.length);
  let head = 0;
  while (head < shortest && a[head] === b[head]) head += 1;
  let tail = 0;
  while (tail < shortest - head && a[a.length - 1 - tail] === b[b.length - 1 - tail]) tail += 1;

  const script = editScript(a.subarray(head, a.length - tail), b.subarray(head, b.length - tail));
  if (script === null) return null;

  const steps = [];
  let added = [];
  let x = 0;
  let y = 0;
  const keep = () => {
    steps.push(...added, { op: 'same', before: before[x], after: after[y] });
    added = [];
    x += 1;
    y += 1;
  };
  for (let i = 0; i < head; i++) keep();
  for (const code of script) {
    if (code === KEEP) {
      keep();
    } else if (code === REMOVE) {
      steps.push({ op: 'removed', before: before[x] });
      x += 1;
    } else {
      added.push({ op: 'added', after: after[y] });
      y += 1;
    }
  }
  steps.push(...added);
  added = [];
  for (let i = 0; i < tail; i++) keep();
  return steps;
}

function diffLines(before, after) {
  const removed = before === '' ? [] : String(before).split('\n');
  const added = after === '' ? [] : String(after).split('\n');
  const steps = diffSequences(removed, added, (line) => line);
  if (steps === null) {
    return [
      ...removed.map((text) => ({ op: 'removed', text })),
      ...added.map((text) => ({ op: 'added', text })),
    ];
  }
  return steps.map((step) => ({ op: step.op, text: step.op === 'removed' ? step.before : step.after }));
}

const MAX_WORD_DIFF_CHARS = 2000;
const WORD_CONTEXT = 32;
let wordSegmenter = null;

function wordsOf(text) {
  if (typeof Intl !== 'undefined' && typeof Intl.Segmenter === 'function') {
    wordSegmenter = wordSegmenter || new Intl.Segmenter(undefined, { granularity: 'word' });
    return Array.from(wordSegmenter.segment(text), ({ segment, index }) => ({ text: segment, start: index }));
  }
  const out = [];
  const re = /\S+|\s+/g;
  let m;
  while ((m = re.exec(text)) !== null) {
    out.push({ text: m[0], start: m.index });
  }
  return out;
}

const isHighSurrogate = (code) => code >= 0xd800 && code <= 0xdbff;
const isLowSurrogate = (code) => code >= 0xdc00 && code <= 0xdfff;

function joinRanges(ranges, text) {
  const joined = [];
  for (const range of ranges) {
    const last = joined.at(-1);
    if (last && text.slice(last.end, range.start).trim() === '') {
      last.end = range.end;
    } else {
      joined.push({ ...range });
    }
  }
  return joined.map((range) => {
    const words = text.slice(range.start, range.end);
    const start = range.start + words.length - words.trimStart().length;
    return words.trim() === '' ? range : { start, end: start + words.trim().length };
  });
}

function changedRanges(before, after) {
  const shortest = Math.min(before.length, after.length);
  let head = 0;
  while (head < shortest && before.charCodeAt(head) === after.charCodeAt(head)) head += 1;
  if (head > 0 && isHighSurrogate(before.charCodeAt(head - 1))) head -= 1;

  let tail = 0;
  while (tail < shortest - head && before.charCodeAt(before.length - 1 - tail) === after.charCodeAt(after.length - 1 - tail)) {
    tail += 1;
  }
  if (tail > 0 && isLowSurrogate(before.charCodeAt(before.length - tail))) tail -= 1;

  const midStart = Math.max(0, head - WORD_CONTEXT);
  const midEndBefore = Math.min(before.length, before.length - tail + WORD_CONTEXT);
  const midEndAfter = Math.min(after.length, after.length - tail + WORD_CONTEXT);
  const subBefore = before.slice(midStart, midEndBefore);
  const subAfter = after.slice(midStart, midEndAfter);

  if (subBefore.length + subAfter.length > MAX_WORD_DIFF_CHARS) return null;

  const wBefore = wordsOf(subBefore);
  const wAfter = wordsOf(subAfter);
  const steps = diffSequences(wBefore, wAfter, (w) => w.text);
  if (!steps) return null;

  const keptChars = head + tail + steps.reduce((sum, s) => (s.op === 'same' ? sum + s.before.text.length : sum), 0) - (head - midStart) - (midEndBefore - (before.length - tail));
  if (keptChars * 2 < Math.max(before.length, after.length)) return null;

  const bRanges = [];
  const aRanges = [];
  for (const s of steps) {
    if (s.op === 'removed') {
      bRanges.push({ start: midStart + s.before.start, end: midStart + s.before.start + s.before.text.length });
    } else if (s.op === 'added') {
      aRanges.push({ start: midStart + s.after.start, end: midStart + s.after.start + s.after.text.length });
    }
  }
  return {
    before: joinRanges(bRanges, before),
    after: joinRanges(aRanges, after),
  };
}

// === src/core/prompt-sources.js ===
const SYSTEM_MESSAGE = -1;

function textPartKey(messageIndex, partIndex) {
  return `${messageIndex}:${partIndex}`;
}

function collectTextParts(request) {
  const collect = (msgIndex, parts) => (parts || []).flatMap((part, idx) => (
    part.type === 'text' ? [{ key: textPartKey(msgIndex, idx), text: part.text || '' }] : []
  ));
  return [
    ...collect(SYSTEM_MESSAGE, request.system),
    ...(request.messages || []).flatMap((message, idx) => collect(idx, message.parts)),
  ];
}

function collectToolIds(request) {
  const calls = new Set();
  const results = new Set();
  for (const message of (request.messages || [])) {
    for (const part of (message.parts || [])) {
      if (part.type === 'toolCall') calls.add(part.id);
      else if (part.type === 'toolResult') results.add(part.callId);
    }
  }
  return { calls, results };
}

function locateSources(request, sources) {
  const texts = collectTextParts(request);
  const { calls, results } = collectToolIds(request);
  const map = { segments: new Map(), calls: new Map(), results: new Map(), unlocated: [] };
  let partIdx = 0;
  let offset = 0;

  (sources || []).forEach((source, sourceIndex) => {
    if (source.toolCallId !== undefined) {
      if (results.has(source.toolCallId)) {
        map.results.set(source.toolCallId, sourceIndex);
      } else {
        map.unlocated.push({ source: sourceIndex, piece: 0 });
      }
      return;
    }

    const callIds = source.toolCallIds || [];
    let located = false;
    for (const id of callIds) {
      if (calls.has(id)) {
        map.calls.set(id, sourceIndex);
        located = true;
      }
    }

    (source.pieces || []).forEach((piece, pieceIndex) => {
      const needle = String(piece.text || '').trim();
      if (!needle) return;
      for (let i = partIdx; i < texts.length; i++) {
        const item = texts[i];
        const start = item ? item.text.indexOf(needle, i === partIdx ? offset : 0) : -1;
        if (item && start >= 0) {
          const list = map.segments.get(item.key) || [];
          list.push({ source: sourceIndex, piece: pieceIndex, start });
          map.segments.set(item.key, list);
          partIdx = i;
          offset = start + needle.length;
          located = true;
          return;
        }
      }
      map.unlocated.push({ source: sourceIndex, piece: pieceIndex });
    });

    if (!located && callIds.length > 0 && (source.pieces || []).every((p) => !String(p.text || '').trim())) {
      map.unlocated.push({ source: sourceIndex, piece: 0 });
    }
  });

  return map;
}

// === src/core/outline.js ===
const FOLD_OVER = 6;
const FOLD_KEEP = 2;

function emptyRow(id, path) {
  return {
    id,
    name: '',
    note: '',
    lead: '',
    code: false,
    body: null,
    tokens: null,
    path,
    tags: [],
    open: false,
    origin: null,
    change: null,
    category: 'other',
    sourceMeta: null,
  };
}

function textRow(id, text, path, open, labels = []) {
  return {
    ...emptyRow(id, path),
    lead: firstLine(text),
    body: { kind: 'text', text: String(text ?? ''), labels },
    open,
  };
}

function toolNamesMap(view) {
  const map = new Map();
  for (const msg of (view.request?.messages || [])) {
    for (const part of (msg.parts || [])) {
      if (part.type === 'toolCall') map.set(part.id, part.name);
    }
  }
  return map;
}

function callLead(name, args, argsText) {
  const raw = argsText !== undefined ? argsText : compactJson(args);
  return `${name}(${raw})`;
}

function resultText(parts) {
  return (parts || []).map((p) => (p.type === 'text' ? p.text : `[${p.type}]`)).join('\n');
}

function pieceInfo(context, ref) {
  const source = context.assembly?.promptSources?.[ref.source];
  const piece = source?.pieces?.[ref.piece];
  if (!source || !piece || !context.assembly) return null;
  const info = pieceName(piece, context.assembly.promptNames);
  return {
    piece,
    ...info,
    tokens: source.pieces.length > 1 ? piece.tokens : source.tokens,
  };
}

function pieceOrigin(piece) {
  const chat = piece.type === 'chat';
  const key = chat ? piece.messageId : piece.identifier;
  return { chat, key: key === undefined ? null : `${piece.type}:${key}` };
}

function attachedLabels(text, piece, context) {
  const labels = [];
  let from = 0;
  for (const entry of (piece?.attached || [])) {
    const needle = String(entry.text || '').trim();
    const offset = needle ? text.indexOf(needle, from) : -1;
    if (offset >= 0) {
      labels.push({ offset, name: promptName(entry.identifier, context.assembly?.promptNames) });
      from = offset + needle.length;
    }
  }
  return labels;
}

function sizeRows(drafts) {
  const units = new Map();
  for (const d of drafts) {
    if (d.unit !== null) units.set(d.unit, d.unitTokens);
  }
  const tokens = units.size === 0 ? null : [...units.values()].reduce((s, v) => s + v, 0);
  const shown = new Set();
  const rows = drafts.map(({ row, unit }) => {
    if (drafts.length === 1) return { ...row, tokens };
    if (unit === null || units.size < 2 || shown.has(unit)) return row;
    shown.add(unit);
    return { ...row, tokens: units.get(unit) ?? null };
  });
  return { rows, tokens };
}

function buildMessage(context, side, index, message, note) {
  const id = `${side}.${index}`;
  const open = side === 'response';
  const located = side === 'request' ? context.located : null;
  const drafts = [];
  const chatIds = [];
  let placed = false;
  let segments = 0;

  const draft = (row) => ({ row, unit: null, unitTokens: 0 });
  const sourced = (d, ref) => {
    const info = ref && pieceInfo(context, ref);
    if (!info) return d;
    const { piece } = info;
    const chat = piece.type === 'chat';
    if (!chat) placed = true;
    else if (piece.messageId !== undefined) chatIds.push(piece.messageId);
    return {
      row: {
        ...d.row,
        origin: pieceOrigin(piece),
        category: info.category,
        sourceMeta: {
          type: piece.type,
          identifier: piece.identifier,
          messageId: piece.messageId,
          depth: piece.depth,
          attached: (piece.attached || []).map((a) => a.identifier),
        },
      },
      unit: `${ref.source}:${ref.piece}`,
      unitTokens: info.tokens,
    };
  };

  (message.parts || []).forEach((part, partIndex) => {
    const rowId = `${id}.${partIndex}`;
    const path = part.path ?? null;

    if (part.type === 'text') {
      const pieces = located?.segments.get(textPartKey(index, partIndex)) || [];
      segments += pieces.length;
      const whole = draft(textRow(rowId, part.text, path, open));
      let rows;
      if (pieces.length === 0) {
        rows = [whole];
      } else if (pieces.length > 1 && !context.split) {
        const subs = pieces.map((seg) => sourced(whole, seg));
        rows = [{
          row: whole.row,
          unit: whole.row.id,
          unitTokens: subs.reduce((s, p) => s + p.unitTokens, 0),
        }];
      } else {
        rows = pieces.map((seg, at) => {
          const text = part.text.slice(at === 0 ? 0 : seg.start, pieces[at + 1]?.start);
          const info = pieceInfo(context, seg);
          return sourced(draft({
            ...textRow(`${rowId}.${at}`, text, path, open, attachedLabels(text, info?.piece, context)),
            name: info?.name || '',
            note: info?.note || '',
          }), seg);
        });
      }
      if (part.cacheBreakpoint && rows.length > 0) {
        rows[rows.length - 1].row.tags.push('缓存断点');
      }
      drafts.push(...rows);
    } else if (part.type === 'reasoning') {
      drafts.push(draft({
        ...textRow(rowId, part.text, path, false),
        name: '思考过程',
        lead: `${formatCount((part.text || '').length)} 字 · ${firstLine(part.text, 70)}`,
        tags: ['推理'],
      }));
    } else if (part.type === 'media') {
      drafts.push(draft({
        ...emptyRow(rowId, path),
        name: '媒体附件',
        lead: [part.mime, part.encodedLength === undefined ? '' : formatBytes(Math.floor((part.encodedLength * 3) / 4))]
          .filter(Boolean).join(' · '),
        body: part.url === undefined ? null : { kind: 'text', text: part.url, labels: [] },
      }));
    } else if (part.type === 'toolCall') {
      const srcIdx = located?.calls.get(part.id);
      const ref = srcIdx === undefined ? null : { source: srcIdx, piece: 0 };
      drafts.push(sourced(draft({
        ...emptyRow(rowId, path),
        name: (ref && pieceInfo(context, ref)?.name) || `调用工具 · ${part.name}`,
        lead: firstLine(callLead(part.name, part.arguments, part.argumentsText)),
        code: true,
        body: part.argumentsText === undefined
          ? { kind: 'json', value: part.arguments }
          : { kind: 'text', text: part.argumentsText, labels: [] },
        tags: part.argumentsText === undefined ? ['工具调用'] : ['工具调用', 'JSON 格式异常'],
      }), ref));
    } else if (part.type === 'toolResult') {
      const srcIdx = located?.results.get(part.callId);
      const text = resultText(part.parts);
      const toolName = part.name || context.toolNames.get(part.callId) || part.callId;
      drafts.push(sourced(draft({
        ...textRow(rowId, text, path, false),
        name: `${toolName} 返回结果`,
        tags: part.isError ? ['工具错误'] : ['工具返回'],
      }), srcIdx === undefined ? null : { source: srcIdx, piece: 0 }));
    } else if (part.type === 'other') {
      drafts.push(draft({
        ...emptyRow(rowId, path),
        name: part.label || '扩展数据块',
        lead: firstLine(compactJson(part.value)),
        code: true,
        body: { kind: 'json', value: part.value },
      }));
    }
  });

  const roleMeta = getRoleMeta(message.role);
  const { rows, tokens } = sizeRows(drafts);
  if (rows[0] && message.name) {
    rows[0].note = [message.name, rows[0].note].filter(Boolean).join(' · ');
  }
  return {
    id,
    role: message.role,
    tone: roleMeta.tone,
    note: note || (segments > 1 ? `合并片段 · ${segments} 段` : ''),
    tokens,
    path: message.path ?? null,
    rows,
    dialogue: roleMeta.tone !== 'system' && !placed,
    chatIds,
  };
}

function foldDialogue(messages, context) {
  const items = [];
  let run = [];
  const flush = () => {
    const folded = run.length > FOLD_OVER ? run.slice(0, -FOLD_KEEP) : [];
    if (folded.length > 0) {
      const earliest = !items.some((item) => item.kind === 'fold');
      const chatIds = folded.flatMap((m) => m.chatIds);
      const sizes = folded.flatMap((m) => (m.tokens === null ? [] : [m.tokens]));
      const excluded = context.assembly && earliest
        ? Math.max(0, (context.assembly.chatHistory?.candidates || 0) - (context.assembly.chatHistory?.included || 0))
        : 0;
      const label = chatIds.length > 0
        ? `历史对话 · 第 ${Math.min(...chatIds)}–${Math.max(...chatIds)} 楼`
        : `历史对话 · ${folded.length} 条消息`;
      const noteParts = [];
      if (chatIds.length > 0) noteParts.push(`共 ${folded.length} 条`);
      if (excluded > 0) noteParts.push(`另有 ${excluded} 条更早记录未发送`);
      items.push({
        kind: 'fold',
        fold: {
          id: `fold:${folded[0]?.id || ''}`,
          label,
          note: noteParts.join(' · '),
          tokens: sizes.length > 0 ? sizes.reduce((s, v) => s + v, 0) : null,
          messages: folded,
          change: null,
        },
      });
    }
    items.push(...run.slice(folded.length).map((message) => ({ kind: 'message', message })));
    run = [];
  };

  for (const msg of messages) {
    if (msg.dialogue) run.push(msg);
    else {
      flush();
      items.push({ kind: 'message', message: msg });
    }
  }
  flush();
  return items;
}

function buildParametersRow(view) {
  const entries = [
    ...(view.request?.parameters || []).map(({ key, value }) => ({ key, value, change: null })),
    ...(view.request?.toolChoice === undefined ? [] : [{ key: 'tool_choice', value: view.request.toolChoice, change: null }]),
  ];
  if (entries.length === 0) return null;
  return {
    ...emptyRow('parameters', null),
    name: '生成参数',
    lead: firstLine(entries
      .filter(({ value }) => value === null || typeof value !== 'object')
      .slice(0, 4)
      .map(({ key, value }) => `${key}: ${String(value)}`)
      .join(' · ')),
    body: { kind: 'table', entries },
  };
}

function buildToolsRow(view, context) {
  const tools = view.request?.tools || [];
  if (tools.length === 0) return null;
  const origin = (name) => {
    const src = context.assembly?.toolSources?.find((t) => t.name === name);
    if (!src) return '';
    if (src.type === 'prompt') return promptName(src.identifier, context.assembly?.promptNames);
    if (src.type === 'mcp') return ['MCP', src.server].filter(Boolean).join(' · ');
    if (src.type === 'function') return '函数工具';
    return '';
  };
  return {
    ...emptyRow('tools', null),
    name: `可用工具 (${tools.length})`,
    lead: firstLine(tools.map((t) => t.name).join(' · ')),
    body: {
      kind: 'rows',
      rows: tools.map((tool, index) => ({
        ...emptyRow(`tools.${index}`, tool.path ?? null),
        name: tool.name,
        note: origin(tool.name),
        lead: firstLine(tool.description || ''),
        body: { kind: 'tool', description: tool.description || '', schema: tool.parameters },
      })),
    },
  };
}

function computeTokenBreakdown(assembly) {
  if (!assembly || !Array.isArray(assembly.promptSources)) return null;
  const buckets = { preset: 0, world: 0, chat: 0, other: 0 };
  let total = 0;

  for (const src of assembly.promptSources) {
    const pieces = src.pieces || [];
    if (pieces.length === 0) {
      buckets.other += src.tokens || 0;
      total += src.tokens || 0;
      continue;
    }
    if (pieces.length === 1) {
      const { category } = pieceName(pieces[0], assembly.promptNames);
      buckets[category] = (buckets[category] || 0) + (src.tokens || 0);
      total += src.tokens || 0;
    } else {
      for (const p of pieces) {
        const { category } = pieceName(p, assembly.promptNames);
        const tk = p.tokens || 0;
        buckets[category] = (buckets[category] || 0) + tk;
        total += tk;
      }
    }
  }
  return { total, buckets };
}

function buildOutline(view, assembly = null, split = true) {
  const request = view.request || { system: [], messages: [], parameters: [], tools: [] };
  const response = view.response || null;
  const context = {
    assembly,
    split,
    located: assembly ? locateSources(request, assembly.promptSources) : null,
    toolNames: toolNamesMap(view),
  };

  const messages = [];
  if (request.system && request.system.length > 0) {
    messages.push(buildMessage(context, 'request', SYSTEM_MESSAGE, {
      role: 'system',
      parts: request.system,
      ...(request.systemPath === undefined ? {} : { path: request.systemPath }),
    }, request.systemField || ''));
  }
  (request.messages || []).forEach((msg, idx) => {
    messages.push(buildMessage(context, 'request', idx, msg, ''));
  });
  if (request.prompt !== undefined) {
    messages.push({
      id: 'request.prompt',
      role: 'prompt',
      tone: 'user',
      note: '文本补全提示词',
      tokens: null,
      path: null,
      rows: [textRow('request.prompt.0', request.prompt, null, true)],
      dialogue: false,
      chatIds: [],
    });
  }

  const items = foldDialogue(messages, context);
  const answers = (response?.candidates || []).map((cand, idx) => buildMessage(
    context,
    'response',
    idx,
    cand,
    response.candidates.length > 1 ? `候选 #${idx + 1}` : ''
  ));

  const sizes = [
    ...messages.flatMap((m) => m.rows.map((r) => r.tokens || 0)),
    ...items.map((it) => (it.kind === 'fold' ? it.fold.tokens || 0 : 0)),
  ];

  const unlocated = (context.located?.unlocated || []).flatMap((ref) => {
    const src = assembly?.promptSources?.[ref.source];
    const piece = src?.pieces?.[ref.piece];
    if (!src || !piece || !assembly) return [];
    const { name } = pieceName(piece, assembly.promptNames);
    return [{ name: name || '未命名片段', tokens: src.pieces.length > 1 ? piece.tokens : src.tokens }];
  });

  const head = [buildParametersRow(view), buildToolsRow(view, context)].filter(Boolean);
  const tokens = assembly ? (assembly.promptSources || []).reduce((s, x) => s + (x.tokens || 0), 0) : null;

  return {
    head,
    items,
    response: response ? { finishReason: response.finishReason ?? null, messages: answers } : null,
    unlocated,
    tokens,
    breakdown: computeTokenBreakdown(assembly),
    messageCount: messages.length,
    scale: Math.max(1, ...sizes),
  };
}

function requestMessages(outline) {
  return outline.items.flatMap((item) => (item.kind === 'message' ? [item.message] : item.fold.messages));
}

function defaultOpenRows(outline) {
  const set = new Set();
  for (const m of (outline.response?.messages || [])) {
    for (const r of m.rows) {
      if (r.open) set.add(r.id);
    }
  }
  return set;
}

function openableRowIds(outline) {
  const ids = new Set();
  const visitRow = (r) => {
    if (r.body) ids.add(r.id);
    if (r.body?.kind === 'rows') r.body.rows.forEach(visitRow);
  };
  outline.head.forEach(visitRow);
  for (const item of outline.items) {
    if (item.kind === 'fold') {
      ids.add(item.fold.id);
      item.fold.messages.forEach((m) => m.rows.forEach(visitRow));
    } else {
      item.message.rows.forEach(visitRow);
    }
  }
  for (const m of (outline.response?.messages || [])) {
    m.rows.forEach(visitRow);
  }
  return ids;
}

function changedRowIds(outline) {
  const ids = new Set();
  const visitRow = (r) => {
    if (r.change && r.body) ids.add(r.id);
    if (r.body?.kind === 'rows') r.body.rows.forEach(visitRow);
  };
  outline.head.forEach(visitRow);
  for (const item of outline.items) {
    if (item.kind === 'fold') {
      if (item.fold.change && item.fold.change !== 'same') {
        ids.add(item.fold.id);
        item.fold.messages.forEach((m) => m.rows.forEach(visitRow));
      }
    } else {
      item.message.rows.forEach(visitRow);
    }
  }
  return ids;
}

function rowMatches(row, needle) {
  const q = needle.toLowerCase();
  if (row.name?.toLowerCase().includes(q) || row.note?.toLowerCase().includes(q) || row.lead?.toLowerCase().includes(q)) {
    return true;
  }
  const b = row.body;
  if (!b) return false;
  if (b.kind === 'text') return b.text.toLowerCase().includes(q);
  if (b.kind === 'json') return compactJson(b.value).toLowerCase().includes(q);
  if (b.kind === 'diff') return b.lines.some((l) => l.text.toLowerCase().includes(q));
  if (b.kind === 'table') return b.entries.some((e) => e.key.toLowerCase().includes(q) || compactJson(e.value).toLowerCase().includes(q));
  if (b.kind === 'tool') return b.description.toLowerCase().includes(q) || compactJson(b.schema).toLowerCase().includes(q);
  if (b.kind === 'rows') return b.rows.some((sub) => rowMatches(sub, q));
  return false;
}

function filterOutline(outline, needle) {
  const q = String(needle || '').trim().toLowerCase();
  if (!q) return { outline, count: 0 };
  let count = 0;

  const filterMsg = (msg) => {
    const rows = msg.rows.filter((r) => rowMatches(r, q));
    if (rows.length === 0) return null;
    count += rows.length;
    return { ...msg, rows };
  };

  const head = outline.head.filter((r) => {
    const hit = rowMatches(r, q);
    if (hit) count += 1;
    return hit;
  });

  const items = [];
  for (const item of outline.items) {
    if (item.kind === 'message') {
      const m = filterMsg(item.message);
      if (m) items.push({ kind: 'message', message: m });
    } else {
      for (const sub of item.fold.messages) {
        const m = filterMsg(sub);
        if (m) items.push({ kind: 'message', message: m });
      }
    }
  }

  let response = null;
  if (outline.response) {
    const msgs = outline.response.messages.map(filterMsg).filter(Boolean);
    if (msgs.length > 0) response = { ...outline.response, messages: msgs };
  }

  return { outline: { ...outline, head, items, response }, count };
}

// === src/core/compare.js ===
const BASE_ID = 'base:';
const RUN_NAMES = 4;

function rowContent(row) {
  const b = row.body;
  if (!b) return '';
  if (b.kind === 'text') return b.text.trimEnd();
  if (b.kind === 'json') return prettyJson(b.value);
  if (b.kind === 'tool') return [b.description, prettyJson(b.schema)].filter(Boolean).join('\n\n');
  return '';
}

function lineCount(lines, op) {
  return lines.reduce((sum, l) => (l.op === op ? sum + 1 : sum), 0);
}

function changedLead(lines) {
  for (let start = 0; start < lines.length; start++) {
    if (lines[start]?.op === 'same') continue;
    let end = start;
    while (end < lines.length && lines[end]?.op !== 'same') end += 1;
    const stretch = lines.slice(start, end);
    const removed = stretch.filter((l) => l.op === 'removed');
    const added = stretch.filter((l) => l.op === 'added');
    const idx = added.findIndex((l) => l.text.trim() !== '');
    const now = added[idx];
    if (now) {
      const before = removed[idx];
      const range = before ? changedRanges(before.text, now.text)?.after?.[0] : undefined;
      const { lead, offset } = leadNear(now.text, range?.start ?? 0);
      const mark = range
        ? { start: Math.min(offset, lead.length), end: Math.min(offset + range.end - range.start, lead.length) }
        : { start: 0, end: lead.length };
      return { lead, mark: { op: 'added', ...mark } };
    }
    const gone = removed.find((l) => l.text.trim() !== '');
    if (gone) {
      const { lead } = leadNear(gone.text, 0);
      return { lead, mark: { op: 'removed', start: 0, end: lead.length } };
    }
    start = end;
  }
  return { lead: '', mark: null };
}

function makeChangedRow(after, lines) {
  const added = lineCount(lines, 'added');
  const removed = lineCount(lines, 'removed');
  if (added + removed === 0) {
    return { ...after, change: { kind: 'changed', added, removed, mark: null } };
  }
  const { lead, mark } = changedLead(lines);
  return { ...after, lead, body: { kind: 'diff', lines }, change: { kind: 'changed', added, removed, mark } };
}

function makeRemovedRow(row) {
  return { ...row, id: `${BASE_ID}${row.id}`, path: null, change: { kind: 'removed' } };
}

function makeAddedRow(row) {
  return { ...row, change: { kind: 'added' } };
}

function sameValue(a, b) {
  return JSON.stringify(a) === JSON.stringify(b);
}

function compareTable(before, after) {
  const was = new Map(before.map((e) => [e.key, e.value]));
  const now = new Set(after.map((e) => e.key));
  const entries = [
    ...after.map(({ key, value }) => {
      if (!was.has(key)) return { key, value, change: { kind: 'added' } };
      const old = was.get(key);
      return { key, value, change: sameValue(old, value) ? null : { kind: 'changed', before: old } };
    }),
    ...before.filter((e) => !now.has(e.key)).map((e) => ({ ...e, change: { kind: 'removed' } })),
  ];
  const told = entries.flatMap(({ key, value, change }) => {
    if (!change) return [];
    if (change.kind === 'added') return `+ ${key}${isScalar(value) ? ` ${String(value)}` : ''}`;
    if (change.kind === 'removed') return `− ${key}`;
    return isScalar(value) && isScalar(change.before)
      ? `${key} ${String(change.before)} → ${String(value)}`
      : `~ ${key}`;
  });
  return told.length > 0 ? { entries, lead: firstLine(told.join(' · ')) } : null;
}

function compareTools(before, after) {
  const was = new Map(before.map((r) => [r.name, r]));
  const now = new Set(after.map((r) => r.name));
  const same = [];
  const differing = [];
  for (const row of after) {
    const old = was.get(row.name);
    if (!old) differing.push(makeAddedRow(row));
    else if (rowContent(old) === rowContent(row)) same.push(row);
    else differing.push(makeChangedRow(row, diffLines(rowContent(old), rowContent(row))));
  }
  differing.push(...before.filter((r) => !now.has(r.name)).map(makeRemovedRow));
  if (differing.length === 0) return null;
  const signs = { added: '+', removed: '−', changed: '~' };
  const rest = same.length === 0 ? [] : [{
    ...emptyRow('tools.same', null),
    lead: `${same.length} 项未变化`,
    body: { kind: 'rows', rows: same },
  }];
  return {
    rows: [...differing, ...rest],
    lead: firstLine(differing.map((r) => `${r.change ? signs[r.change.kind] : ''} ${r.name}`).join(' · ')),
  };
}

function compareHead(before, after) {
  const was = new Map(before.map((r) => [r.id, r]));
  const now = new Set(after.map((r) => r.id));
  const CHANGED = { kind: 'changed', added: 0, removed: 0, mark: null };
  return [
    ...after.map((row) => {
      const old = was.get(row.id);
      if (!old) return makeAddedRow(row);
      if (row.body?.kind === 'table' && old.body?.kind === 'table') {
        const table = compareTable(old.body.entries, row.body.entries);
        return table ? { ...row, lead: table.lead, body: { kind: 'table', entries: table.entries }, change: CHANGED } : row;
      }
      if (row.body?.kind === 'rows' && old.body?.kind === 'rows') {
        const tools = compareTools(old.body.rows, row.body.rows);
        return tools ? { ...row, lead: tools.lead, body: { kind: 'rows', rows: tools.rows }, change: CHANGED } : row;
      }
      return row;
    }),
    ...before.filter((r) => !now.has(r.id)).map(makeRemovedRow),
  ];
}

function signature({ message, row }) {
  return `${message.role}\u0000${row.lead}\u0000${rowContent(row)}`;
}

function related(before, after) {
  const was = before.split('\n');
  const now = after.split('\n');
  const [shorter, longer] = before.length <= after.length ? [was, now] : [now, was];
  const known = new Set(longer);
  const kept = shorter.reduce((s, l) => (known.has(l) ? s + l.length : s), 0);
  if (kept * 2 >= Math.min(before.length, after.length)) return true;
  const at = was.findIndex((l, i) => l !== now[i]);
  return was[at] !== undefined && now[at] !== undefined && changedRanges(was[at], now[at]) !== null;
}

function comparable(before, after) {
  const was = before.row.origin?.key ?? null;
  const now = after.row.origin?.key ?? null;
  return before.message.role === after.message.role
    && before.row.body?.kind === after.row.body?.kind
    && (was === null || now === null || was === now);
}

function stretchRows(removed, added) {
  const changed = new Map();
  const replaced = new Set();
  let from = 0;
  for (const entry of added) {
    const at = removed.findIndex((cand, idx) => idx >= from && comparable(cand, entry));
    const cand = removed[at];
    if (!cand) continue;
    const was = rowContent(cand.row);
    const now = rowContent(entry.row);
    const samePiece = cand.row.origin?.key && cand.row.origin.key === entry.row.origin?.key;
    if (samePiece || related(was, now)) {
      changed.set(entry, makeChangedRow(entry.row, diffLines(was, now)));
      replaced.add(cand);
      from = at + 1;
    }
  }
  return [
    ...removed.filter((e) => !replaced.has(e)).map(({ message, row }) => ({ status: 'removed', message, row: makeRemovedRow(row) })),
    ...added.map((entry) => {
      const row = changed.get(entry);
      return row
        ? { status: 'changed', message: entry.message, row }
        : { status: 'added', message: entry.message, row: makeAddedRow(entry.row) };
    }),
  ];
}

function alignLayer(before, after) {
  const steps = diffSequences(before, after, signature);
  const shorter = Math.min(before.length, after.length);
  const kept = steps ? steps.filter((s) => s.op === 'same').length : 0;
  if (steps === null || (shorter > FOLD_OVER && kept * 2 < shorter)) {
    return [
      ...before.map(({ message, row }) => ({ status: 'removed', message, row: makeRemovedRow(row) })),
      ...after.map(({ message, row }) => ({ status: 'added', message, row: makeAddedRow(row) })),
    ];
  }
  const shown = [];
  let removed = [];
  let added = [];
  for (const step of steps) {
    if (step.op === 'removed') removed.push(step.before);
    else if (step.op === 'added') added.push(step.after);
    else {
      shown.push(...stretchRows(removed, added), { status: 'same', message: step.after.message, row: step.after.row });
      removed = [];
      added = [];
    }
  }
  return [...shown, ...stretchRows(removed, added)];
}

function alignRows(before, after, bySource) {
  const entries = (outline) => requestMessages(outline).flatMap((m) => m.rows.map((r) => ({ message: m, row: r })));
  const isConv = ({ message, row }) => (bySource && row.origin ? row.origin.chat : message.tone !== 'system');
  const base = entries(before);
  const current = entries(after);
  const layer = (inConv) => {
    const rows = alignLayer(base.filter((e) => isConv(e) === inConv), current.filter((e) => isConv(e) === inConv));
    const last = rows.reduce((acc, it, idx) => (it.status === 'removed' ? acc : idx), -1);
    return { rows, at: 0, last };
  };
  const talk = layer(true);
  const placed = layer(false);
  const rows = [];
  for (const entry of current) {
    const queue = isConv(entry) ? talk : placed;
    let end = queue.at;
    while (queue.rows[end]?.status === 'removed') end += 1;
    end = end === queue.last ? queue.rows.length : end + 1;
    rows.push(...queue.rows.slice(queue.at, end));
    queue.at = end;
  }
  return [...rows, ...talk.rows.slice(talk.at), ...placed.rows.slice(placed.at)];
}

function fragments(rows) {
  const messages = [];
  let owner = null;
  for (const { message, row } of rows) {
    const last = messages[messages.length - 1];
    if (last && owner === message) {
      last.rows.push(row);
    } else {
      messages.push({
        ...message,
        id: `part:${row.id}`,
        note: message.rows.length === 1 ? message.note : '',
        tokens: null,
        rows: [row],
      });
      owner = message;
    }
  }
  return messages;
}

function runNames(messages) {
  const names = [];
  let chat = [];
  const closeChat = () => {
    if (chat.length > 0) {
      const from = Math.min(...chat);
      const to = Math.max(...chat);
      names.push(from === to ? `聊天 #${from}` : `聊天 #${from}–#${to}`);
      chat = [];
    }
  };
  for (const m of messages) {
    if (names.length > RUN_NAMES) break;
    if (m.dialogue && m.chatIds.length > 0) chat.push(...m.chatIds);
    else {
      closeChat();
      names.push(...m.rows.flatMap((r) => (r.name ? [r.name] : [])));
    }
  }
  closeChat();
  return clip(names.length > RUN_NAMES ? `${names.slice(0, RUN_NAMES).join(' · ')} …` : names.join(' · '), LEAD_LENGTH);
}

function buildCompareItems(rows) {
  const items = [];
  let listed = [];
  const flush = () => {
    items.push(...fragments(listed).map((message) => ({ kind: 'message', message })));
    listed = [];
  };
  const labelMap = {
    same: (n) => `${n} 项未变化`,
    added: (n) => `新增 ${n} 项`,
    removed: (n) => `移除 ${n} 项`,
  };
  for (let start = 0; start < rows.length;) {
    const { status } = rows[start];
    let end = start + 1;
    while (rows[end]?.status === status) end += 1;
    const run = rows.slice(start, end);
    if (status !== 'changed' && (status === 'same' || run.length > FOLD_OVER)) {
      flush();
      const messages = fragments(run);
      const known = run.flatMap(({ row }) => (row.tokens === null ? [] : [row.tokens]));
      items.push({
        kind: 'fold',
        fold: {
          id: `${status}:${run[0]?.row.id || ''}`,
          label: labelMap[status](run.length),
          note: runNames(messages),
          tokens: known.length > 0 ? known.reduce((s, v) => s + v, 0) : null,
          messages,
          change: status,
        },
      });
    } else {
      listed.push(...run);
    }
    start = end;
  }
  flush();
  return items;
}

function compareRequests(base, current) {
  const bySource = base.assembly !== null && current.assembly !== null;
  const before = buildOutline(base.view, base.assembly, bySource);
  const after = buildOutline(current.view, current.assembly, bySource);
  const rows = alignRows(before, after, bySource);
  const head = compareHead(before.head, after.head);

  let added = 0;
  let removed = 0;
  let changed = 0;
  let same = 0;
  for (const r of rows) {
    if (r.status === 'added') added += 1;
    else if (r.status === 'removed') removed += 1;
    else if (r.status === 'changed') changed += 1;
    else same += 1;
  }
  for (const h of head) {
    if (h.change?.kind === 'added') added += 1;
    else if (h.change?.kind === 'removed') removed += 1;
    else if (h.change?.kind === 'changed') changed += 1;
  }

  return {
    outline: {
      ...after,
      head,
      items: buildCompareItems(rows),
      response: null,
    },
    added,
    removed,
    changed,
    same,
    tokens: before.tokens !== null && after.tokens !== null ? after.tokens - before.tokens : null,
  };
}

function baseOptions(selection, entries, earlier) {
  const options = (entries || [])
    .filter((entry) => selection.kind === 'preview' || entry.id !== selection.id)
    .map((entry) => ({
      ref: { kind: 'log', id: entry.id },
      key: String(entry.id),
      timestampMs: entry.timestampMs,
      label: logLabel(entry),
    }));
  if (selection.kind === 'preview' && earlier) {
    options.push({
      ref: { kind: 'earlier' },
      key: 'earlier',
      timestampMs: earlier.timestampMs,
      label: `上一次预览 · ${formatClock(earlier.timestampMs)}`,
    });
  }
  return options.sort((a, b) => b.timestampMs - a.timestampMs);
}

function nearestBase(options, timestampMs) {
  return options.find((opt) => opt.timestampMs <= timestampMs) || options[options.length - 1] || null;
}

// === src/core/json-tree.js ===
function parseJsonSafe(raw) {
  if (typeof raw !== 'string') return raw;
  try {
    return JSON.parse(raw);
  } catch {
    return raw;
  }
}

function parseSseEvents(raw) {
  if (typeof raw !== 'string') return [];
  const blocks = raw.split(/\r?\n\r?\n/);
  const events = [];
  for (const block of blocks) {
    const trimmed = block.trim();
    if (!trimmed) continue;
    let eventName = '';
    const dataLines = [];
    for (const line of trimmed.split(/\r?\n/)) {
      if (line.startsWith('event:')) eventName = line.slice(6).trim();
      else if (line.startsWith('data:')) dataLines.push(line.slice(5).trimStart());
    }
    if (dataLines.length === 0) continue;
    const joined = dataLines.join('\n');
    let data = joined;
    if (joined !== '[DONE]') {
      try { data = JSON.parse(joined); } catch {}
    }
    events.push(eventName ? { event: eventName, data } : data);
  }
  return events;
}

function searchJsonTree(value, needle) {
  const q = String(needle || '').trim().toLowerCase();
  if (!q) return null;
  const keep = new Set();
  let count = 0;

  const walk = (val, path) => {
    let hit = false;
    if (val === null || typeof val !== 'object') {
      if (String(val).toLowerCase().includes(q)) {
        count += 1;
        hit = true;
      }
    } else if (Array.isArray(val)) {
      val.forEach((item, idx) => {
        if (walk(item, `${path}/${idx}`)) hit = true;
      });
    } else {
      Object.entries(val).forEach(([k, v]) => {
        const childPath = `${path}/${k.replace(/~/g, '~0').replace(/\//g, '~1')}`;
        let childHit = false;
        if (k.toLowerCase().includes(q)) {
          count += 1;
          childHit = true;
          keep.add(childPath);
        }
        if (walk(v, childPath)) childHit = true;
        if (childHit) hit = true;
      });
    }
    if (hit) keep.add(path);
    return hit;
  };

  walk(value, '');
  return { keep, count };
}

// === src/core/locator.js ===
function normalizeProbe(text) {
  return String(text || '').replace(/\s+/g, ' ').trim();
}

function getPromptManagerEl(identifier) {
  if (!identifier) return null;
  try {
    const escaped = typeof CSS !== 'undefined' && CSS.escape ? CSS.escape(identifier) : identifier.replace(/"/g, '\\"');
    return doc.querySelector(`#completion_prompt_manager_list [data-pm-identifier="${escaped}"]`);
  } catch {
    return null;
  }
}

function findChatFloorByText(text) {
  const probe = normalizeProbe(text);
  if (probe.length < 8) return null;
  const snippet = probe.slice(0, 60);
  const nodes = doc.querySelectorAll('#chat .mes');
  for (let i = nodes.length - 1; i >= 0; i--) {
    const mes = nodes[i];
    const body = normalizeProbe(mes.querySelector('.mes_text')?.textContent || '');
    if (body && (body.includes(snippet) || (body.length >= 8 && probe.includes(body.slice(0, 60))))) {
      const idAttr = mes.getAttribute('mesid');
      if (idAttr !== null) return Number(idAttr);
    }
  }
  return null;
}

function matchInAssembly(text, assembly) {
  const probe = normalizeProbe(text);
  if (!probe || probe.length < 6 || !assembly?.promptSources) return [];
  const head = probe.slice(0, 80);
  const hits = [];
  for (const src of assembly.promptSources) {
    for (const piece of (src.pieces || [])) {
      const pNorm = normalizeProbe(piece.text);
      if (!pNorm || pNorm.length < 6) continue;
      const pHead = pNorm.slice(0, 80);
      if (probe.includes(pHead) || pNorm.includes(head)) {
        const info = pieceName(piece, assembly.promptNames);
        hits.push({ piece, info });
      }
    }
  }
  return hits;
}

async function inspectRowSource(row, cachedAssembly = null) {
  const meta = row?.sourceMeta || null;
  const text = row?.body?.kind === 'text' ? row.body.text : '';
  const result = {
    type: meta?.type || 'unknown',
    typeLabel: '历史记录（未保存出处标签）',
    name: row?.name || '未命名段落',
    detail: row?.note || '',
    identifier: meta?.identifier || '',
    messageId: meta?.messageId,
    depth: meta?.depth,
    path: row?.path || null,
    worldRef: null,
    hint: '',
    searchSnippet: normalizeProbe(text).slice(0, 28),
    canJumpChat: false,
    canJumpPrompt: false,
    canJumpWorld: false,
  };

  if (meta?.type === 'chat') {
    result.typeLabel = '聊天记录楼层';
    result.canJumpChat = meta.messageId !== undefined;
  } else if (meta?.type === 'prompt') {
    result.typeLabel = '预设条目（Prompt Manager）';
    result.canJumpPrompt = Boolean(meta.identifier);
  } else if (meta?.type === 'extension') {
    const isWorld = String(meta.identifier || '').startsWith('customDepthWI') || row?.name === '世界书';
    result.typeLabel = isWorld ? '世界书条目（World Info）' : '扩展注入提示词';
  }

  // 如果是历史记录（无 sourceMeta），自动借用当前预览的 promptSources 反查精确来源！
  if (result.type === 'unknown' && text) {
    let assembly = cachedAssembly;
    if (!assembly) {
      const dev = getDevApi();
      if (dev?.requestInspector?.preview) {
        try {
          assembly = await dev.requestInspector.preview();
        } catch {}
      }
    }
    const hits = matchInAssembly(text, assembly);
    if (hits.length > 0) {
      const first = hits[0];
      result.type = first.piece.type;
      result.identifier = first.piece.identifier || '';
      result.messageId = first.piece.messageId;
      result.depth = first.piece.depth;
      result.name = hits.length === 1
        ? first.info.name
        : `${first.info.name} 等 ${hits.length} 项合并`;
      if (hits.length > 1) {
        result.detail = `包含：${hits.slice(0, 5).map((h) => h.info.name).join('、')}${hits.length > 5 ? '…' : ''}`;
      } else if (first.info.note) {
        result.detail = first.info.note;
      }

      if (first.piece.type === 'chat') {
        result.typeLabel = '聊天记录楼层（智能反查）';
        result.canJumpChat = first.piece.messageId !== undefined;
      } else if (first.piece.type === 'prompt') {
        result.typeLabel = '预设条目（智能反查）';
        result.canJumpPrompt = Boolean(first.piece.identifier);
      } else {
        const isWorld = String(first.piece.identifier || '').startsWith('customDepthWI') || first.info.name === '世界书';
        result.typeLabel = isWorld ? '世界书条目（智能反查）' : '扩展注入提示词（智能反查）';
      }
    }
  }

  // 如果来自世界书或仍未定位，尝试匹配最近激活的世界书条目
  const wiApi = host.__TAURITAVERN__?.api?.worldInfo;
  if (wiApi && typeof wiApi.getLastActivation === 'function') {
    try {
      const batch = await wiApi.getLastActivation();
      const entries = batch?.entries || [];
      if (entries.length > 0) {
        const matched = entries.find((e) => (
          (result.name && e.displayName && result.name.includes(e.displayName))
          || (text && e.displayName && text.includes(e.displayName))
        ));
        if (matched) {
          result.worldRef = { world: matched.world, uid: matched.uid };
          result.canJumpWorld = typeof wiApi.openEntry === 'function';
          if (result.type === 'unknown' || result.type === 'extension') {
            result.typeLabel = '世界书条目（World Info）';
            result.detail = [result.detail, `世界书：${matched.world} · ${matched.displayName}`].filter(Boolean).join(' · ');
          }
        }
      }
    } catch {}
  }

  // 仍未定位时，反查当前聊天楼层
  if (result.type === 'unknown' && text) {
    const floorId = findChatFloorByText(text);
    if (floorId !== null) {
      result.type = 'chat';
      result.typeLabel = '聊天记录楼层（智能匹配）';
      result.messageId = floorId;
      result.name = `聊天 #${floorId}`;
      result.canJumpChat = true;
    }
  }

  if (result.type === 'prompt' && result.identifier) {
    result.canJumpPrompt = Boolean(getPromptManagerEl(result.identifier) || doc.getElementById('rightNavDrawerIcon'));
  }

  if (result.type === 'unknown') {
    result.hint = 'TT 酒馆的历史日志仅保存原始报文，不保存来源标签；可切到顶部「预览」查看实时完整出处，或复制关键词在预设/世界书/扩展中搜索。';
  }

  return result;
}

function flashElement(el) {
  if (!el) return;
  try {
    el.scrollIntoView({ behavior: 'smooth', block: 'center' });
    const prevOutline = el.style.outline;
    const prevOffset = el.style.outlineOffset;
    const prevTransition = el.style.transition;
    el.style.transition = 'outline 220ms ease';
    el.style.outline = '3px solid #38bdf8';
    el.style.outlineOffset = '3px';
    host.setTimeout(() => {
      el.style.outline = prevOutline;
      el.style.outlineOffset = prevOffset;
      el.style.transition = prevTransition;
    }, 2600);
  } catch {}
}

function jumpToChatFloor(messageId) {
  if (messageId === undefined || messageId === null) return false;
  const mes = doc.querySelector(`#chat .mes[mesid="${messageId}"]`);
  if (!mes) {
    notify('warning', `当前聊天窗口中未找到第 #${messageId} 楼（可能已切换聊天或被折叠隐藏）`);
    return false;
  }
  flashElement(mes);
  notify('info', `已定位到聊天第 #${messageId} 楼`);
  return true;
}

async function jumpToWorldEntry(worldRef) {
  const wiApi = host.__TAURITAVERN__?.api?.worldInfo;
  if (!wiApi || typeof wiApi.openEntry !== 'function' || !worldRef) {
    notify('warning', '当前环境不支持直接打开该世界书条目');
    return false;
  }
  try {
    const res = await wiApi.openEntry(worldRef);
    if (res?.opened) {
      notify('info', `已打开世界书条目：${worldRef.world}`);
      return true;
    }
  } catch {}
  notify('warning', '未能打开对应世界书条目');
  return false;
}

function jumpToPromptEntry(identifier) {
  if (!identifier) return false;
  let item = getPromptManagerEl(identifier);
  if (!item) {
    const btn = doc.querySelector('#ai-config-button, .drawer-icon[data-target="left-nav-panel"]');
    if (btn && typeof btn.click === 'function') btn.click();
    host.setTimeout(() => {
      const delayed = getPromptManagerEl(identifier);
      if (delayed) {
        flashElement(delayed);
        notify('info', '已在预设列表中高亮该条目');
      } else {
        notify('info', `预设条目标识：${identifier}（请在预设列表中查找）`);
      }
    }, 250);
    return true;
  }
  flashElement(item);
  notify('info', '已在预设列表中高亮该条目');
  return true;
}

// === src/hot-reload.js ===
let reloadInFlight = false;

function fetchText(url, timeoutMs = 6500) {
  return new Promise((resolve, reject) => {
    let done = false;
    const timer = host.setTimeout(() => {
      if (done) return;
      done = true;
      reject(new Error('timeout'));
    }, timeoutMs);
    host.fetch(url, { cache: 'no-store' })
      .then((res) => {
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        return res.text();
      })
      .then((text) => {
        if (done) return;
        done = true;
        host.clearTimeout(timer);
        resolve(text);
      })
      .catch((err) => {
        if (done) return;
        done = true;
        host.clearTimeout(timer);
        reject(err);
      });
  });
}

function firstFulfilled(promises) {
  return new Promise((resolve, reject) => {
    let pending = promises.length;
    let firstErr = null;
    if (!pending) return reject(new Error('empty'));
    promises.forEach((p) => {
      Promise.resolve(p).then(resolve, (err) => {
        if (!firstErr) firstErr = err;
        pending -= 1;
        if (pending === 0) reject(firstErr || new Error('all failed'));
      });
    });
  });
}

async function resolveSha() {
  try {
    const raw = await fetchText(`https://api.github.com/repos/${REPO_OWNER}/${REPO_NAME}/commits/${BRANCH}`, 4000);
    const json = JSON.parse(raw);
    if (json && typeof json.sha === 'string' && json.sha.length >= 7) return json.sha;
  } catch {}
  return null;
}

function cdnUrls(relPath, ref) {
  const bust = ref === BRANCH ? `?t=${Date.now()}` : '';
  return [
    `https://fastly.jsdelivr.net/gh/${REPO_OWNER}/${REPO_NAME}@${ref}/${relPath}${bust}`,
    `https://gcore.jsdelivr.net/gh/${REPO_OWNER}/${REPO_NAME}@${ref}/${relPath}${bust}`,
    `https://testingcf.jsdelivr.net/gh/${REPO_OWNER}/${REPO_NAME}@${ref}/${relPath}${bust}`,
    `https://cdn.jsdelivr.net/gh/${REPO_OWNER}/${REPO_NAME}@${ref}/${relPath}${bust}`,
    `https://raw.githubusercontent.com/${REPO_OWNER}/${REPO_NAME}/${ref}/${relPath}${bust}`,
  ];
}

async function fetchRemote(relPath, sha) {
  if (sha) {
    return firstFulfilled(cdnUrls(relPath, sha).map((u) => fetchText(u, 6500)));
  }
  try {
    return await fetchText(
      `https://raw.githubusercontent.com/${REPO_OWNER}/${REPO_NAME}/${BRANCH}/${relPath}?t=${Date.now()}`,
      4500
    );
  } catch {
    host.fetch(`https://purge.jsdelivr.net/gh/${REPO_OWNER}/${REPO_NAME}@${BRANCH}/${relPath}`).catch(() => {});
    return firstFulfilled(cdnUrls(relPath, BRANCH).slice(0, 4).map((u) => fetchText(u, 6500)));
  }
}

function saveLoaderCache(code, hash) {
  try { host.localStorage?.setItem(LOADER_LS_HASH_KEY, hash); } catch {}
  try {
    const idb = host.indexedDB || window.indexedDB;
    if (!idb) return;
    const req = idb.open(LOADER_IDB_NAME, 1);
    req.onupgradeneeded = () => {
      if (!req.result.objectStoreNames.contains(LOADER_IDB_STORE)) {
        req.result.createObjectStore(LOADER_IDB_STORE);
      }
    };
    req.onsuccess = () => {
      try {
        const tx = req.result.transaction(LOADER_IDB_STORE, 'readwrite');
        tx.objectStore(LOADER_IDB_STORE).put(code, LOADER_KEY_CODE);
        tx.objectStore(LOADER_IDB_STORE).put(hash, LOADER_KEY_HASH);
      } catch {}
    };
  } catch {}
}

async function checkAndHotReload({ silent = true, getOpenState } = {}) {
  if (reloadInFlight) return { updated: false, reason: 'busy' };
  reloadInFlight = true;
  try {
    const sha = await resolveSha();
    const verRaw = await fetchRemote(VERSION_PATH, sha);
    const ver = JSON.parse(verRaw);
    const remoteHash = String(ver?.buildHash || '').trim().toLowerCase();
    const localHash = (typeof BUILD_HASH === 'string' ? BUILD_HASH : '').toLowerCase();

    if (!remoteHash || remoteHash === localHash) {
      return { updated: false, reason: 'latest', hash: localHash };
    }

    const code = await fetchRemote(BUNDLE_PATH, sha);
    if (!code || code.length < 200 || !code.includes('STRequestInspector')) {
      throw new Error('远端脚本校验失败');
    }

    const openState = typeof getOpenState === 'function' ? getOpenState() : null;
    saveLoaderCache(code, remoteHash);

    const prevRuntime = host[RUNTIME_KEY];
    if (prevRuntime && typeof prevRuntime.cleanup === 'function') {
      prevRuntime.cleanup();
    }

    const fn = new Function(code);
    fn();

    if (openState && openState.open && host.STRequestInspector?.open) {
      host.STRequestInspector.open({ select: openState.select || 'preview', mode: openState.mode });
    }
    if (!silent || openState?.open) {
      host.toastr?.success?.(`已热更新至新版 (${localHash || 'local'} → ${remoteHash})`, '请求查看器');
    }
    return { updated: true, from: localHash, to: remoteHash };
  } catch (err) {
    if (!silent) {
      host.toastr?.warning?.(`检查更新失败：${err?.message || err}`, '请求查看器');
    }
    return { updated: false, reason: 'error', error: err };
  } finally {
    reloadInFlight = false;
  }
}

// === src/ui/styles.js ===
const STYLES_CSS = `
/* === ST-RequestInspector Multi-Theme Design System === */
#st-ri-overlay {
  position: fixed !important;
  inset: 0 !important;
  width: 100vw !important;
  height: 100dvh !important;
  z-index: 2147483000 !important;
  display: flex !important;
  align-items: center;
  justify-content: center;
  padding: 18px;
  box-sizing: border-box;
  opacity: 0;
  pointer-events: none;
  transition: opacity 160ms ease;
  font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", "PingFang SC", "Hiragino Sans GB", "Microsoft YaHei", sans-serif;
  -webkit-font-smoothing: antialiased;
  color: var(--ri-text);
  background: var(--ri-backdrop);
  backdrop-filter: blur(8px);
  -webkit-backdrop-filter: blur(8px);
}

#st-ri-overlay.is-open {
  opacity: 1;
  pointer-events: auto;
}

#st-ri-overlay *,
#st-ri-overlay *::before,
#st-ri-overlay *::after {
  box-sizing: border-box;
}

/* 强力免疫酒馆及第三方主题的全局 button 样式污染 */
#st-ri-overlay button {
  margin: 0 !important;
  width: auto !important;
  height: auto !important;
  min-width: 0 !important;
  min-height: 0 !important;
  max-width: none !important;
  box-shadow: none;
  text-shadow: none !important;
  letter-spacing: normal !important;
  text-transform: none !important;
  line-height: 1.25 !important;
}

#st-ri-overlay i.fa-regular {
  font-family: "Font Awesome 6 Free" !important;
  font-weight: 400 !important;
}

/* --- Theme 1: 酒馆自适应 (SmartTheme) --- */
#st-ri-overlay[data-ri-theme="smart"] {
  --ri-backdrop: rgba(8, 10, 14, 0.56);
  --ri-bg: rgb(from var(--SmartThemeChatTintColor, #1a1d24) r g b / 0.96);
  --ri-surface: color-mix(in srgb, var(--SmartThemeBodyColor, #e5e7eb) 6%, var(--ri-bg));
  --ri-surface-2: color-mix(in srgb, var(--SmartThemeBodyColor, #e5e7eb) 10%, var(--ri-bg));
  --ri-surface-hover: color-mix(in srgb, var(--SmartThemeBodyColor, #e5e7eb) 14%, var(--ri-bg));
  --ri-border: color-mix(in srgb, var(--SmartThemeBorderColor, #4b5563) 55%, transparent);
  --ri-border-strong: color-mix(in srgb, var(--SmartThemeBorderColor, #6b7280) 85%, transparent);
  --ri-text: var(--SmartThemeBodyColor, #e8ecf2);
  --ri-text-sub: color-mix(in srgb, var(--SmartThemeBodyColor, #e8ecf2) 74%, transparent);
  --ri-text-dim: color-mix(in srgb, var(--SmartThemeBodyColor, #e8ecf2) 52%, transparent);
  --ri-accent: var(--SmartThemeQuoteColor, #60a5fa);
  --ri-accent-soft: color-mix(in srgb, var(--ri-accent) 16%, transparent);
  --ri-accent-text: var(--ri-accent);
  --ri-shadow: 0 24px 60px rgba(0, 0, 0, 0.42);
  --ri-code-bg: color-mix(in srgb, var(--ri-bg) 72%, #000 28%);
  --ri-role-system: #8b5cf6;
  --ri-role-user: #3b82f6;
  --ri-role-assistant: #10b981;
  --ri-role-tool: #f59e0b;
  --ri-cat-preset: #8b5cf6;
  --ri-cat-world: #f59e0b;
  --ri-cat-chat: #3b82f6;
  --ri-cat-other: #64748b;
  --ri-add: #22c55e;
  --ri-add-bg: rgba(34, 197, 94, 0.14);
  --ri-del: #ef4444;
  --ri-del-bg: rgba(239, 68, 68, 0.14);
  --ri-mod: #f59e0b;
  --ri-mod-bg: rgba(245, 158, 11, 0.14);
  --ri-mark-bg: rgba(250, 204, 21, 0.32);
}

/* --- Theme 2: 极简纸墨 (Editorial Light) --- */
#st-ri-overlay[data-ri-theme="editorial"] {
  --ri-backdrop: rgba(15, 23, 42, 0.36);
  --ri-bg: #f8f7f4;
  --ri-surface: #ffffff;
  --ri-surface-2: #f1f0ec;
  --ri-surface-hover: #eae8e2;
  --ri-border: rgba(15, 23, 42, 0.09);
  --ri-border-strong: rgba(15, 23, 42, 0.18);
  --ri-text: #18181b;
  --ri-text-sub: #475569;
  --ri-text-dim: #71717a;
  --ri-accent: #2563eb;
  --ri-accent-soft: rgba(37, 99, 235, 0.1);
  --ri-accent-text: #1d4ed8;
  --ri-shadow: 0 24px 64px rgba(15, 23, 42, 0.18), 0 1px 3px rgba(15, 23, 42, 0.08);
  --ri-code-bg: #f4f3ef;
  --ri-role-system: #7c3aed;
  --ri-role-user: #2563eb;
  --ri-role-assistant: #059669;
  --ri-role-tool: #d97706;
  --ri-cat-preset: #7c3aed;
  --ri-cat-world: #d97706;
  --ri-cat-chat: #2563eb;
  --ri-cat-other: #94a3b8;
  --ri-add: #15803d;
  --ri-add-bg: rgba(22, 163, 74, 0.12);
  --ri-del: #b91c1c;
  --ri-del-bg: rgba(220, 38, 38, 0.11);
  --ri-mod: #b45309;
  --ri-mod-bg: rgba(217, 119, 6, 0.12);
  --ri-mark-bg: rgba(250, 204, 21, 0.48);
}

/* --- Theme 3: 午夜曜石 (Obsidian Dark) --- */
#st-ri-overlay[data-ri-theme="obsidian"] {
  --ri-backdrop: rgba(3, 5, 10, 0.72);
  --ri-bg: #0e1118;
  --ri-surface: #151924;
  --ri-surface-2: #1c2231;
  --ri-surface-hover: #232a3d;
  --ri-border: rgba(148, 163, 184, 0.12);
  --ri-border-strong: rgba(148, 163, 184, 0.24);
  --ri-text: #eef2f8;
  --ri-text-sub: #a8b3c7;
  --ri-text-dim: #6c7890;
  --ri-accent: #818cf8;
  --ri-accent-soft: rgba(129, 140, 248, 0.16);
  --ri-accent-text: #a5b4fc;
  --ri-shadow: 0 28px 72px rgba(0, 0, 0, 0.62);
  --ri-code-bg: #0a0d13;
  --ri-role-system: #a78bfa;
  --ri-role-user: #60a5fa;
  --ri-role-assistant: #34d399;
  --ri-role-tool: #fbbf24;
  --ri-cat-preset: #a78bfa;
  --ri-cat-world: #fbbf24;
  --ri-cat-chat: #60a5fa;
  --ri-cat-other: #64748b;
  --ri-add: #4ade80;
  --ri-add-bg: rgba(74, 222, 128, 0.14);
  --ri-del: #f87171;
  --ri-del-bg: rgba(248, 113, 113, 0.14);
  --ri-mod: #fbbf24;
  --ri-mod-bg: rgba(251, 191, 36, 0.14);
  --ri-mark-bg: rgba(250, 204, 21, 0.28);
}

/* --- Theme 4: 暖雾羊皮纸 (Parchment) --- */
#st-ri-overlay[data-ri-theme="parchment"] {
  --ri-backdrop: rgba(38, 28, 18, 0.42);
  --ri-bg: #f3ede2;
  --ri-surface: #fbf8f1;
  --ri-surface-2: #eae1d2;
  --ri-surface-hover: #e2d6c3;
  --ri-border: rgba(101, 74, 42, 0.14);
  --ri-border-strong: rgba(101, 74, 42, 0.26);
  --ri-text: #2e241b;
  --ri-text-sub: #5c4b3b;
  --ri-text-dim: #8a7763;
  --ri-accent: #b45309;
  --ri-accent-soft: rgba(180, 83, 9, 0.12);
  --ri-accent-text: #92400e;
  --ri-shadow: 0 24px 60px rgba(46, 36, 27, 0.24);
  --ri-code-bg: #efe7d8;
  --ri-role-system: #7c3aed;
  --ri-role-user: #2563eb;
  --ri-role-assistant: #2f7d57;
  --ri-role-tool: #b45309;
  --ri-cat-preset: #8b5cf6;
  --ri-cat-world: #c26d18;
  --ri-cat-chat: #3b719f;
  --ri-cat-other: #8a7763;
  --ri-add: #2b7a4b;
  --ri-add-bg: rgba(43, 122, 75, 0.13);
  --ri-del: #b53a2d;
  --ri-del-bg: rgba(181, 58, 45, 0.12);
  --ri-mod: #b45309;
  --ri-mod-bg: rgba(180, 83, 9, 0.13);
  --ri-mark-bg: rgba(234, 179, 8, 0.36);
}

/* --- Theme 5: 静谧极光 (Nordic Slate) --- */
#st-ri-overlay[data-ri-theme="nordic"] {
  --ri-backdrop: rgba(10, 15, 24, 0.66);
  --ri-bg: #171e2b;
  --ri-surface: #1f293a;
  --ri-surface-2: #273449;
  --ri-surface-hover: #30405a;
  --ri-border: rgba(148, 180, 214, 0.14);
  --ri-border-strong: rgba(148, 180, 214, 0.28);
  --ri-text: #e6eef8;
  --ri-text-sub: #a9bfd6;
  --ri-text-dim: #738aa6;
  --ri-accent: #38bdf8;
  --ri-accent-soft: rgba(56, 189, 248, 0.15);
  --ri-accent-text: #7dd3fc;
  --ri-shadow: 0 28px 70px rgba(7, 12, 20, 0.56);
  --ri-code-bg: #121824;
  --ri-role-system: #c084fc;
  --ri-role-user: #38bdf8;
  --ri-role-assistant: #2dd4bf;
  --ri-role-tool: #fbbf24;
  --ri-cat-preset: #c084fc;
  --ri-cat-world: #fbbf24;
  --ri-cat-chat: #38bdf8;
  --ri-cat-other: #64748b;
  --ri-add: #2dd4bf;
  --ri-add-bg: rgba(45, 212, 191, 0.14);
  --ri-del: #fb7185;
  --ri-del-bg: rgba(251, 113, 133, 0.14);
  --ri-mod: #fbbf24;
  --ri-mod-bg: rgba(251, 191, 36, 0.14);
  --ri-mark-bg: rgba(56, 189, 248, 0.3);
}

/* --- Theme 6: Kindle 墨水屏 (E-Ink Paper) --- */
#st-ri-overlay[data-ri-theme="kindle"] {
  --ri-backdrop: rgba(28, 28, 26, 0.42);
  --ri-bg: #e9e7e0;
  --ri-surface: #f2f0ea;
  --ri-surface-2: #dfddd5;
  --ri-surface-hover: #d5d2c8;
  --ri-border: rgba(28, 28, 26, 0.14);
  --ri-border-strong: rgba(28, 28, 26, 0.28);
  --ri-text: #1c1c1a;
  --ri-text-sub: #444440;
  --ri-text-dim: #6e6e68;
  --ri-accent: #2c2c29;
  --ri-accent-soft: rgba(28, 28, 26, 0.1);
  --ri-accent-text: #1c1c1a;
  --ri-shadow: 0 22px 54px rgba(28, 28, 26, 0.22);
  --ri-code-bg: #e3e1d9;
  --ri-role-system: #4a4a45;
  --ri-role-user: #2c2c29;
  --ri-role-assistant: #5c5c55;
  --ri-role-tool: #75756c;
  --ri-cat-preset: #3c3c38;
  --ri-cat-world: #696960;
  --ri-cat-chat: #8c8c82;
  --ri-cat-other: #b0b0a6;
  --ri-add: #2e5e3e;
  --ri-add-bg: rgba(46, 94, 62, 0.12);
  --ri-del: #8a3028;
  --ri-del-bg: rgba(138, 48, 40, 0.11);
  --ri-mod: #7a5a1e;
  --ri-mod-bg: rgba(122, 90, 30, 0.12);
  --ri-mark-bg: rgba(190, 175, 110, 0.42);
}

/* --- Theme 7: 莫兰迪 · 灰绿 (Morandi Sage) --- */
#st-ri-overlay[data-ri-theme="morandi-sage"] {
  --ri-backdrop: rgba(34, 42, 36, 0.38);
  --ri-bg: #ecefe9;
  --ri-surface: #f6f8f4;
  --ri-surface-2: #e1e6dd;
  --ri-surface-hover: #d7ded2;
  --ri-border: rgba(74, 92, 78, 0.14);
  --ri-border-strong: rgba(74, 92, 78, 0.26);
  --ri-text: #2c352e;
  --ri-text-sub: #526155;
  --ri-text-dim: #7b8a7e;
  --ri-accent: #5f7363;
  --ri-accent-soft: rgba(95, 115, 99, 0.14);
  --ri-accent-text: #46594a;
  --ri-shadow: 0 24px 58px rgba(44, 53, 46, 0.2);
  --ri-code-bg: #e5eae1;
  --ri-role-system: #7c758a;
  --ri-role-user: #5f788a;
  --ri-role-assistant: #5f7363;
  --ri-role-tool: #9c8265;
  --ri-cat-preset: #80788f;
  --ri-cat-world: #a68b6c;
  --ri-cat-chat: #647f91;
  --ri-cat-other: #8f9991;
  --ri-add: #4b7358;
  --ri-add-bg: rgba(75, 115, 88, 0.13);
  --ri-del: #9e5858;
  --ri-del-bg: rgba(158, 88, 88, 0.12);
  --ri-mod: #96774c;
  --ri-mod-bg: rgba(150, 119, 76, 0.13);
  --ri-mark-bg: rgba(196, 179, 120, 0.38);
}

/* --- Theme 8: 莫兰迪 · 烟粉 (Morandi Dusty Rose) --- */
#st-ri-overlay[data-ri-theme="morandi-rose"] {
  --ri-backdrop: rgba(48, 34, 36, 0.38);
  --ri-bg: #f3eceb;
  --ri-surface: #faf6f5;
  --ri-surface-2: #e9dedc;
  --ri-surface-hover: #dfd2cf;
  --ri-border: rgba(115, 80, 84, 0.14);
  --ri-border-strong: rgba(115, 80, 84, 0.25);
  --ri-text: #382a2c;
  --ri-text-sub: #665154;
  --ri-text-dim: #8f7a7d;
  --ri-accent: #9c666a;
  --ri-accent-soft: rgba(156, 102, 106, 0.14);
  --ri-accent-text: #804d51;
  --ri-shadow: 0 24px 58px rgba(56, 42, 44, 0.2);
  --ri-code-bg: #ede3e1;
  --ri-role-system: #8a728c;
  --ri-role-user: #708294;
  --ri-role-assistant: #9c666a;
  --ri-role-tool: #a68468;
  --ri-cat-preset: #8c728e;
  --ri-cat-world: #ad8b6e;
  --ri-cat-chat: #708294;
  --ri-cat-other: #9c8c8e;
  --ri-add: #537a62;
  --ri-add-bg: rgba(83, 122, 98, 0.13);
  --ri-del: #a85258;
  --ri-del-bg: rgba(168, 82, 88, 0.12);
  --ri-mod: #9e7950;
  --ri-mod-bg: rgba(158, 121, 80, 0.13);
  --ri-mark-bg: rgba(214, 174, 134, 0.4);
}

/* --- Theme 9: 莫兰迪 · 雾蓝 (Morandi Slate Blue) --- */
#st-ri-overlay[data-ri-theme="morandi-blue"] {
  --ri-backdrop: rgba(28, 38, 48, 0.38);
  --ri-bg: #eaedf2;
  --ri-surface: #f5f7fa;
  --ri-surface-2: #dde2ea;
  --ri-surface-hover: #d1d8e3;
  --ri-border: rgba(65, 86, 108, 0.14);
  --ri-border-strong: rgba(65, 86, 108, 0.26);
  --ri-text: #25303b;
  --ri-text-sub: #4c5d6e;
  --ri-text-dim: #778899;
  --ri-accent: #526d82;
  --ri-accent-soft: rgba(82, 109, 130, 0.14);
  --ri-accent-text: #3b5468;
  --ri-shadow: 0 24px 58px rgba(37, 48, 59, 0.2);
  --ri-code-bg: #e2e6ee;
  --ri-role-system: #757294;
  --ri-role-user: #526d82;
  --ri-role-assistant: #547a74;
  --ri-role-tool: #968063;
  --ri-cat-preset: #757294;
  --ri-cat-world: #9e8668;
  --ri-cat-chat: #526d82;
  --ri-cat-other: #8794a1;
  --ri-add: #457566;
  --ri-add-bg: rgba(69, 117, 102, 0.13);
  --ri-del: #9e545c;
  --ri-del-bg: rgba(158, 84, 92, 0.12);
  --ri-mod: #94764a;
  --ri-mod-bg: rgba(148, 118, 74, 0.13);
  --ri-mark-bg: rgba(168, 192, 214, 0.42);
}

/* --- Theme 10: 京都抹茶和纸 (Kyoto Matcha) --- */
#st-ri-overlay[data-ri-theme="matcha"] {
  --ri-backdrop: rgba(30, 42, 30, 0.4);
  --ri-bg: #f1f3ec;
  --ri-surface: #f9faf6;
  --ri-surface-2: #e5e9dc;
  --ri-surface-hover: #dbe1cf;
  --ri-border: rgba(74, 107, 72, 0.15);
  --ri-border-strong: rgba(74, 107, 72, 0.28);
  --ri-text: #253024;
  --ri-text-sub: #4c5e4a;
  --ri-text-dim: #768874;
  --ri-accent: #4a6b48;
  --ri-accent-soft: rgba(74, 107, 72, 0.13);
  --ri-accent-text: #375435;
  --ri-shadow: 0 24px 58px rgba(37, 48, 36, 0.2);
  --ri-code-bg: #e9ede2;
  --ri-role-system: #6e6a8f;
  --ri-role-user: #497187;
  --ri-role-assistant: #4a6b48;
  --ri-role-tool: #a67642;
  --ri-cat-preset: #6e6a8f;
  --ri-cat-world: #a67642;
  --ri-cat-chat: #497187;
  --ri-cat-other: #8a9486;
  --ri-add: #3d7548;
  --ri-add-bg: rgba(61, 117, 72, 0.13);
  --ri-del: #a64b42;
  --ri-del-bg: rgba(166, 75, 66, 0.12);
  --ri-mod: #9c7232;
  --ri-mod-bg: rgba(156, 114, 50, 0.13);
  --ri-mark-bg: rgba(196, 206, 128, 0.45);
}

/* --- Theme 11: 焦糖拿铁暗夜 (Espresso Dark) --- */
#st-ri-overlay[data-ri-theme="espresso"] {
  --ri-backdrop: rgba(12, 9, 7, 0.72);
  --ri-bg: #191512;
  --ri-surface: #231d19;
  --ri-surface-2: #2d2520;
  --ri-surface-hover: #382e28;
  --ri-border: rgba(212, 168, 130, 0.13);
  --ri-border-strong: rgba(212, 168, 130, 0.26);
  --ri-text: #f2e9e1;
  --ri-text-sub: #c4b3a3;
  --ri-text-dim: #8c7a6b;
  --ri-accent: #d49a6a;
  --ri-accent-soft: rgba(212, 154, 106, 0.16);
  --ri-accent-text: #e6b58a;
  --ri-shadow: 0 28px 72px rgba(0, 0, 0, 0.62);
  --ri-code-bg: #13100d;
  --ri-role-system: #c49cd4;
  --ri-role-user: #7eb0d5;
  --ri-role-assistant: #7cc49b;
  --ri-role-tool: #e0aa68;
  --ri-cat-preset: #c49cd4;
  --ri-cat-world: #e0aa68;
  --ri-cat-chat: #7eb0d5;
  --ri-cat-other: #8c7a6b;
  --ri-add: #7cc49b;
  --ri-add-bg: rgba(124, 196, 155, 0.14);
  --ri-del: #e07b72;
  --ri-del-bg: rgba(224, 123, 114, 0.14);
  --ri-mod: #e0aa68;
  --ri-mod-bg: rgba(224, 170, 104, 0.14);
  --ri-mark-bg: rgba(212, 154, 106, 0.32);
}

/* --- Theme 12: 暮色梅子暗夜 (Plum Twilight) --- */
#st-ri-overlay[data-ri-theme="plum-night"] {
  --ri-backdrop: rgba(12, 8, 18, 0.72);
  --ri-bg: #17131d;
  --ri-surface: #211c2a;
  --ri-surface-2: #2b2436;
  --ri-surface-hover: #362e44;
  --ri-border: rgba(196, 168, 224, 0.14);
  --ri-border-strong: rgba(196, 168, 224, 0.26);
  --ri-text: #f0ebf7;
  --ri-text-sub: #bfb3cf;
  --ri-text-dim: #847799;
  --ri-accent: #c084fc;
  --ri-accent-soft: rgba(192, 132, 252, 0.16);
  --ri-accent-text: #d8b4fe;
  --ri-shadow: 0 28px 72px rgba(8, 5, 14, 0.62);
  --ri-code-bg: #110e17;
  --ri-role-system: #d8b4fe;
  --ri-role-user: #7dd3fc;
  --ri-role-assistant: #6ee7b7;
  --ri-role-tool: #fcd34d;
  --ri-cat-preset: #d8b4fe;
  --ri-cat-world: #fcd34d;
  --ri-cat-chat: #7dd3fc;
  --ri-cat-other: #847799;
  --ri-add: #6ee7b7;
  --ri-add-bg: rgba(110, 231, 183, 0.14);
  --ri-del: #fda4af;
  --ri-del-bg: rgba(253, 164, 175, 0.14);
  --ri-mod: #fcd34d;
  --ri-mod-bg: rgba(252, 211, 77, 0.14);
  --ri-mark-bg: rgba(192, 132, 252, 0.32);
}

/* --- Main Shell --- */
.ri-shell {
  width: min(1160px, 100%);
  height: min(880px, 100%);
  display: flex;
  flex-direction: column;
  background: var(--ri-bg);
  border: 1px solid var(--ri-border-strong);
  border-radius: 18px;
  box-shadow: var(--ri-shadow);
  overflow: hidden;
  transform: translateY(10px) scale(0.985);
  transition: transform 180ms cubic-bezier(0.2, 0.8, 0.2, 1);
}

#st-ri-overlay.is-open .ri-shell {
  transform: translateY(0) scale(1);
}

/* --- Top Header --- */
.ri-header {
  flex-shrink: 0;
  display: flex;
  flex-direction: column;
  gap: 8px;
  padding: 11px 16px 10px;
  background: var(--ri-surface);
  border-bottom: 1px solid var(--ri-border);
}

.ri-header-row {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  flex-wrap: nowrap;
  min-height: 32px;
}

.ri-brand {
  display: flex;
  align-items: center;
  gap: 8px;
  min-width: 0;
  flex: 1;
  overflow: hidden;
}

.ri-brand-icon {
  width: 28px;
  height: 28px;
  border-radius: 8px;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  background: var(--ri-accent-soft);
  color: var(--ri-accent-text);
  font-size: 13px;
  flex-shrink: 0;
}

.ri-brand-title {
  font-size: 14.5px;
  font-weight: 700;
  letter-spacing: 0.01em;
  color: var(--ri-text);
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.ri-actions {
  display: flex;
  align-items: center;
  gap: 16px;
  flex-shrink: 0;
  flex-wrap: nowrap;
}

/* --- Segmented Controls & Selects --- */
.ri-controls {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  flex-wrap: nowrap;
}

.ri-seg-group {
  display: inline-flex;
  align-items: center;
  background: var(--ri-surface-2);
  border: 1px solid var(--ri-border);
  border-radius: 10px;
  padding: 3px;
  gap: 2px;
  min-width: 0;
}

.ri-seg-group.is-request {
  flex: 1 1 auto;
  max-width: 440px;
}

.ri-seg-group.is-modes {
  flex: 0 0 auto;
}

.ri-seg-btn {
  appearance: none;
  border: none !important;
  background: transparent;
  color: var(--ri-text-sub);
  font-size: 12.5px !important;
  font-weight: 500;
  padding: 5px 11px !important;
  border-radius: 7px;
  cursor: pointer;
  display: inline-flex !important;
  align-items: center;
  justify-content: center;
  gap: 5px;
  transition: background 140ms ease, color 140ms ease;
  white-space: nowrap !important;
  flex-shrink: 0;
}

.ri-seg-btn:hover {
  color: var(--ri-text);
  background: var(--ri-surface-hover);
}

.ri-seg-btn.is-active {
  background: var(--ri-surface);
  color: var(--ri-accent-text);
  font-weight: 600;
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.12);
}

.ri-select {
  appearance: none;
  border: none;
  background: transparent;
  color: var(--ri-text-sub);
  font-size: 12.5px;
  font-weight: 500;
  padding: 5px 28px 5px 10px !important;
  border-radius: 7px;
  cursor: pointer;
  min-width: 0;
  width: 0;
  flex: 1 1 0;
  max-width: 100%;
  text-overflow: ellipsis;
  white-space: nowrap;
  overflow: hidden;
  background-image: linear-gradient(45deg, transparent 50%, var(--ri-text-dim) 50%),
                    linear-gradient(135deg, var(--ri-text-dim) 50%, transparent 50%);
  background-position: calc(100% - 12px) 52%, calc(100% - 7px) 52%;
  background-size: 5px 5px, 5px 5px;
  background-repeat: no-repeat;
}

.ri-select.is-active {
  background-color: var(--ri-surface);
  color: var(--ri-accent-text);
  font-weight: 600;
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.12);
}

.ri-select option {
  background: var(--ri-surface);
  color: var(--ri-text);
}

.ri-icon-btn {
  appearance: none;
  border: none !important;
  background: transparent;
  color: var(--ri-text-sub);
  height: 36px !important;
  width: 36px !important;
  padding: 0 !important;
  border-radius: 9px;
  cursor: pointer;
  display: inline-flex !important;
  align-items: center;
  justify-content: center;
  font-size: 15px !important;
  flex-shrink: 0;
  white-space: nowrap !important;
  transition: background 140ms ease, color 140ms ease;
}

.ri-icon-btn:hover {
  background: var(--ri-surface-hover);
  color: var(--ri-text);
}

.ri-icon-btn.is-active {
  background: var(--ri-accent-soft);
  color: var(--ri-accent-text);
}

.ri-icon-btn.is-close:hover {
  background: var(--ri-del-bg);
  color: var(--ri-del);
}

/* --- Sub-drawer (Search / Theme / More) --- */
.ri-subbar {
  display: none;
  padding: 10px 18px;
  background: var(--ri-surface-2);
  border-bottom: 1px solid var(--ri-border);
  flex-shrink: 0;
}

.ri-subbar.is-open {
  display: block;
}

.ri-search-wrap {
  display: flex;
  align-items: center;
  gap: 8px;
  background: var(--ri-surface);
  border: 1px solid var(--ri-border-strong);
  border-radius: 10px;
  padding: 0 12px;
}

.ri-search-wrap i {
  color: var(--ri-text-dim);
  font-size: 13px;
}

.ri-search-input {
  flex: 1;
  border: none !important;
  background: transparent !important;
  color: var(--ri-text) !important;
  font-size: 13px !important;
  padding: 8px 0 !important;
  outline: none !important;
  box-shadow: none !important;
}

.ri-theme-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(168px, 1fr));
  gap: 8px;
  max-height: 280px;
  overflow-y: auto;
  padding-right: 2px;
}

.ri-theme-card {
  appearance: none;
  border: 1px solid var(--ri-border);
  background: var(--ri-surface);
  color: var(--ri-text);
  border-radius: 11px;
  padding: 10px 12px;
  display: flex;
  align-items: center;
  gap: 10px;
  text-align: left;
  cursor: pointer;
  transition: border-color 140ms ease, background 140ms ease, transform 120ms ease;
}

.ri-theme-card:hover {
  border-color: var(--ri-border-strong);
  background: var(--ri-surface-hover);
}

.ri-theme-card.is-active {
  border-color: var(--ri-accent);
  background: var(--ri-accent-soft);
}

.ri-theme-dot {
  width: 24px;
  height: 24px;
  border-radius: 50%;
  flex-shrink: 0;
  border: 2px solid rgba(255, 255, 255, 0.25);
  box-shadow: 0 2px 6px rgba(0, 0, 0, 0.18);
}

.ri-theme-name {
  font-size: 12.5px;
  font-weight: 600;
  line-height: 1.3;
}

.ri-theme-desc {
  font-size: 11px;
  color: var(--ri-text-dim);
  margin-top: 2px;
}

.ri-more-grid {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
}

.ri-more-group {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 8px;
}

.ri-pill-btn {
  appearance: none;
  border: 1px solid var(--ri-border-strong) !important;
  background: var(--ri-surface);
  color: var(--ri-text);
  font-size: 12px !important;
  font-weight: 500;
  padding: 6px 11px !important;
  border-radius: 8px;
  cursor: pointer;
  display: inline-flex !important;
  align-items: center;
  gap: 5px;
  white-space: nowrap !important;
  flex-shrink: 0;
  transition: background 140ms ease, border-color 140ms ease;
}

.ri-pill-btn:hover {
  background: var(--ri-surface-hover);
  border-color: var(--ri-accent);
  color: var(--ri-accent-text);
}

.ri-keep-box {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  font-size: 12px;
  color: var(--ri-text-sub);
}

.ri-keep-input {
  width: 64px !important;
  padding: 5px 8px !important;
  border-radius: 7px !important;
  border: 1px solid var(--ri-border-strong) !important;
  background: var(--ri-surface) !important;
  color: var(--ri-text) !important;
  font-size: 12px !important;
  text-align: center;
}

/* --- Scroll Body --- */
.ri-body {
  flex: 1;
  min-height: 0;
  overflow-y: auto;
  overflow-x: hidden;
  padding: 16px 18px 28px;
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.ri-body > * {
  flex-shrink: 0 !important;
  min-width: 0;
  max-width: 100%;
}

#st-ri-overlay[data-ri-scrollbar="hidden"] .ri-body {
  scrollbar-width: none !important;
}
#st-ri-overlay[data-ri-scrollbar="hidden"] .ri-body::-webkit-scrollbar {
  display: none !important;
}

/* --- Summary Dashboard Card --- */
.ri-hero {
  background: var(--ri-surface);
  border: 1px solid var(--ri-border);
  border-radius: 14px;
  padding: 14px 16px;
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.ri-hero-top {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 8px;
  flex-wrap: nowrap;
}

.ri-hero-badges {
  flex: 1 1 auto;
  min-width: 0;
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 6px;
}

.ri-badge {
  display: inline-flex;
  align-items: center;
  gap: 5px;
  padding: 3px 9px;
  border-radius: 999px;
  font-size: 11.5px;
  font-weight: 600;
  background: var(--ri-surface-2);
  color: var(--ri-text-sub);
  border: 1px solid var(--ri-border);
}

.ri-badge.is-accent {
  background: var(--ri-accent-soft);
  color: var(--ri-accent-text);
  border-color: transparent;
}

.ri-badge.is-ok {
  background: var(--ri-add-bg);
  color: var(--ri-add);
  border-color: transparent;
}

.ri-badge.is-err {
  background: var(--ri-del-bg);
  color: var(--ri-del);
  border-color: transparent;
}

.ri-badge.is-warn {
  background: var(--ri-mod-bg);
  color: var(--ri-mod);
  border-color: transparent;
}

.ri-hero-tools {
  display: flex;
  align-items: center;
  gap: 4px;
  flex-shrink: 0;
  margin-top: -2px;
}

/* --- Token Breakdown Bar --- */
.ri-breakdown {
  display: flex;
  flex-direction: column;
  gap: 7px;
}

.ri-bar-track {
  height: 8px;
  border-radius: 999px;
  background: var(--ri-surface-2);
  overflow: hidden;
  display: flex;
  gap: 2px;
}

.ri-bar-seg {
  height: 100%;
  border-radius: 999px;
  transition: width 260ms ease;
}

.ri-bar-legend {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 12px;
  font-size: 11.5px;
  color: var(--ri-text-sub);
}

.ri-legend-item {
  display: inline-flex;
  align-items: center;
  gap: 5px;
}

.ri-legend-dot {
  width: 8px;
  height: 8px;
  border-radius: 50%;
}

/* --- Compare Bar --- */
.ri-compare-bar {
  display: flex;
  flex-direction: column;
  gap: 8px;
  padding: 10px 12px;
  background: var(--ri-surface);
  border: 1px solid var(--ri-border);
  border-radius: 12px;
  min-width: 0;
  max-width: 100%;
  overflow: hidden;
}

.ri-compare-pick {
  display: flex;
  align-items: center;
  gap: 8px;
  width: 100%;
  min-width: 0;
  max-width: 100%;
  font-size: 12.5px;
  color: var(--ri-text-sub);
}

.ri-compare-pick > i,
.ri-compare-pick > span {
  flex-shrink: 0;
  white-space: nowrap;
}

.ri-compare-pick > select.ri-select {
  flex: 1 1 0 !important;
  width: 0 !important;
  min-width: 0 !important;
  max-width: 100% !important;
}

.ri-compare-stats {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 8px;
  font-size: 12px;
}

.ri-stat-chip {
  padding: 2px 8px;
  border-radius: 6px;
  font-weight: 600;
}
.ri-stat-chip.is-add { background: var(--ri-add-bg); color: var(--ri-add); }
.ri-stat-chip.is-del { background: var(--ri-del-bg); color: var(--ri-del); }
.ri-stat-chip.is-mod { background: var(--ri-mod-bg); color: var(--ri-mod); }
.ri-stat-chip.is-same { background: var(--ri-surface-2); color: var(--ri-text-dim); font-weight: 500; }

/* --- Notices / Errors --- */
.ri-notice {
  background: var(--ri-mod-bg);
  border: 1px solid color-mix(in srgb, var(--ri-mod) 35%, transparent);
  color: var(--ri-text);
  border-radius: 11px;
  padding: 9px 13px;
  font-size: 12.5px;
}

.ri-notice.is-error {
  background: var(--ri-del-bg);
  border-color: color-mix(in srgb, var(--ri-del) 35%, transparent);
  color: var(--ri-del);
}

.ri-notice summary {
  cursor: pointer;
  font-weight: 600;
}

.ri-notice ul {
  margin: 6px 0 0 18px;
  padding: 0;
  color: var(--ri-text-sub);
}

/* --- Section Divider --- */
.ri-section-title {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  font-size: 12px;
  font-weight: 700;
  letter-spacing: 0.02em;
  color: var(--ri-text-dim);
  padding: 4px 2px 0;
}

.ri-section-title-left {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  min-width: 0;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.ri-section-actions {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  flex-shrink: 0;
  white-space: nowrap;
}

/* --- Param Chips Grid --- */
.ri-param-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(160px, 1fr));
  gap: 8px;
}

.ri-param-card {
  background: var(--ri-surface);
  border: 1px solid var(--ri-border);
  border-radius: 11px;
  padding: 9px 11px;
  display: flex;
  flex-direction: column;
  gap: 3px;
}

.ri-param-label {
  font-size: 11px;
  color: var(--ri-text-dim);
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 4px;
}

.ri-param-key {
  font-family: ui-monospace, SFMono-Regular, Menlo, Consolas, monospace;
  font-size: 10px;
  opacity: 0.72;
}

.ri-param-val {
  font-size: 13px;
  font-weight: 600;
  color: var(--ri-text);
  word-break: break-word;
}

/* --- Message Card & Rows --- */
.ri-msg-card {
  background: var(--ri-surface);
  border: 1px solid var(--ri-border);
  border-left: 3.5px solid var(--ri-role-system);
  border-radius: 12px;
  overflow: hidden;
  flex-shrink: 0;
  transition: border-color 140ms ease;
}

.ri-msg-card[data-tone="system"] { border-left-color: var(--ri-role-system); }
.ri-msg-card[data-tone="user"] { border-left-color: var(--ri-role-user); }
.ri-msg-card[data-tone="assistant"] { border-left-color: var(--ri-role-assistant); }
.ri-msg-card[data-tone="tool"] { border-left-color: var(--ri-role-tool); }

.ri-msg-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  padding: 7px 12px;
  background: var(--ri-surface-2);
  border-bottom: 1px solid var(--ri-border);
  font-size: 11.5px;
}

.ri-role-tag {
  display: inline-flex;
  align-items: center;
  gap: 5px;
  font-weight: 700;
  color: var(--ri-text);
}

.ri-msg-card[data-tone="system"] .ri-role-tag i { color: var(--ri-role-system); }
.ri-msg-card[data-tone="user"] .ri-role-tag i { color: var(--ri-role-user); }
.ri-msg-card[data-tone="assistant"] .ri-role-tag i { color: var(--ri-role-assistant); }
.ri-msg-card[data-tone="tool"] .ri-role-tag i { color: var(--ri-role-tool); }

.ri-msg-meta {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  color: var(--ri-text-dim);
}

.ri-row {
  border-bottom: 1px solid var(--ri-border);
}

.ri-row:last-child {
  border-bottom: none;
}

.ri-row[data-change="added"] { background: var(--ri-add-bg); }
.ri-row[data-change="removed"] { background: var(--ri-del-bg); }
.ri-row[data-change="changed"] { background: var(--ri-mod-bg); }

.ri-row-trigger {
  width: 100%;
  color: inherit;
  padding: 11px 13px;
  text-align: left;
  cursor: pointer;
  display: flex;
  align-items: flex-start;
  gap: 10px;
  user-select: none;
  transition: background 120ms ease;
}

.ri-row-trigger.is-static {
  cursor: default;
}

.ri-row-trigger:not(.is-static):hover {
  background: var(--ri-surface-hover);
}

.ri-row-chevron {
  width: 14px;
  margin-top: 3px;
  color: var(--ri-text-dim);
  font-size: 11px;
  transition: transform 140ms ease;
  flex-shrink: 0;
  text-align: center;
}

.ri-row.is-open .ri-row-chevron {
  transform: rotate(90deg);
  color: var(--ri-accent-text);
}

.ri-row-main {
  flex: 1;
  min-width: 0;
  display: flex;
  flex-direction: column;
  gap: 3px;
}

.ri-row-top {
  display: flex;
  align-items: center;
  gap: 6px;
  flex-wrap: wrap;
}

.ri-row-name {
  font-size: 13px;
  font-weight: 600;
  color: var(--ri-text);
}

.ri-row-note {
  font-size: 11.5px;
  color: var(--ri-text-dim);
}

.ri-row-tag {
  font-size: 10.5px;
  font-weight: 600;
  padding: 1px 6px;
  border-radius: 5px;
  background: var(--ri-accent-soft);
  color: var(--ri-accent-text);
}

.ri-row-lead {
  font-size: 12.5px;
  line-height: 1.5;
  color: var(--ri-text-sub);
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
  word-break: break-word;
}

.ri-row-lead.is-code {
  font-family: ui-monospace, SFMono-Regular, Menlo, Consolas, monospace;
  font-size: 11.5px;
}

.ri-row-right {
  display: flex;
  align-items: center;
  gap: 8px;
  flex-shrink: 0;
}

.ri-token-pill {
  font-size: 11px;
  font-variant-numeric: tabular-nums;
  color: var(--ri-text-dim);
  background: var(--ri-surface-2);
  padding: 2px 7px;
  border-radius: 999px;
  border: 1px solid var(--ri-border);
}

.ri-change-sign {
  font-size: 11px;
  font-weight: 700;
  padding: 2px 6px;
  border-radius: 5px;
  font-family: ui-monospace, SFMono-Regular, Menlo, Consolas, monospace;
}
.ri-change-sign.is-add { background: var(--ri-add-bg); color: var(--ri-add); }
.ri-change-sign.is-del { background: var(--ri-del-bg); color: var(--ri-del); }
.ri-change-sign.is-mod { background: var(--ri-mod-bg); color: var(--ri-mod); }

.ri-row-body {
  padding: 12px 14px 14px;
  border-top: 1px solid var(--ri-border);
  background: var(--ri-surface);
}

.ri-row-body.is-code-body {
  background: var(--ri-code-bg);
}

.ri-row-body-bar {
  display: flex;
  align-items: center;
  justify-content: flex-end;
  flex-wrap: nowrap;
  gap: 6px;
  margin-bottom: 10px;
}

.ri-mini-btn {
  appearance: none;
  border: 1px solid var(--ri-border) !important;
  background: var(--ri-surface);
  color: var(--ri-text-sub);
  font-size: 11.5px !important;
  font-weight: 500;
  padding: 4px 8px !important;
  border-radius: 7px;
  cursor: pointer;
  display: inline-flex !important;
  align-items: center;
  gap: 4px;
  white-space: nowrap !important;
  flex-shrink: 0;
  line-height: 1.25 !important;
}

.ri-mini-btn:hover {
  border-color: var(--ri-accent);
  color: var(--ri-accent-text);
}

.ri-text-pre {
  margin: 0;
  white-space: pre-wrap;
  word-break: break-word;
  font-size: 13.5px;
  line-height: 1.75;
  color: var(--ri-text);
  font-family: inherit;
}

.ri-code-pre {
  margin: 0;
  white-space: pre-wrap;
  word-break: break-word;
  font-size: 12.5px;
  line-height: 1.6;
  color: var(--ri-text);
  font-family: ui-monospace, SFMono-Regular, Menlo, Consolas, monospace;
}

/* --- Diff Block --- */
.ri-diff-list {
  display: flex;
  flex-direction: column;
  border-radius: 8px;
  overflow: hidden;
  border: 1px solid var(--ri-border);
  font-family: ui-monospace, SFMono-Regular, Menlo, Consolas, monospace;
  font-size: 12px;
  line-height: 1.55;
}

.ri-diff-line {
  display: flex;
  gap: 8px;
  padding: 2px 10px;
  white-space: pre-wrap;
  word-break: break-word;
}

.ri-diff-line.is-add { background: var(--ri-add-bg); color: var(--ri-text); }
.ri-diff-line.is-del { background: var(--ri-del-bg); color: var(--ri-text); }
.ri-diff-line.is-same { color: var(--ri-text-dim); }
.ri-diff-line.is-skip {
  justify-content: center;
  background: var(--ri-surface-2);
  color: var(--ri-text-dim);
  font-size: 11px;
  padding: 4px;
}

.ri-diff-gutter {
  width: 14px;
  flex-shrink: 0;
  user-select: none;
  font-weight: 700;
}
.ri-diff-line.is-add .ri-diff-gutter { color: var(--ri-add); }
.ri-diff-line.is-del .ri-diff-gutter { color: var(--ri-del); }

.ri-word-add {
  background: color-mix(in srgb, var(--ri-add) 32%, transparent);
  border-radius: 3px;
  padding: 0 2px;
}

.ri-word-del {
  background: color-mix(in srgb, var(--ri-del) 30%, transparent);
  border-radius: 3px;
  padding: 0 2px;
  text-decoration: line-through;
}

/* --- Fold Card --- */
.ri-fold {
  background: var(--ri-surface-2);
  border: 1px dashed var(--ri-border-strong);
  border-radius: 12px;
  overflow: hidden;
  flex-shrink: 0;
}

.ri-fold-trigger {
  width: 100%;
  color: var(--ri-text-sub);
  padding: 10px 14px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
  cursor: pointer;
  user-select: none;
  font-size: 12.5px;
  text-align: left;
}

.ri-fold-left {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  min-width: 0;
  flex: 1;
  overflow: hidden;
}

.ri-fold-trigger:hover {
  background: var(--ri-surface-hover);
  color: var(--ri-text);
}

.ri-fold-body {
  display: flex;
  flex-direction: column;
  gap: 10px;
  padding: 10px 12px 12px;
  border-top: 1px dashed var(--ri-border);
}

/* --- Table inside Row --- */
.ri-kv-table {
  width: 100%;
  border-collapse: collapse;
  font-size: 12px;
}

.ri-kv-table tr {
  border-bottom: 1px solid var(--ri-border);
}

.ri-kv-table tr:last-child {
  border-bottom: none;
}

.ri-kv-table th,
.ri-kv-table td {
  padding: 6px 8px;
  text-align: left;
  vertical-align: top;
}

.ri-kv-table th {
  width: 36%;
  color: var(--ri-text-sub);
  font-weight: 600;
}

.ri-kv-table td {
  color: var(--ri-text);
  font-family: ui-monospace, SFMono-Regular, Menlo, Consolas, monospace;
  word-break: break-word;
}

/* --- Payload View --- */
.ri-http-card {
  background: var(--ri-surface);
  border: 1px solid var(--ri-border);
  border-radius: 12px;
  padding: 12px 14px;
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.ri-http-line {
  display: flex;
  align-items: center;
  gap: 8px;
  flex-wrap: wrap;
}

.ri-http-method {
  padding: 2px 8px;
  border-radius: 6px;
  background: var(--ri-accent-soft);
  color: var(--ri-accent-text);
  font-size: 11.5px;
  font-weight: 700;
  font-family: ui-monospace, SFMono-Regular, Menlo, Consolas, monospace;
}

.ri-http-url {
  flex: 1;
  min-width: 180px;
  font-size: 12px;
  color: var(--ri-text);
  font-family: ui-monospace, SFMono-Regular, Menlo, Consolas, monospace;
  word-break: break-all;
}

.ri-json-card {
  background: var(--ri-surface);
  border: 1px solid var(--ri-border);
  border-radius: 12px;
  padding: 12px 14px;
}

.ri-json-node {
  font-family: ui-monospace, SFMono-Regular, Menlo, Consolas, monospace;
  font-size: 12px;
  line-height: 1.6;
}

.ri-json-children {
  padding-left: 16px;
  border-left: 1px solid var(--ri-border);
  margin-left: 6px;
}

.ri-json-toggle {
  appearance: none;
  border: none;
  background: transparent;
  color: var(--ri-text);
  cursor: pointer;
  padding: 2px 4px;
  border-radius: 5px;
  font-family: inherit;
  font-size: inherit;
  text-align: left;
  display: inline-flex;
  align-items: center;
  gap: 5px;
}

.ri-json-toggle:hover {
  background: var(--ri-surface-hover);
}

.ri-json-key { color: var(--ri-accent-text); font-weight: 600; }
.ri-json-str { color: var(--ri-role-assistant); }
.ri-json-num { color: var(--ri-role-tool); }
.ri-json-bool { color: var(--ri-role-system); font-weight: 600; }
.ri-json-dim { color: var(--ri-text-dim); font-size: 11.5px; }

.ri-mark {
  background: var(--ri-mark-bg);
  color: inherit;
  border-radius: 3px;
  padding: 0 2px;
}

/* --- Empty / Loading State --- */
.ri-empty {
  flex: 1;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 10px;
  padding: 48px 20px;
  text-align: center;
  color: var(--ri-text-dim);
  font-size: 13.5px;
}

.ri-empty i {
  font-size: 28px;
  opacity: 0.6;
}

/* --- Fullscreen Text Modal --- */
.ri-submodal {
  position: absolute;
  inset: 0;
  z-index: 20;
  background: var(--ri-backdrop);
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 20px;
}

.ri-submodal-card {
  width: min(920px, 100%);
  height: min(760px, 100%);
  background: var(--ri-bg);
  border: 1px solid var(--ri-border-strong);
  border-radius: 16px;
  box-shadow: var(--ri-shadow);
  display: flex;
  flex-direction: column;
  overflow: hidden;
}

.ri-submodal-head {
  padding: 12px 16px;
  background: var(--ri-surface);
  border-bottom: 1px solid var(--ri-border);
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
  font-weight: 600;
  font-size: 14px;
}

.ri-submodal-body {
  flex: 1;
  min-height: 0;
  overflow: auto;
  padding: 14px 16px;
  background: var(--ri-code-bg);
}

/* --- Full-Text Reader View (通读) --- */
.ri-reader-stream {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.ri-reader-block {
  background: var(--ri-surface);
  border: 1px solid var(--ri-border);
  border-left: 3.5px solid var(--ri-role-system);
  border-radius: 12px;
  overflow: hidden;
}

.ri-reader-block[data-tone="system"] { border-left-color: var(--ri-role-system); }
.ri-reader-block[data-tone="user"] { border-left-color: var(--ri-role-user); }
.ri-reader-block[data-tone="assistant"] { border-left-color: var(--ri-role-assistant); }
.ri-reader-block[data-tone="tool"] { border-left-color: var(--ri-role-tool); }

.ri-reader-block-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  padding: 9px 14px;
  background: var(--ri-surface-2);
  border-bottom: 1px solid var(--ri-border);
  font-size: 12px;
  cursor: pointer;
  user-select: none;
  transition: background 120ms ease;
}

.ri-reader-block-head:hover {
  background: var(--ri-surface-hover);
}

.ri-reader-block.is-collapsed .ri-reader-block-head {
  border-bottom: none;
}

.ri-reader-chev {
  font-size: 10.5px;
  color: var(--ri-text-dim);
  width: 12px;
  text-align: center;
}

.ri-reader-collapsed-preview {
  padding: 8px 14px 10px;
  font-size: 12.5px;
  line-height: 1.5;
  color: var(--ri-text-dim);
  border-top: 1px dashed var(--ri-border);
  cursor: pointer;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.ri-reader-collapsed-preview:hover {
  color: var(--ri-text-sub);
}

/* --- Source Locator Modal --- */
.ri-locator-card {
  width: min(500px, 100%);
  background: var(--ri-bg);
  border: 1px solid var(--ri-border-strong);
  border-radius: 16px;
  box-shadow: var(--ri-shadow);
  overflow: hidden;
}

.ri-locator-body {
  padding: 16px;
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.ri-locator-rows {
  display: flex;
  flex-direction: column;
  gap: 8px;
  background: var(--ri-surface);
  border: 1px solid var(--ri-border);
  border-radius: 12px;
  padding: 12px 14px;
  font-size: 12.5px;
}

.ri-locator-item {
  display: flex;
  align-items: baseline;
  justify-content: space-between;
  gap: 12px;
}

.ri-locator-k {
  color: var(--ri-text-dim);
  flex-shrink: 0;
}

.ri-locator-v {
  color: var(--ri-text);
  font-weight: 600;
  text-align: right;
  word-break: break-all;
}

.ri-locator-actions {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  justify-content: flex-end;
}

.ri-reader-idx {
  font-size: 11px;
  font-weight: 700;
  color: var(--ri-text-dim);
  font-variant-numeric: tabular-nums;
}

.ri-reader-block-body {
  display: flex;
  flex-direction: column;
}

.ri-reader-seg {
  padding: 12px 14px;
  border-bottom: 1px dashed var(--ri-border);
}

.ri-reader-seg:last-child {
  border-bottom: none;
}

.ri-reader-seg-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  margin-bottom: 8px;
}

.ri-reader-seg-meta {
  display: flex;
  align-items: center;
  gap: 6px;
  flex-wrap: wrap;
  min-width: 0;
}

.ri-reader-seg-name {
  font-size: 12px;
  font-weight: 700;
  color: var(--ri-accent-text);
  background: var(--ri-accent-soft);
  padding: 2px 8px;
  border-radius: 6px;
}

.ri-reader-seg-right {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  flex-shrink: 0;
}

.ri-reader-prose {
  white-space: pre-wrap;
  word-break: break-word;
  font-size: 13.5px;
  line-height: 1.78;
  color: var(--ri-text);
}

.ri-reader-code {
  margin: 0;
  padding: 10px 12px;
  border-radius: 8px;
  background: var(--ri-code-bg);
  border: 1px solid var(--ri-border);
  white-space: pre-wrap;
  word-break: break-word;
  font-size: 12px;
  line-height: 1.6;
  color: var(--ri-text);
  font-family: ui-monospace, SFMono-Regular, Menlo, Consolas, monospace;
}

/* --- Mobile Responsive --- */
@media (max-width: 720px) {
  #st-ri-overlay {
    padding: 0;
  }
  .ri-shell {
    width: 100%;
    height: 100dvh;
    border-radius: 0;
    border: none;
  }
  .ri-header {
    padding: calc(10px + env(safe-area-inset-top, 0px)) 12px 10px;
    gap: 8px;
  }
  .ri-controls {
    flex-direction: column;
    align-items: stretch;
    gap: 6px;
  }
  .ri-seg-group.is-request,
  .ri-seg-group.is-modes {
    width: 100%;
    max-width: none;
  }
  .ri-seg-group.is-modes .ri-seg-btn {
    flex: 1;
  }
  .ri-select {
    max-width: none;
    flex: 1;
  }
  .ri-body {
    padding: 12px 12px calc(24px + env(safe-area-inset-bottom, 0px));
    gap: 12px;
  }
  .ri-row-body {
    padding: 11px 12px 13px;
  }
  .ri-param-grid {
    grid-template-columns: repeat(2, 1fr);
  }
  .ri-theme-grid {
    grid-template-columns: repeat(2, 1fr);
  }
}
`;

// === src/ui/render-reader.js ===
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

function allReaderBlockIds(outline) {
  const ids = new Set();
  for (const m of requestMessages(outline)) ids.add(m.id);
  for (const m of (outline.response?.messages || [])) ids.add(m.id);
  return ids;
}

function renderReaderView(outline, state) {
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

// === src/ui/render-outline.js ===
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

function renderOutlineView(outline, state) {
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

function collectRowLookup(outline) {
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

// === src/ui/render-payload.js ===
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

function renderPayloadView({ http, endpoint, parameters, rawState, openNodes, headersOpen, needle }) {
  const parts = [];

  // 1. 请求通道与地址卡片（人话化展示）
  const methodLabel = http?.transport === 'websocket' ? 'WebSocket' : (http?.method || 'POST');
  const url = http?.url || endpoint || '（未记录请求地址）';
  const headers = http?.headers || [];

  parts.push(`
    <div class="ri-section-title">
      <span class="ri-section-title-left"><i class="fa-solid fa-network-wired"></i> 请求通道</span>
      <span class="ri-row-note" style="white-space:nowrap;">密钥已自动脱敏</span>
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
        <i class="fa-solid fa-arrow-up-from-bracket"></i> 请求体 (JSON)
        ${reqSearch ? `<span class="ri-badge is-accent">命中 ${formatCount(reqSearch.count)}</span>` : ''}
      </span>
      <span class="ri-section-actions">
        <button type="button" class="ri-mini-btn" data-ri-raw-view="request"><i class="fa-solid fa-expand"></i> 全文</button>
        <button type="button" class="ri-mini-btn" data-ri-raw-copy="request"><i class="fa-regular fa-copy"></i> 复制</button>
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
    const sseHint = isSse && Array.isArray(resObj) ? ` · ${formatCount(resObj.length)} 分片` : '';

    parts.push(`
      <div class="ri-section-title" style="margin-top:4px;">
        <span class="ri-section-title-left">
          <i class="fa-solid fa-arrow-down-to-bracket"></i> 响应体${sseHint}
          ${resSearch ? `<span class="ri-badge is-accent">命中 ${formatCount(resSearch.count)}</span>` : ''}
        </span>
        <span class="ri-section-actions">
          <button type="button" class="ri-mini-btn" data-ri-raw-view="response"><i class="fa-solid fa-expand"></i> 全文</button>
          <button type="button" class="ri-mini-btn" data-ri-raw-copy="response"><i class="fa-regular fa-copy"></i> 复制</button>
        </span>
      </div>
      <div class="ri-json-card">
        ${renderJsonNode(resObj, 'response', '', { openNodes, keepSet: resSearch?.keep || null, needle, prefix: 'res' })}
      </div>
    `);
  }

  return parts.join('');
}

// === src/ui/panel.js ===
// 跨开关会话记忆上一次预览，便于修改预设/世界书后直接做结构对比
const previewMemory = { latest: null, earlier: null };

let overlayEl = null;
let panelAbort = null;
let unsubscribeIndex = null;
let nativeOpenCallback = null;

const state = {
  open: false,
  theme: 'smart',
  hideScrollbar: true,
  mode: 'read', // 'read' | 'structure' | 'compare' | 'payload'
  subbar: null, // null | 'search' | 'theme' | 'more'
  selection: { kind: 'preview' }, // { kind: 'preview' } | { kind: 'log', id: number | null }
  entries: [],
  keep: 20,
  query: '',
  pickedBaseKey: null,
  headersOpen: false,
  subjectState: null, // { status: 'loading' | 'ready' | 'error', value?, error? }
  rawState: null,
  baseState: null,
  expanded: new Set(),
  readerCollapsed: new Set(),
  fullSet: new Set(),
  openJsonNodes: new Set(['req:$root', 'res:$root']),
  rowLookup: new Map(),
  loadSeq: 0,
  submodal: null, // { title, text, mono }
  locatorModal: null, // source locator info object
};

function setNativeOpenCallback(fn) {
  nativeOpenCallback = fn;
}

function getOpenState() {
  return {
    open: state.open,
    select: state.selection.kind === 'preview' ? 'preview' : 'latest',
    mode: state.mode,
  };
}

function ensureStyleInjected() {
  let el = doc.getElementById(STYLE_ID);
  if (!el) {
    el = doc.createElement('style');
    el.id = STYLE_ID;
    doc.head.appendChild(el);
  }
  if (el.textContent !== STYLES_CSS) {
    el.textContent = STYLES_CSS;
  }
}

async function assemblePreview(dev) {
  const preview = await dev.requestInspector.preview();
  const { latest } = previewMemory;
  if (latest && latest.requestRaw !== preview.requestRaw) {
    previewMemory.earlier = latest.kept;
  }
  const timestampMs = Date.now();
  previewMemory.latest = {
    requestRaw: preview.requestRaw,
    kept: {
      view: preview.view,
      promptSources: preview.promptSources,
      toolSources: preview.toolSources,
      promptNames: preview.promptNames,
      chatHistory: preview.chatHistory,
      timestampMs,
    },
  };
  return { preview, timestampMs, earlier: previewMemory.earlier };
}

function getCurrentSubject() {
  if (state.subjectState?.status !== 'ready') return null;
  return state.subjectState.value;
}

function resolveBaseOption() {
  const opts = baseOptions(state.selection, state.entries, previewMemory.earlier);
  if (opts.length === 0) return { options: opts, active: null };
  if (state.pickedBaseKey) {
    const found = opts.find((o) => o.key === state.pickedBaseKey);
    if (found) return { options: opts, active: found };
  }
  const subj = getCurrentSubject();
  const madeAt = state.selection.kind === 'preview'
    ? (subj?.timestampMs || Date.now())
    : (state.entries.find((e) => e.id === state.selection.id)?.timestampMs || Date.now());
  return { options: opts, active: nearestBase(opts, madeAt) };
}

async function loadCurrentSubject() {
  const dev = getDevApi();
  if (!dev) {
    state.subjectState = { status: 'error', error: '当前环境未检测到 TauriTavern 的 Dev API（请确认在最新版 TT 酒馆中运行）。' };
    renderPanel();
    return;
  }

  const seq = ++state.loadSeq;
  state.subjectState = { status: 'loading' };
  state.rawState = state.mode === 'payload' ? { status: 'loading' } : null;
  state.baseState = null;
  renderPanel();

  try {
    if (state.selection.kind === 'preview') {
      const assembled = await assemblePreview(dev);
      if (seq !== state.loadSeq) return;
      const outline = buildOutline(assembled.preview.view, assembled.preview);
      state.expanded = defaultOpenRows(outline);
      state.readerCollapsed = new Set();
      state.fullSet = new Set();
      state.subjectState = {
        status: 'ready',
        value: { kind: 'preview', preview: assembled.preview, timestampMs: assembled.timestampMs },
      };
      state.rawState = {
        status: 'ready',
        value: { requestRaw: assembled.preview.requestRaw, responseRaw: null, responseRawKind: null },
      };
    } else if (state.selection.id === null) {
      state.subjectState = null;
      state.rawState = null;
    } else {
      const log = await dev.requestInspector.getLogView(state.selection.id);
      if (seq !== state.loadSeq) return;
      const outline = buildOutline(log.view, null);
      state.expanded = defaultOpenRows(outline);
      state.readerCollapsed = new Set();
      state.fullSet = new Set();
      state.subjectState = { status: 'ready', value: { kind: 'log', log } };
    }
  } catch (err) {
    if (seq !== state.loadSeq) return;
    state.subjectState = { status: 'error', error: formatError(err) };
  }

  renderPanel();
  if (state.mode === 'payload' && state.selection.kind === 'log' && state.selection.id !== null) {
    void loadRawForCurrentLog(seq);
  }
  if (state.mode === 'compare') {
    void loadBaseForCompare(seq);
  }
}

async function loadRawForCurrentLog(seq = state.loadSeq) {
  const dev = getDevApi();
  if (!dev || state.selection.kind !== 'log' || state.selection.id === null) return;
  if (state.rawState?.status === 'ready' && state.rawState.logId === state.selection.id) return;

  const logId = state.selection.id;
  state.rawState = { status: 'loading', logId };
  renderBodyOnly();

  try {
    const raw = await dev.llmApiLogs.getRaw(logId);
    if (seq !== state.loadSeq) return;
    state.rawState = {
      status: 'ready',
      logId,
      value: {
        requestRaw: raw.requestRaw,
        responseRaw: raw.responseRawKind === null ? null : raw.responseRaw,
        responseRawKind: raw.responseRawKind,
      },
    };
  } catch (err) {
    if (seq !== state.loadSeq) return;
    state.rawState = { status: 'error', logId, error: formatError(err) };
  }
  renderBodyOnly();
}

async function loadBaseForCompare(seq = state.loadSeq) {
  const dev = getDevApi();
  const { active } = resolveBaseOption();
  if (!active) {
    state.baseState = null;
    renderBodyOnly();
    return;
  }
  if (active.ref.kind === 'earlier') {
    if (previewMemory.earlier) {
      state.baseState = {
        status: 'ready',
        key: 'earlier',
        value: { view: previewMemory.earlier.view, assembly: previewMemory.earlier },
      };
    } else {
      state.baseState = null;
    }
    renderBodyOnly();
    return;
  }
  if (!dev) return;
  if (state.baseState?.status === 'ready' && state.baseState.key === active.key) return;

  state.baseState = { status: 'loading', key: active.key };
  renderBodyOnly();

  try {
    const log = await dev.requestInspector.getLogView(active.ref.id);
    if (seq !== state.loadSeq) return;
    state.baseState = {
      status: 'ready',
      key: active.key,
      value: { view: log.view, assembly: null },
    };
  } catch (err) {
    if (seq !== state.loadSeq) return;
    state.baseState = { status: 'error', key: active.key, error: formatError(err) };
  }
  renderBodyOnly();
}

function renderHeroDashboard(subj, outline) {
  const badges = [];
  if (subj.kind === 'preview') {
    const p = subj.preview;
    badges.push(`<span class="ri-badge is-accent"><i class="fa-solid fa-eye"></i> 下一次发送预览</span>`);
    if (p.source) badges.push(`<span class="ri-badge">${escapeHtml(p.source)}</span>`);
    if (p.model) badges.push(`<span class="ri-badge"><i class="fa-solid fa-microchip"></i> ${escapeHtml(p.model)}</span>`);
    if (outline.tokens !== null) badges.push(`<span class="ri-badge is-ok">预估 ${formatCount(outline.tokens)} tokens</span>`);
    badges.push(`<span class="ri-badge">${outline.messageCount} 条消息</span>`);
  } else {
    const log = subj.log;
    const usage = log.view.response?.usage;
    const ok = log.ok !== false;
    badges.push(`<span class="ri-badge ${ok ? 'is-ok' : 'is-err'}"><i class="fa-solid ${ok ? 'fa-circle-check' : 'fa-circle-xmark'}"></i> 记录 #${log.id}</span>`);
    if (log.source) badges.push(`<span class="ri-badge">${escapeHtml(log.source)}</span>`);
    if (log.model) badges.push(`<span class="ri-badge"><i class="fa-solid fa-microchip"></i> ${escapeHtml(log.model)}</span>`);
    if (log.stream) badges.push(`<span class="ri-badge">流式</span>`);
    if (usage?.input !== undefined) {
      const cacheStr = usage.cacheRead ? `（含缓存 ${formatCount(usage.cacheRead)}）` : '';
      badges.push(`<span class="ri-badge is-accent">输入 ${formatCount(usage.input)}${cacheStr}</span>`);
    }
    if (usage?.output !== undefined) {
      const thinkStr = usage.reasoning ? `（含思考 ${formatCount(usage.reasoning)}）` : '';
      badges.push(`<span class="ri-badge">输出 ${formatCount(usage.output)}${thinkStr}</span>`);
    }
    const finish = formatFinishReason(log.view.response?.finishReason);
    if (finish) badges.push(`<span class="ri-badge">${escapeHtml(finish)}</span>`);
  }

  let breakdownHtml = '';
  if (outline.breakdown && outline.breakdown.total > 0) {
    const { total, buckets } = outline.breakdown;
    const order = ['preset', 'world', 'chat', 'other'];
    const segs = [];
    const legends = [];
    for (const key of order) {
      const val = buckets[key] || 0;
      if (val <= 0) continue;
      const pct = Math.max(1.5, (val / total) * 100);
      const meta = CATEGORY_META[key];
      segs.push(`<div class="ri-bar-seg" style="width:${pct.toFixed(2)}%;background:${meta.color};" title="${meta.label}: ${formatCount(val)} tokens (${((val / total) * 100).toFixed(1)}%)"></div>`);
      legends.push(`
        <span class="ri-legend-item">
          <span class="ri-legend-dot" style="background:${meta.color};"></span>
          <span>${meta.label}</span>
          <strong>${formatCount(val)}</strong>
          <span style="opacity:.65;">(${((val / total) * 100).toFixed(0)}%)</span>
        </span>
      `);
    }
    breakdownHtml = `
      <div class="ri-breakdown">
        <div class="ri-bar-track">${segs.join('')}</div>
        <div class="ri-bar-legend">${legends.join('')}</div>
      </div>
    `;
  }

  let expandBtn = '';
  if (state.mode === 'read') {
    const allIds = allReaderBlockIds(outline);
    const allCollapsed = allIds.size > 0 && [...allIds].every((id) => state.readerCollapsed.has(id));
    expandBtn = `<button type="button" class="ri-icon-btn" data-ri-reader-expand-all="1" title="${allCollapsed ? '全部展开' : '全部折叠'}" aria-label="${allCollapsed ? '全部展开' : '全部折叠'}"><i class="fa-solid fa-${allCollapsed ? 'expand' : 'compress'}"></i></button>`;
  } else if (state.mode === 'structure' || state.mode === 'compare') {
    const targetIds = state.mode === 'compare' ? changedRowIds(outline) : openableRowIds(outline);
    const allOpen = targetIds.size > 0 && [...targetIds].every((id) => state.expanded.has(id));
    expandBtn = `<button type="button" class="ri-icon-btn" data-ri-expand-all="1" title="${allOpen ? '全部收起' : '全部展开'}" aria-label="${allOpen ? '全部收起' : '全部展开'}"><i class="fa-solid fa-${allOpen ? 'compress' : 'expand'}"></i></button>`;
  }

  return `
    <div class="ri-hero">
      <div class="ri-hero-top">
        <div class="ri-hero-badges">${badges.join('')}</div>
        <div class="ri-hero-tools">${expandBtn}</div>
      </div>
      ${breakdownHtml}
    </div>
  `;
}

function renderNotices(subj, outline) {
  const out = [];
  if (subj.kind === 'preview') {
    const p = subj.preview;
    if (p.assemblyError) {
      out.push(`<div class="ri-notice is-error"><i class="fa-solid fa-triangle-exclamation"></i> 提示词组装出错：${escapeHtml(p.assemblyError)}</div>`);
    }
    if (p.mcpDiagnostics?.length > 0) {
      out.push(`
        <details class="ri-notice">
          <summary>${p.mcpDiagnostics.length} 个 MCP 工具本次无法使用</summary>
          <ul>${p.mcpDiagnostics.map((d) => `<li>${escapeHtml(d.message)}</li>`).join('')}</ul>
        </details>
      `);
    }
    if (outline.unlocated.length > 0) {
      out.push(`
        <details class="ri-notice">
          <summary>${outline.unlocated.length} 个来源片段未在最终请求正文中精确匹配到位置</summary>
          <ul>${outline.unlocated.map((u) => `<li>${escapeHtml(u.name)} · ${formatCount(u.tokens)} tokens</li>`).join('')}</ul>
        </details>
      `);
    }
  } else {
    const err = subj.log.view.response?.error || (subj.log.ok === false ? '该次请求执行失败' : null);
    if (err) {
      out.push(`<div class="ri-notice is-error"><i class="fa-solid fa-circle-exclamation"></i> ${escapeHtml(err)}</div>`);
    }
  }
  return out.join('');
}

function buildBodyHtml() {
  if (!state.subjectState) {
    return `<div class="ri-empty"><i class="fa-regular fa-paper-plane"></i><span>尚未记录任何已发送请求，可点击上方「预览下一次」提前查看发送结构</span></div>`;
  }
  if (state.subjectState.status === 'loading') {
    const hint = state.selection.kind === 'preview' ? '正在组装下一次请求预览…' : '正在读取请求记录…';
    return `<div class="ri-empty"><i class="fa-solid fa-spinner fa-spin"></i><span>${hint}</span></div>`;
  }
  if (state.subjectState.status === 'error') {
    return `<div class="ri-empty"><i class="fa-solid fa-triangle-exclamation" style="color:var(--ri-del);"></i><span style="color:var(--ri-del);">${escapeHtml(state.subjectState.error)}</span></div>`;
  }

  const subj = state.subjectState.value;
  const preview = subj.kind === 'preview' ? subj.preview : null;
  const record = preview || subj.log;
  const outline = buildOutline(record.view, preview);
  const needle = state.query.trim();

  const parts = [];
  parts.push(renderHeroDashboard(subj, outline));
  const notices = renderNotices(subj, outline);
  if (notices) parts.push(notices);

  if (state.mode === 'read') {
    const filtered = needle ? filterOutline(outline, needle) : { outline, count: 0 };
    state.rowLookup = collectRowLookup(filtered.outline);
    if (needle) {
      parts.push(`<div class="ri-row-note">搜索「${escapeHtml(needle)}」命中 ${formatCount(filtered.count)} 项</div>`);
    }
    parts.push(renderReaderView(filtered.outline, { needle, collapsedSet: state.readerCollapsed }));
    return parts.join('');
  }

  if (state.mode === 'payload') {
    state.rowLookup = new Map();
    const params = [
      ...(record.view.request?.parameters || []),
      ...(record.view.request?.toolChoice === undefined ? [] : [{ key: 'tool_choice', value: record.view.request.toolChoice }]),
    ];
    parts.push(renderPayloadView({
      http: record.view.request?.http || null,
      endpoint: record.endpoint || '',
      parameters: params,
      rawState: state.rawState,
      openNodes: state.openJsonNodes,
      headersOpen: state.headersOpen,
      needle,
    }));
    return parts.join('');
  }

  if (state.mode === 'compare') {
    const { options, active } = resolveBaseOption();
    let statsHtml = '';
    let contentHtml = '';

    if (!active) {
      contentHtml = `<div class="ri-empty"><i class="fa-solid fa-code-compare"></i><span>暂无其他请求可供结构对比（发送一条消息或修改预设后再次预览即可对比）</span></div>`;
    } else if (!state.baseState || state.baseState.status === 'loading') {
      contentHtml = `<div class="ri-empty"><i class="fa-solid fa-spinner fa-spin"></i><span>正在加载对比基准…</span></div>`;
    } else if (state.baseState.status === 'error') {
      contentHtml = `<div class="ri-notice is-error">${escapeHtml(state.baseState.error)}</div>`;
    } else {
      const comparison = compareRequests(state.baseState.value, { view: record.view, assembly: preview });
      const filtered = needle ? filterOutline(comparison.outline, needle) : { outline: comparison.outline, count: 0 };
      state.rowLookup = collectRowLookup(filtered.outline);

      if (comparison.added + comparison.removed + comparison.changed === 0) {
        statsHtml = `<span class="ri-stat-chip is-same">与基准完全一致</span>`;
      } else {
        const chips = [];
        if (comparison.added > 0) chips.push(`<span class="ri-stat-chip is-add">+${comparison.added} 新增</span>`);
        if (comparison.removed > 0) chips.push(`<span class="ri-stat-chip is-del">−${comparison.removed} 移除</span>`);
        if (comparison.changed > 0) chips.push(`<span class="ri-stat-chip is-mod">~${comparison.changed} 修改</span>`);
        if (comparison.same > 0) chips.push(`<span class="ri-stat-chip is-same">${comparison.same} 未变</span>`);
        if (comparison.tokens) {
          const sign = comparison.tokens > 0 ? '+' : '−';
          chips.push(`<span class="ri-stat-chip ${comparison.tokens > 0 ? 'is-add' : 'is-del'}">${sign}${formatCount(Math.abs(comparison.tokens))} tok</span>`);
        }
        statsHtml = chips.join('');
      }

      if (needle) {
        parts.push(`<div class="ri-row-note">搜索「${escapeHtml(needle)}」命中 ${formatCount(filtered.count)} 项</div>`);
      }
      contentHtml = renderOutlineView(filtered.outline, {
        needle,
        expanded: state.expanded,
        fullSet: state.fullSet,
      });
    }

    parts.push(`
      <div class="ri-compare-bar">
        <div class="ri-compare-pick">
          <i class="fa-solid fa-code-compare" style="color:var(--ri-accent-text);"></i>
          <span>对比基准</span>
          <select class="ri-select is-active" data-ri-base-select="1" ${options.length === 0 ? 'disabled' : ''}>
            ${options.length === 0
              ? '<option value="">无可用基准</option>'
              : options.map((opt) => `<option value="${escapeHtml(opt.key)}" ${active?.key === opt.key ? 'selected' : ''}>${escapeHtml(opt.label)}</option>`).join('')}
          </select>
        </div>
        <div class="ri-compare-stats">${statsHtml}</div>
      </div>
    `);
    parts.push(contentHtml);
    return parts.join('');
  }

  // Structure mode
  const filtered = needle ? filterOutline(outline, needle) : { outline, count: 0 };
  state.rowLookup = collectRowLookup(filtered.outline);
  if (needle) {
    parts.push(`<div class="ri-row-note">搜索「${escapeHtml(needle)}」命中 ${formatCount(filtered.count)} 项</div>`);
  }
  parts.push(renderOutlineView(filtered.outline, {
    needle,
    expanded: state.expanded,
    fullSet: state.fullSet,
  }));
  return parts.join('');
}

function buildSubbarHtml() {
  if (!state.subbar) return '';
  if (state.subbar === 'search') {
    return `
      <div class="ri-search-wrap">
        <i class="fa-solid fa-magnifying-glass"></i>
        <input type="search" class="ri-search-input" data-ri-search="1" placeholder="搜索提示词、世界书、参数或报文内容…" value="${escapeHtml(state.query)}" />
        ${state.query ? '<button type="button" class="ri-mini-btn" data-ri-clear-search="1">清空</button>' : ''}
      </div>
    `;
  }
  if (state.subbar === 'theme') {
    return `
      <div class="ri-theme-grid">
        ${THEMES.map((t) => `
          <button type="button" class="ri-theme-card${state.theme === t.id ? ' is-active' : ''}" data-ri-set-theme="${t.id}">
            <span class="ri-theme-dot" style="background:${t.dot};"></span>
            <div>
              <div class="ri-theme-name">${escapeHtml(t.name)}</div>
              <div class="ri-theme-desc">${escapeHtml(t.desc)}</div>
            </div>
          </button>
        `).join('')}
      </div>
    `;
  }
  if (state.subbar === 'more') {
    const subj = getCurrentSubject();
    const hasHttp = subj && (subj.kind === 'preview' ? subj.preview : subj.log).view.request?.http?.transport === 'http';
    const hasResp = subj && subj.kind === 'log' && subj.log.responseRawKind !== null;
    const inlineWarn = subj && hasInlineMedia((subj.kind === 'preview' ? subj.preview : subj.log).view.request);
    return `
      <div class="ri-more-grid">
        <div class="ri-more-group">
          <button type="button" class="ri-pill-btn" data-ri-copy-action="req-text" ${subj ? '' : 'disabled'}><i class="fa-regular fa-file-lines"></i> 复制请求全文</button>
          <button type="button" class="ri-pill-btn" data-ri-copy-action="req-json" ${subj ? '' : 'disabled'}><i class="fa-solid fa-code"></i> 复制请求 JSON</button>
          ${hasHttp ? '<button type="button" class="ri-pill-btn" data-ri-copy-action="curl"><i class="fa-solid fa-terminal"></i> 复制 cURL</button>' : ''}
          ${hasResp ? '<button type="button" class="ri-pill-btn" data-ri-copy-action="res-text"><i class="fa-solid fa-reply"></i> 复制回复全文</button>' : ''}
        </div>
        <div class="ri-more-group">
          <label class="ri-keep-box">
            <span>保留最近</span>
            <input type="number" inputmode="numeric" min="1" max="500" class="ri-keep-input" data-ri-keep-input="1" value="${state.keep}" />
            <span>条</span>
            <button type="button" class="ri-mini-btn" data-ri-keep-apply="1">应用</button>
          </label>
          <button type="button" class="ri-pill-btn" data-ri-toggle-scrollbar="1">
            <i class="fa-solid fa-arrows-up-down"></i> ${state.hideScrollbar ? '显示滚动条' : '隐藏滚动条'}
          </button>
          <button type="button" class="ri-pill-btn" data-ri-open-native="1">
            <i class="fa-solid fa-arrow-up-right-from-square"></i> 临时打开原版
          </button>
          <span class="ri-row-note">构建 ${escapeHtml(typeof BUILD_HASH === 'string' ? BUILD_HASH : 'dev')}</span>
        </div>
      </div>
      ${inlineWarn ? '<div class="ri-row-note" style="margin-top:8px;">提示：当前请求含内联媒体，日志中以占位符存储，复制出的报文也会保留占位符。</div>' : ''}
    `;
  }
  return '';
}

function buildSubmodalHtml() {
  if (state.locatorModal) {
    const info = state.locatorModal;
    return `
      <div class="ri-submodal" data-ri-locator-backdrop="1">
        <div class="ri-locator-card">
          <div class="ri-submodal-head">
            <span><i class="fa-solid fa-location-crosshairs" style="color:var(--ri-accent-text);margin-right:6px;"></i>提示词来源定位</span>
            <button type="button" class="ri-icon-btn is-close" data-ri-locator-close="1" title="关闭"><i class="fa-solid fa-xmark"></i></button>
          </div>
          <div class="ri-locator-body">
            <div class="ri-locator-rows">
              <div class="ri-locator-item"><span class="ri-locator-k">来源类型</span><span class="ri-locator-v">${escapeHtml(info.typeLabel)}</span></div>
              <div class="ri-locator-item"><span class="ri-locator-k">条目名称</span><span class="ri-locator-v">${escapeHtml(info.name)}</span></div>
              ${info.detail ? `<div class="ri-locator-item"><span class="ri-locator-k">附加信息</span><span class="ri-locator-v">${escapeHtml(info.detail)}</span></div>` : ''}
              ${info.identifier ? `<div class="ri-locator-item"><span class="ri-locator-k">原始标识</span><span class="ri-locator-v" style="font-family:monospace;">${escapeHtml(info.identifier)}</span></div>` : ''}
              ${info.depth !== undefined ? `<div class="ri-locator-item"><span class="ri-locator-k">注入深度</span><span class="ri-locator-v">深度 ${info.depth}</span></div>` : ''}
              ${info.path ? `<div class="ri-locator-item"><span class="ri-locator-k">报文路径</span><span class="ri-locator-v" style="font-family:monospace;">${escapeHtml(info.path)}</span></div>` : ''}
            </div>
            ${info.hint ? `<div class="ri-row-note" style="line-height:1.6;">${escapeHtml(info.hint)}</div>` : ''}
            <div class="ri-locator-actions">
              ${info.type === 'unknown' ? `<button type="button" class="ri-pill-btn" data-ri-jump="preview"><i class="fa-solid fa-eye"></i> 切到预览查出处</button>` : ''}
              ${info.type === 'unknown' && info.searchSnippet ? `<button type="button" class="ri-pill-btn" data-ri-jump="copy-snippet"><i class="fa-regular fa-copy"></i> 复制特征词</button>` : ''}
              ${info.canJumpChat ? `<button type="button" class="ri-pill-btn" data-ri-jump="chat"><i class="fa-solid fa-comments"></i> 跳到聊天楼层</button>` : ''}
              ${info.canJumpWorld ? `<button type="button" class="ri-pill-btn" data-ri-jump="world"><i class="fa-solid fa-book"></i> 打开世界书条目</button>` : ''}
              ${info.canJumpPrompt ? `<button type="button" class="ri-pill-btn" data-ri-jump="prompt"><i class="fa-solid fa-sliders"></i> 定位到预设条目</button>` : ''}
              ${info.path ? `<button type="button" class="ri-pill-btn" data-ri-jump="payload"><i class="fa-solid fa-code"></i> 在报文中查看</button>` : ''}
            </div>
          </div>
        </div>
      </div>
    `;
  }
  if (!state.submodal) return '';
  return `
    <div class="ri-submodal" data-ri-submodal-backdrop="1">
      <div class="ri-submodal-card">
        <div class="ri-submodal-head">
          <span>${escapeHtml(state.submodal.title)}</span>
          <span style="display:inline-flex;gap:8px;">
            <button type="button" class="ri-mini-btn" data-ri-submodal-copy="1"><i class="fa-regular fa-copy"></i> 复制全部</button>
            <button type="button" class="ri-icon-btn is-close" data-ri-submodal-close="1" title="关闭"><i class="fa-solid fa-xmark"></i></button>
          </span>
        </div>
        <div class="ri-submodal-body">
          <pre class="${state.submodal.mono ? 'ri-code-pre' : 'ri-text-pre'}">${escapeHtml(state.submodal.text)}</pre>
        </div>
      </div>
    </div>
  `;
}

function renderBodyOnly() {
  if (!overlayEl) return;
  const bodyEl = overlayEl.querySelector('.ri-body');
  if (!bodyEl) return;
  const prevScroll = bodyEl.scrollTop;
  bodyEl.innerHTML = buildBodyHtml();
  bodyEl.scrollTop = prevScroll;
}

function renderPanel() {
  if (!overlayEl) return;
  overlayEl.setAttribute('data-ri-theme', state.theme);
  overlayEl.setAttribute('data-ri-scrollbar', state.hideScrollbar ? 'hidden' : 'visible');

  const bodyEl = overlayEl.querySelector('.ri-body');
  const prevScroll = bodyEl ? bodyEl.scrollTop : 0;

  const isPreview = state.selection.kind === 'preview';
  const selectedId = state.selection.kind === 'log' ? state.selection.id : '';
  const reversedEntries = [...state.entries].reverse();

  overlayEl.innerHTML = `
    <div class="ri-shell" role="dialog" aria-modal="true" aria-label="请求查看器">
      <header class="ri-header">
        <div class="ri-header-row">
          <div class="ri-brand">
            <span class="ri-brand-icon"><i class="fa-solid fa-magnifying-glass-chart"></i></span>
            <span class="ri-brand-title">请求查看器</span>
          </div>
          <div class="ri-actions">
            <button type="button" class="ri-icon-btn${state.subbar === 'search' ? ' is-active' : ''}" data-ri-subbar="search" title="搜索">
              <i class="fa-solid fa-magnifying-glass"></i>
            </button>
            <button type="button" class="ri-icon-btn${state.subbar === 'theme' ? ' is-active' : ''}" data-ri-subbar="theme" title="主题外观">
              <i class="fa-solid fa-palette"></i>
            </button>
            <button type="button" class="ri-icon-btn" data-ri-refresh="1" title="刷新并检查更新">
              <i class="fa-solid fa-rotate"></i>
            </button>
            <button type="button" class="ri-icon-btn${state.subbar === 'more' ? ' is-active' : ''}" data-ri-subbar="more" title="更多操作">
              <i class="fa-solid fa-ellipsis"></i>
            </button>
            <button type="button" class="ri-icon-btn is-close" data-ri-close="1" title="关闭 (Esc)">
              <i class="fa-solid fa-xmark"></i>
            </button>
          </div>
        </div>
        <div class="ri-controls">
          <div class="ri-seg-group is-request" role="group" aria-label="选择请求">
            <button type="button" class="ri-seg-btn${isPreview ? ' is-active' : ''}" data-ri-select-preview="1">
              <i class="fa-solid fa-eye"></i> 预览
            </button>
            <select class="ri-select${!isPreview ? ' is-active' : ''}" data-ri-select-log="1" ${state.entries.length === 0 ? 'disabled' : ''}>
              <option value="" ${isPreview ? 'selected' : ''} disabled hidden>
                ${state.entries.length === 0 ? '暂无历史记录' : `历史记录 (${state.entries.length})`}
              </option>
              ${reversedEntries.map((e) => `<option value="${e.id}" ${!isPreview && selectedId === e.id ? 'selected' : ''}>${escapeHtml(logLabel(e))}</option>`).join('')}
            </select>
          </div>
          <div class="ri-seg-group is-modes" role="group" aria-label="切换视图">
            <button type="button" class="ri-seg-btn${state.mode === 'read' ? ' is-active' : ''}" data-ri-mode="read">
              通读
            </button>
            <button type="button" class="ri-seg-btn${state.mode === 'structure' ? ' is-active' : ''}" data-ri-mode="structure">
              结构
            </button>
            <button type="button" class="ri-seg-btn${state.mode === 'compare' ? ' is-active' : ''}" data-ri-mode="compare">
              结构对比
            </button>
            <button type="button" class="ri-seg-btn${state.mode === 'payload' ? ' is-active' : ''}" data-ri-mode="payload">
              报文
            </button>
          </div>
        </div>
      </header>
      <div class="ri-subbar${state.subbar ? ' is-open' : ''}">${buildSubbarHtml()}</div>
      <main class="ri-body">${buildBodyHtml()}</main>
      ${buildSubmodalHtml()}
    </div>
  `;

  const nextBody = overlayEl.querySelector('.ri-body');
  if (nextBody) nextBody.scrollTop = prevScroll;

  if (state.subbar === 'search') {
    const input = overlayEl.querySelector('[data-ri-search]');
    if (input) {
      input.focus();
      input.setSelectionRange(input.value.length, input.value.length);
    }
  }
}

async function handleCopyAction(action) {
  const dev = getDevApi();
  const subj = getCurrentSubject();
  if (!subj || !dev) return;

  try {
    if (action === 'req-text') {
      const text = subj.kind === 'preview'
        ? subj.preview.requestReadable
        : (await dev.llmApiLogs.getPreview(subj.log.id)).requestReadable;
      await copyToClipboard(text);
    } else if (action === 'req-json') {
      const raw = subj.kind === 'preview'
        ? subj.preview.requestRaw
        : (await dev.llmApiLogs.getRaw(subj.log.id)).requestRaw;
      await copyToClipboard(raw);
    } else if (action === 'curl') {
      const http = (subj.kind === 'preview' ? subj.preview : subj.log).view.request?.http;
      const raw = subj.kind === 'preview'
        ? subj.preview.requestRaw
        : (await dev.llmApiLogs.getRaw(subj.log.id)).requestRaw;
      const curl = buildCurl(http, raw);
      if (curl) await copyToClipboard(curl);
      else notify('warning', '当前请求格式不支持导出 cURL');
    } else if (action === 'res-text' && subj.kind === 'log') {
      const text = (await dev.llmApiLogs.getPreview(subj.log.id)).responseReadable;
      await copyToClipboard(text);
    }
  } catch (err) {
    notify('error', `复制失败：${formatError(err)}`);
  }
}

function getRowCopyText(row) {
  if (!row?.body) return '';
  if (row.body.kind === 'text') return row.body.text;
  if (row.body.kind === 'json') return prettyJson(row.body.value);
  if (row.body.kind === 'tool') return [row.body.description, prettyJson(row.body.schema)].filter(Boolean).join('\n\n');
  if (row.body.kind === 'diff') return row.body.lines.map((l) => `${l.op === 'added' ? '+' : l.op === 'removed' ? '-' : ' '} ${l.text}`).join('\n');
  return '';
}

function bindOverlayEvents() {
  if (!overlayEl) return;
  panelAbort?.abort();
  panelAbort = createAbortController();
  const { signal } = panelAbort;

  // 阻止向酒馆底层 DOM 冒泡，防止误关闭顶栏抽屉
  ['pointerdown', 'mousedown', 'touchstart', 'click'].forEach((evt) => {
    overlayEl.addEventListener(evt, (e) => {
      e.stopPropagation();
    }, { signal });
  });

  overlayEl.addEventListener('click', (e) => {
    const target = asElement(e.target);
    if (!target) return;

    // 点击外层半透明遮罩关闭
    if (target === overlayEl) {
      closeInspector();
      return;
    }

    if (target.closest('[data-ri-close]')) {
      closeInspector();
      return;
    }

    if (target.closest('[data-ri-locator-close]') || target.matches('[data-ri-locator-backdrop]')) {
      state.locatorModal = null;
      renderPanel();
      return;
    }

    const jumpBtn = target.closest('[data-ri-jump]');
    if (jumpBtn && state.locatorModal) {
      const kind = jumpBtn.getAttribute('data-ri-jump');
      const info = state.locatorModal;
      state.locatorModal = null;
      if (kind === 'preview') {
        state.selection = { kind: 'preview' };
        state.pickedBaseKey = null;
        void loadCurrentSubject();
      } else if (kind === 'copy-snippet' && info.searchSnippet) {
        void copyToClipboard(info.searchSnippet);
        renderPanel();
      } else if (kind === 'payload' && info.path) {
        const parts = info.path.split('/').filter(Boolean);
        let acc = '';
        state.openJsonNodes.add('req:$root');
        for (const seg of parts) {
          acc += `/${seg}`;
          state.openJsonNodes.add(`req:${acc}`);
        }
        state.mode = 'payload';
        savePrefs({ mode: 'payload' });
        renderPanel();
        if (state.selection.kind === 'log' && state.selection.id !== null) void loadRawForCurrentLog();
      } else {
        closeInspector();
        if (kind === 'chat') jumpToChatFloor(info.messageId);
        else if (kind === 'world') void jumpToWorldEntry(info.worldRef);
        else if (kind === 'prompt') jumpToPromptEntry(info.identifier);
      }
      return;
    }

    const locateBtn = target.closest('[data-ri-locate-row]');
    if (locateBtn) {
      const row = state.rowLookup.get(locateBtn.getAttribute('data-ri-locate-row'));
      if (row) {
        inspectRowSource(row, previewMemory.latest?.kept || null).then((info) => {
          state.locatorModal = info;
          renderPanel();
        }).catch((err) => notify('error', `来源定位失败：${formatError(err)}`));
      }
      return;
    }

    const readerToggle = target.closest('[data-ri-reader-toggle]');
    if (readerToggle) {
      const id = readerToggle.getAttribute('data-ri-reader-toggle');
      if (id) {
        if (state.readerCollapsed.has(id)) state.readerCollapsed.delete(id);
        else state.readerCollapsed.add(id);
        renderBodyOnly();
      }
      return;
    }

    if (target.closest('[data-ri-reader-expand-all]')) {
      const subj = getCurrentSubject();
      if (!subj) return;
      const preview = subj.kind === 'preview' ? subj.preview : null;
      const record = preview || subj.log;
      const allIds = allReaderBlockIds(buildOutline(record.view, preview));
      const allCollapsed = allIds.size > 0 && [...allIds].every((id) => state.readerCollapsed.has(id));
      state.readerCollapsed = allCollapsed ? new Set() : allIds;
      renderBodyOnly();
      return;
    }

    if (target.closest('[data-ri-submodal-close]') || target.matches('[data-ri-submodal-backdrop]')) {
      state.submodal = null;
      renderPanel();
      return;
    }

    if (target.closest('[data-ri-submodal-copy]')) {
      if (state.submodal) void copyToClipboard(state.submodal.text);
      return;
    }

    const subbarBtn = target.closest('[data-ri-subbar]');
    if (subbarBtn) {
      const which = subbarBtn.getAttribute('data-ri-subbar');
      state.subbar = state.subbar === which ? null : which;
      renderPanel();
      return;
    }

    if (target.closest('[data-ri-refresh]')) {
      void loadCurrentSubject();
      void checkAndHotReload({ silent: true, getOpenState });
      return;
    }

    if (target.closest('[data-ri-select-preview]')) {
      state.selection = { kind: 'preview' };
      state.pickedBaseKey = null;
      void loadCurrentSubject();
      return;
    }

    const modeBtn = target.closest('[data-ri-mode]');
    if (modeBtn) {
      const nextMode = modeBtn.getAttribute('data-ri-mode');
      if (nextMode && nextMode !== state.mode) {
        state.mode = nextMode;
        savePrefs({ mode: nextMode });
        renderPanel();
        if (nextMode === 'payload' && state.selection.kind === 'log' && state.selection.id !== null) {
          void loadRawForCurrentLog();
        } else if (nextMode === 'compare') {
          void loadBaseForCompare();
        }
      }
      return;
    }

    const themeBtn = target.closest('[data-ri-set-theme]');
    if (themeBtn) {
      const themeId = themeBtn.getAttribute('data-ri-set-theme');
      if (themeId) {
        state.theme = themeId;
        savePrefs({ theme: themeId });
        overlayEl.setAttribute('data-ri-theme', themeId);
        renderPanel();
      }
      return;
    }

    if (target.closest('[data-ri-clear-search]')) {
      state.query = '';
      renderPanel();
      return;
    }

    const copyActionBtn = target.closest('[data-ri-copy-action]');
    if (copyActionBtn) {
      void handleCopyAction(copyActionBtn.getAttribute('data-ri-copy-action'));
      return;
    }

    if (target.closest('[data-ri-keep-apply]')) {
      const input = overlayEl.querySelector('[data-ri-keep-input]');
      const val = Math.max(1, Math.min(500, Number.parseInt(input?.value || '20', 10) || 20));
      const dev = getDevApi();
      if (dev) {
        dev.llmApiLogs.setKeep(val).then(async () => {
          state.keep = val;
          state.entries = await dev.llmApiLogs.index({ limit: val });
          notify('success', `已将日志保留数量更新为 ${val} 条`);
          renderPanel();
        }).catch((err) => notify('error', `设置失败：${formatError(err)}`));
      }
      return;
    }

    if (target.closest('[data-ri-toggle-scrollbar]')) {
      state.hideScrollbar = !state.hideScrollbar;
      savePrefs({ hideScrollbar: state.hideScrollbar });
      renderPanel();
      return;
    }

    if (target.closest('[data-ri-open-native]')) {
      const sel = state.selection.kind === 'preview' ? 'preview' : 'latest';
      closeInspector();
      if (typeof nativeOpenCallback === 'function') {
        nativeOpenCallback(sel);
      }
      return;
    }

    if (target.closest('[data-ri-expand-all]')) {
      const subj = getCurrentSubject();
      if (!subj) return;
      const preview = subj.kind === 'preview' ? subj.preview : null;
      const record = preview || subj.log;
      let ids;
      if (state.mode === 'compare' && state.baseState?.status === 'ready') {
        const comp = compareRequests(state.baseState.value, { view: record.view, assembly: preview });
        ids = changedRowIds(comp.outline);
      } else {
        ids = openableRowIds(buildOutline(record.view, preview));
      }
      const allOpen = ids.size > 0 && [...ids].every((id) => state.expanded.has(id));
      state.expanded = allOpen ? new Set() : ids;
      state.fullSet = allOpen ? new Set() : new Set(ids);
      renderBodyOnly();
      return;
    }

    const toggleRow = target.closest('[data-ri-toggle]');
    if (toggleRow) {
      const id = toggleRow.getAttribute('data-ri-toggle');
      if (id) {
        if (state.expanded.has(id)) state.expanded.delete(id);
        else state.expanded.add(id);
        renderBodyOnly();
      }
      return;
    }

    const fullBtn = target.closest('[data-ri-full-row]');
    if (fullBtn) {
      const id = fullBtn.getAttribute('data-ri-full-row');
      if (id) {
        state.fullSet.add(id);
        renderBodyOnly();
      }
      return;
    }

    const copyRowBtn = target.closest('[data-ri-copy-row]');
    if (copyRowBtn) {
      const row = state.rowLookup.get(copyRowBtn.getAttribute('data-ri-copy-row'));
      if (row) void copyToClipboard(getRowCopyText(row));
      return;
    }

    const viewRowBtn = target.closest('[data-ri-view-row]');
    if (viewRowBtn) {
      const row = state.rowLookup.get(viewRowBtn.getAttribute('data-ri-view-row'));
      if (row) {
        state.submodal = {
          title: row.name || '详细内容',
          text: getRowCopyText(row),
          mono: row.body?.kind === 'json' || row.code,
        };
        renderPanel();
      }
      return;
    }

    const revealBtn = target.closest('[data-ri-reveal]');
    if (revealBtn) {
      const pointer = revealBtn.getAttribute('data-ri-reveal') || '';
      // 展开 JSON 树通往该 pointer 的全部祖先路径
      const parts = pointer.split('/').filter(Boolean);
      let acc = '';
      state.openJsonNodes.add('req:$root');
      for (const seg of parts) {
        acc += `/${seg}`;
        state.openJsonNodes.add(`req:${acc}`);
      }
      state.mode = 'payload';
      savePrefs({ mode: 'payload' });
      renderPanel();
      if (state.selection.kind === 'log' && state.selection.id !== null) {
        void loadRawForCurrentLog();
      }
      return;
    }

    if (target.closest('[data-ri-toggle-headers]')) {
      state.headersOpen = !state.headersOpen;
      renderBodyOnly();
      return;
    }

    const jsonToggle = target.closest('[data-ri-json-toggle]');
    if (jsonToggle) {
      const id = jsonToggle.getAttribute('data-ri-json-toggle');
      if (id) {
        if (state.openJsonNodes.has(id)) state.openJsonNodes.delete(id);
        else state.openJsonNodes.add(id);
        renderBodyOnly();
      }
      return;
    }

    const rawViewBtn = target.closest('[data-ri-raw-view]');
    if (rawViewBtn && state.rawState?.status === 'ready') {
      const which = rawViewBtn.getAttribute('data-ri-raw-view');
      const text = which === 'response' ? state.rawState.value.responseRaw : state.rawState.value.requestRaw;
      state.submodal = {
        title: which === 'response' ? '完整响应报文' : '完整请求报文 (JSON)',
        text: text || '',
        mono: true,
      };
      renderPanel();
      return;
    }

    const rawCopyBtn = target.closest('[data-ri-raw-copy]');
    if (rawCopyBtn && state.rawState?.status === 'ready') {
      const which = rawCopyBtn.getAttribute('data-ri-raw-copy');
      const text = which === 'response' ? state.rawState.value.responseRaw : state.rawState.value.requestRaw;
      void copyToClipboard(text || '');
    }
  }, { signal });

  overlayEl.addEventListener('change', (e) => {
    const target = asElement(e.target);
    if (!target) return;
    if (target.matches('[data-ri-select-log]')) {
      const id = Number(target.value);
      if (Number.isFinite(id)) {
        state.selection = { kind: 'log', id };
        state.pickedBaseKey = null;
        void loadCurrentSubject();
      }
    } else if (target.matches('[data-ri-base-select]')) {
      state.pickedBaseKey = target.value || null;
      state.baseState = null;
      void loadBaseForCompare();
    }
  }, { signal });

  overlayEl.addEventListener('input', (e) => {
    const target = asElement(e.target);
    if (target?.matches('[data-ri-search]')) {
      state.query = target.value || '';
      renderBodyOnly();
    }
  }, { signal });

  doc.addEventListener('keydown', (e) => {
    if (!state.open) return;
    if (e.key === 'Escape') {
      e.preventDefault();
      e.stopPropagation();
      if (state.locatorModal) {
        state.locatorModal = null;
        renderPanel();
      } else if (state.submodal) {
        state.submodal = null;
        renderPanel();
      } else {
        closeInspector();
      }
    }
  }, { signal, capture: true });
}

async function openInspector({ select = 'latest', mode } = {}) {
  const dev = getDevApi();
  if (!dev) {
    notify('error', '未检测到 TauriTavern 请求查看器接口，请在最新版 TT 酒馆中使用');
    return;
  }

  ensureStyleInjected();
  const prefs = await loadPrefsAsync();
  state.theme = prefs.theme;
  state.hideScrollbar = prefs.hideScrollbar;
  state.mode = mode || prefs.mode || 'structure';
  state.subbar = null;
  state.submodal = null;
  state.query = '';
  state.pickedBaseKey = null;
  state.open = true;

  if (!overlayEl) {
    overlayEl = doc.createElement('div');
    overlayEl.id = ROOT_ID;
    doc.body.appendChild(overlayEl);
    bindOverlayEvents();
  }

  // 同步回流触发过渡动画，避免跨 iframe requestAnimationFrame 节流
  renderPanel();
  void overlayEl.offsetWidth;
  overlayEl.classList.add('is-open');

  try {
    const keep = await dev.llmApiLogs.getKeep();
    state.keep = keep;
    state.entries = await dev.llmApiLogs.index({ limit: keep });
  } catch (err) {
    notify('error', `读取日志列表失败：${formatError(err)}`);
  }

  if (select === 'preview') {
    state.selection = { kind: 'preview' };
  } else {
    const latest = state.entries.length > 0 ? state.entries[state.entries.length - 1] : null;
    state.selection = { kind: 'log', id: latest ? latest.id : null };
  }

  // 实时订阅新产生的请求记录
  if (typeof unsubscribeIndex === 'function') {
    try { await unsubscribeIndex(); } catch {}
    unsubscribeIndex = null;
  }
  try {
    unsubscribeIndex = await dev.llmApiLogs.subscribeIndex((entry) => {
      if (!entry || typeof entry.id !== 'number') return;
      const exists = state.entries.some((e) => e.id === entry.id);
      if (!exists) {
        state.entries = [...state.entries, entry].slice(-state.keep);
        if (state.open) renderPanel();
      }
    });
  } catch {}

  await loadCurrentSubject();
}

function closeInspector() {
  state.open = false;
  state.submodal = null;
  if (typeof unsubscribeIndex === 'function') {
    try { unsubscribeIndex(); } catch {}
    unsubscribeIndex = null;
  }
  if (overlayEl) {
    overlayEl.classList.remove('is-open');
    const el = overlayEl;
    overlayEl = null;
    panelAbort?.abort();
    panelAbort = null;
    host.setTimeout(() => {
      try { el.remove(); } catch {}
    }, 170);
  }
}

function destroyPanel() {
  closeInspector();
  try { doc.getElementById(ROOT_ID)?.remove(); } catch {}
  try { doc.getElementById(STYLE_ID)?.remove(); } catch {}
}

// === src/ui/entry.js ===
const PREVIEW_BTN_SELECTOR = '.tt-request-preview-button';
const WAND_ITEM_SELECTOR = '#tauritavern_shortcut_llm-api-logs';
const NATIVE_POPUP_SELECTOR = '.tt-request-inspector-popup';

let entryAbort = null;
let popupObserver = null;
let bypassNativeUntil = 0;

function isBypassingNative() {
  return Date.now() < bypassNativeUntil;
}

function allowNativeOnce(ms = 2500) {
  bypassNativeUntil = Date.now() + ms;
}

function triggerNativeOpen(select) {
  allowNativeOnce(2500);
  try {
    if (select === 'preview') {
      const btn = asElement(doc.querySelector(PREVIEW_BTN_SELECTOR));
      if (btn && typeof btn.click === 'function') {
        btn.click();
        return;
      }
    }
    const wandItem = asElement(doc.querySelector(WAND_ITEM_SELECTOR));
    if (wandItem && typeof wandItem.click === 'function') {
      wandItem.click();
      return;
    }
    notify('info', '请通过预设顶部「预览请求」或魔法棒菜单临时打开原版');
  } catch (err) {
    notify('error', `打开原版失败：${formatError(err)}`);
  }
}

function dismissNativePopup(popupEl) {
  try {
    const closeBtn = asElement(popupEl.querySelector('.popup-button-ok, .popup-button-close, button[value="ok"]'));
    if (closeBtn && typeof closeBtn.click === 'function') {
      closeBtn.click();
    } else if (typeof popupEl.close === 'function') {
      popupEl.close();
    } else {
      popupEl.remove();
    }
  } catch {
    try { popupEl.remove(); } catch {}
  }
}

function installEntryTakeover() {
  uninstallEntryTakeover();
  setNativeOpenCallback(triggerNativeOpen);

  entryAbort = createAbortController();
  const { signal } = entryAbort;

  // 1. 捕获阶段直接接管「魔法棒 → 请求查看器」与「预设顶部 → 预览请求」
  doc.addEventListener('click', (event) => {
    if (isBypassingNative()) return;
    const target = asElement(event.target);
    if (!target) return;

    if (target.closest(PREVIEW_BTN_SELECTOR)) {
      event.preventDefault();
      event.stopPropagation();
      event.stopImmediatePropagation();
      openInspector({ select: 'preview' }).catch((err) => {
        notify('error', `打开请求预览失败：${formatError(err)}`);
      });
      return;
    }

    if (target.closest(WAND_ITEM_SELECTOR)) {
      event.preventDefault();
      event.stopPropagation();
      event.stopImmediatePropagation();
      // 顺手收起魔法棒菜单
      try {
        const menu = doc.getElementById('extensionsMenu');
        if (menu) menu.style.display = 'none';
      } catch {}
      openInspector({ select: 'latest' }).catch((err) => {
        notify('error', `打开请求查看器失败：${formatError(err)}`);
      });
    }
  }, { capture: true, signal });

  // 2. 兜底接管：TauriTavern 设置 → 开发里的按钮、/llmlog 命令或其他任何路径弹出的原生查看器弹窗
  const Observer = host.MutationObserver || MutationObserver;
  const handleNativePopup = (popup) => {
    if (!popup || popup.dataset?.stRiHandled) return;
    popup.dataset.stRiHandled = '1';
    popup.style.opacity = '0';
    popup.style.pointerEvents = 'none';
    const pressedText = popup.querySelector('.tt-ri-segment[aria-pressed="true"]')?.textContent || '';
    const isPreview = pressedText.includes('Preview') || pressedText.includes('预览');
    host.setTimeout(() => {
      dismissNativePopup(popup);
      openInspector({ select: isPreview ? 'preview' : 'latest' }).catch((err) => {
        notify('error', `打开请求查看器失败：${formatError(err)}`);
      });
    }, 0);
  };

  popupObserver = new Observer((mutations) => {
    if (isBypassingNative()) return;
    for (const m of mutations) {
      if (m.type === 'attributes') {
        const el = asElement(m.target);
        if (el?.matches?.(NATIVE_POPUP_SELECTOR)) {
          handleNativePopup(el);
          return;
        }
        continue;
      }
      for (const node of m.addedNodes) {
        const el = asElement(node);
        if (!el) continue;
        const popup = el.matches?.(NATIVE_POPUP_SELECTOR)
          ? el
          : el.querySelector?.(NATIVE_POPUP_SELECTOR);
        if (popup) {
          handleNativePopup(popup);
          return;
        }
      }
    }
  });

  if (doc.body) {
    popupObserver.observe(doc.body, { childList: true, subtree: true, attributes: true, attributeFilter: ['class'] });
  }
}

function uninstallEntryTakeover() {
  if (entryAbort) {
    entryAbort.abort();
    entryAbort = null;
  }
  if (popupObserver) {
    popupObserver.disconnect();
    popupObserver = null;
  }
}

// === src/index.js ===
function boot() {
  const prev = host[RUNTIME_KEY];
  if (prev && typeof prev.cleanup === 'function') {
    try { prev.cleanup(); } catch {}
  }

  void loadPrefsAsync();
  installEntryTakeover();

  const cleanup = () => {
    uninstallEntryTakeover();
    destroyPanel();
    if (host[RUNTIME_KEY]?.cleanup === cleanup) {
      delete host[RUNTIME_KEY];
    }
  };

  host[RUNTIME_KEY] = {
    version: '1.0.0',
    buildHash: typeof BUILD_HASH === 'string' ? BUILD_HASH : 'dev',
    cleanup,
  };

  host.STRequestInspector = {
    open: (opts) => openInspector(opts),
    close: () => closeInspector(),
    checkUpdate: () => checkAndHotReload({ silent: false, getOpenState }),
    isTauriTavern: () => Boolean(getDevApi()),
    buildHash: typeof BUILD_HASH === 'string' ? BUILD_HASH : 'dev',
  };

  window.addEventListener('unload', cleanup, { once: true });
}

boot();

})();
