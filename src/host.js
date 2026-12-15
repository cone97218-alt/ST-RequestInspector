export const host = (window.parent && window.parent !== window) ? window.parent : window;
export const doc = host.document;

export function asElement(node) {
  if (!node) return null;
  if (node.nodeType === 1) return node;
  if (node.nodeType === 3 && node.parentElement) return node.parentElement;
  return null;
}

export function createAbortController() {
  const Ctor = host.AbortController || AbortController;
  return new Ctor();
}

export function getDevApi() {
  return host.__TAURITAVERN__?.api?.dev || null;
}

export function notify(type, message, title = '请求查看器') {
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

export async function copyToClipboard(text) {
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

export function formatError(err) {
  if (!err) return '未知错误';
  if (typeof err === 'string') return err;
  if (typeof err.message === 'string' && err.message.trim()) return err.message;
  try {
    return JSON.stringify(err);
  } catch {
    return String(err);
  }
}
