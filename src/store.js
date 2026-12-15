import { host } from './host.js';
import { IDB_NAME, IDB_STORE, LS_PREFS_KEY, PREFS_KEY, THEMES } from './constants.js';

const DEFAULT_PREFS = {
  theme: 'smart',
  mode: 'read',
  hideScrollbar: true,
  compactMeta: false,
};

const VALID_THEMES = new Set(THEMES.map((t) => t.id));
const VALID_MODES = new Set(['read', 'structure', 'compare', 'payload']);

let cachedPrefs = { ...DEFAULT_PREFS };
let loaded = false;

function sanitizePrefs(raw) {
  const obj = raw && typeof raw === 'object' ? raw : {};
  return {
    theme: VALID_THEMES.has(obj.theme) ? obj.theme : DEFAULT_PREFS.theme,
    mode: VALID_MODES.has(obj.mode) ? obj.mode : DEFAULT_PREFS.mode,
    hideScrollbar: typeof obj.hideScrollbar === 'boolean' ? obj.hideScrollbar : DEFAULT_PREFS.hideScrollbar,
    compactMeta: typeof obj.compactMeta === 'boolean' ? obj.compactMeta : DEFAULT_PREFS.compactMeta,
  };
}

function openPrefsDB() {
  return new Promise((resolve, reject) => {
    try {
      const idb = host.indexedDB || window.indexedDB;
      if (!idb) return reject(new Error('IndexedDB unavailable'));
      const req = idb.open(IDB_NAME, 1);
      req.onupgradeneeded = () => {
        if (!req.result.objectStoreNames.contains(IDB_STORE)) {
          req.result.createObjectStore(IDB_STORE);
        }
      };
      req.onsuccess = () => resolve(req.result);
      req.onerror = () => reject(req.error);
    } catch (e) {
      reject(e);
    }
  });
}

async function idbRead(key) {
  try {
    const db = await openPrefsDB();
    return await new Promise((resolve, reject) => {
      const tx = db.transaction(IDB_STORE, 'readonly');
      const req = tx.objectStore(IDB_STORE).get(key);
      req.onsuccess = () => resolve(req.result);
      req.onerror = () => reject(req.error);
    });
  } catch {
    return null;
  }
}

async function idbWrite(key, value) {
  try {
    const db = await openPrefsDB();
    await new Promise((resolve, reject) => {
      const tx = db.transaction(IDB_STORE, 'readwrite');
      tx.objectStore(IDB_STORE).put(value, key);
      tx.oncomplete = () => resolve();
      tx.onerror = () => reject(tx.error);
    });
  } catch {}
}

export function getPrefs() {
  if (!loaded) {
    try {
      const lsRaw = host.localStorage?.getItem(LS_PREFS_KEY);
      if (lsRaw) {
        cachedPrefs = sanitizePrefs(JSON.parse(lsRaw));
      }
    } catch {}
  }
  return { ...cachedPrefs };
}

export async function loadPrefsAsync() {
  const fromIdb = await idbRead(PREFS_KEY);
  if (fromIdb && typeof fromIdb === 'object') {
    cachedPrefs = sanitizePrefs(fromIdb);
    loaded = true;
    return { ...cachedPrefs };
  }
  loaded = true;
  return getPrefs();
}

export function savePrefs(patch) {
  cachedPrefs = sanitizePrefs({ ...cachedPrefs, ...(patch || {}) });
  loaded = true;
  idbWrite(PREFS_KEY, cachedPrefs).catch(() => {});
  try {
    host.localStorage?.setItem(LS_PREFS_KEY, JSON.stringify(cachedPrefs));
  } catch {}
  return { ...cachedPrefs };
}
