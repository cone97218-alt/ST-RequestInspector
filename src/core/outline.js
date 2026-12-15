import {
  compactJson,
  firstLine,
  formatBytes,
  formatCount,
  getRoleMeta,
  pieceName,
  promptName,
} from './format.js';
import { SYSTEM_MESSAGE, locateSources, textPartKey } from './prompt-sources.js';

export const FOLD_OVER = 6;
const FOLD_KEEP = 2;

export function emptyRow(id, path) {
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

export function buildOutline(view, assembly = null, split = true) {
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

export function requestMessages(outline) {
  return outline.items.flatMap((item) => (item.kind === 'message' ? [item.message] : item.fold.messages));
}

export function defaultOpenRows(outline) {
  const set = new Set();
  for (const m of (outline.response?.messages || [])) {
    for (const r of m.rows) {
      if (r.open) set.add(r.id);
    }
  }
  return set;
}

export function openableRowIds(outline) {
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

export function changedRowIds(outline) {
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

export function filterOutline(outline, needle) {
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
