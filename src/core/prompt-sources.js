export const SYSTEM_MESSAGE = -1;

export function textPartKey(messageIndex, partIndex) {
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

export function locateSources(request, sources) {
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
