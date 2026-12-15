export function parseJsonSafe(raw) {
  if (typeof raw !== 'string') return raw;
  try {
    return JSON.parse(raw);
  } catch {
    return raw;
  }
}

export function parseSseEvents(raw) {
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

export function searchJsonTree(value, needle) {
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
