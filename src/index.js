import { RUNTIME_KEY } from './constants.js';
import { getDevApi, host } from './host.js';
import { loadPrefsAsync } from './store.js';
import { checkAndHotReload } from './hot-reload.js';
import { closeInspector, destroyPanel, getOpenState, openInspector } from './ui/panel.js';
import { installEntryTakeover, uninstallEntryTakeover } from './ui/entry.js';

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
