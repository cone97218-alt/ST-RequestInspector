import { doc, host, notify } from '../host.js';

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

export async function inspectRowSource(row) {
  const meta = row?.sourceMeta || null;
  const text = row?.body?.kind === 'text' ? row.body.text : '';
  const result = {
    type: meta?.type || 'unknown',
    typeLabel: '未标记来源（历史记录）',
    name: row?.name || '未命名段落',
    detail: row?.note || '',
    identifier: meta?.identifier || '',
    messageId: meta?.messageId,
    depth: meta?.depth,
    path: row?.path || null,
    worldRef: null,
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

  // 如果来自世界书，或历史记录中尝试匹配最近激活的世界书条目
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

  // 历史记录没有 sourceMeta 时，反查当前聊天楼层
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

export function jumpToChatFloor(messageId) {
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

export async function jumpToWorldEntry(worldRef) {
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

export function jumpToPromptEntry(identifier) {
  if (!identifier) return false;
  // 若预设抽屉未打开，尝试点开左侧第一个预设图标（#left-nav-panel / #ai-config-button）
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
