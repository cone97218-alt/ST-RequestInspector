import { asElement, createAbortController, doc, formatError, host, notify } from '../host.js';
import { openInspector, setNativeOpenCallback } from './panel.js';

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

export function installEntryTakeover() {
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

export function uninstallEntryTakeover() {
  if (entryAbort) {
    entryAbort.abort();
    entryAbort = null;
  }
  if (popupObserver) {
    popupObserver.disconnect();
    popupObserver = null;
  }
}
