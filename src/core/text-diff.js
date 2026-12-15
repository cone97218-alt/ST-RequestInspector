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

export function diffSequences(before, after, keyFn) {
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

export function diffLines(before, after) {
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

export function changedRanges(before, after) {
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
