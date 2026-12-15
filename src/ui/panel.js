import { CATEGORY_META, ROOT_ID, STYLE_ID, THEMES } from '../constants.js';
import {
  asElement,
  copyToClipboard,
  createAbortController,
  doc,
  formatError,
  getDevApi,
  host,
  notify,
} from '../host.js';
import { getPrefs, loadPrefsAsync, savePrefs } from '../store.js';
import {
  buildCurl,
  escapeHtml,
  formatCount,
  formatDateTime,
  formatFinishReason,
  hasInlineMedia,
  logLabel,
  prettyJson,
} from '../core/format.js';
import {
  buildOutline,
  changedRowIds,
  defaultOpenRows,
  filterOutline,
  openableRowIds,
} from '../core/outline.js';
import { baseOptions, compareRequests, nearestBase } from '../core/compare.js';
import {
  inspectRowSource,
  jumpToChatFloor,
  jumpToPromptEntry,
  jumpToWorldEntry,
} from '../core/locator.js';
import { checkAndHotReload } from '../hot-reload.js';
import { STYLES_CSS } from './styles.js';
import { allReaderBlockIds, renderReaderView } from './render-reader.js';
import { collectRowLookup, renderOutlineView } from './render-outline.js';
import { renderPayloadView } from './render-payload.js';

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

export function setNativeOpenCallback(fn) {
  nativeOpenCallback = fn;
}

export function getOpenState() {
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

export async function openInspector({ select = 'latest', mode } = {}) {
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

export function closeInspector() {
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

export function destroyPanel() {
  closeInspector();
  try { doc.getElementById(ROOT_ID)?.remove(); } catch {}
  try { doc.getElementById(STYLE_ID)?.remove(); } catch {}
}
