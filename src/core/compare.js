import {
  LEAD_LENGTH,
  clip,
  firstLine,
  formatClock,
  isScalar,
  leadNear,
  logLabel,
  prettyJson,
} from './format.js';
import { FOLD_OVER, buildOutline, emptyRow, requestMessages } from './outline.js';
import { changedRanges, diffLines, diffSequences } from './text-diff.js';

const BASE_ID = 'base:';
const RUN_NAMES = 4;

export function rowContent(row) {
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

export function compareRequests(base, current) {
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

export function baseOptions(selection, entries, earlier) {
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

export function nearestBase(options, timestampMs) {
  return options.find((opt) => opt.timestampMs <= timestampMs) || options[options.length - 1] || null;
}
