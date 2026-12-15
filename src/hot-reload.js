import { host } from './host.js';
import {
  BRANCH, BUNDLE_PATH, LOADER_IDB_NAME, LOADER_IDB_STORE,
  LOADER_KEY_CODE, LOADER_KEY_HASH, LOADER_LS_HASH_KEY,
  REPO_NAME, REPO_OWNER, RUNTIME_KEY, VERSION_PATH,
} from './constants.js';

let reloadInFlight = false;

function fetchText(url, timeoutMs = 6500) {
  return new Promise((resolve, reject) => {
    let done = false;
    const timer = host.setTimeout(() => {
      if (done) return;
      done = true;
      reject(new Error('timeout'));
    }, timeoutMs);
    host.fetch(url, { cache: 'no-store' })
      .then((res) => {
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        return res.text();
      })
      .then((text) => {
        if (done) return;
        done = true;
        host.clearTimeout(timer);
        resolve(text);
      })
      .catch((err) => {
        if (done) return;
        done = true;
        host.clearTimeout(timer);
        reject(err);
      });
  });
}

function firstFulfilled(promises) {
  return new Promise((resolve, reject) => {
    let pending = promises.length;
    let firstErr = null;
    if (!pending) return reject(new Error('empty'));
    promises.forEach((p) => {
      Promise.resolve(p).then(resolve, (err) => {
        if (!firstErr) firstErr = err;
        pending -= 1;
        if (pending === 0) reject(firstErr || new Error('all failed'));
      });
    });
  });
}

async function resolveSha() {
  try {
    const raw = await fetchText(`https://api.github.com/repos/${REPO_OWNER}/${REPO_NAME}/commits/${BRANCH}`, 4000);
    const json = JSON.parse(raw);
    if (json && typeof json.sha === 'string' && json.sha.length >= 7) return json.sha;
  } catch {}
  return null;
}

function cdnUrls(relPath, ref) {
  const bust = ref === BRANCH ? `?t=${Date.now()}` : '';
  return [
    `https://fastly.jsdelivr.net/gh/${REPO_OWNER}/${REPO_NAME}@${ref}/${relPath}${bust}`,
    `https://gcore.jsdelivr.net/gh/${REPO_OWNER}/${REPO_NAME}@${ref}/${relPath}${bust}`,
    `https://testingcf.jsdelivr.net/gh/${REPO_OWNER}/${REPO_NAME}@${ref}/${relPath}${bust}`,
    `https://cdn.jsdelivr.net/gh/${REPO_OWNER}/${REPO_NAME}@${ref}/${relPath}${bust}`,
    `https://raw.githubusercontent.com/${REPO_OWNER}/${REPO_NAME}/${ref}/${relPath}${bust}`,
  ];
}

async function fetchRemote(relPath, sha) {
  if (sha) {
    return firstFulfilled(cdnUrls(relPath, sha).map((u) => fetchText(u, 6500)));
  }
  try {
    return await fetchText(
      `https://raw.githubusercontent.com/${REPO_OWNER}/${REPO_NAME}/${BRANCH}/${relPath}?t=${Date.now()}`,
      4500
    );
  } catch {
    host.fetch(`https://purge.jsdelivr.net/gh/${REPO_OWNER}/${REPO_NAME}@${BRANCH}/${relPath}`).catch(() => {});
    return firstFulfilled(cdnUrls(relPath, BRANCH).slice(0, 4).map((u) => fetchText(u, 6500)));
  }
}

function saveLoaderCache(code, hash) {
  try { host.localStorage?.setItem(LOADER_LS_HASH_KEY, hash); } catch {}
  try {
    const idb = host.indexedDB || window.indexedDB;
    if (!idb) return;
    const req = idb.open(LOADER_IDB_NAME, 1);
    req.onupgradeneeded = () => {
      if (!req.result.objectStoreNames.contains(LOADER_IDB_STORE)) {
        req.result.createObjectStore(LOADER_IDB_STORE);
      }
    };
    req.onsuccess = () => {
      try {
        const tx = req.result.transaction(LOADER_IDB_STORE, 'readwrite');
        tx.objectStore(LOADER_IDB_STORE).put(code, LOADER_KEY_CODE);
        tx.objectStore(LOADER_IDB_STORE).put(hash, LOADER_KEY_HASH);
      } catch {}
    };
  } catch {}
}

export async function checkAndHotReload({ silent = true, getOpenState } = {}) {
  if (reloadInFlight) return { updated: false, reason: 'busy' };
  reloadInFlight = true;
  try {
    const sha = await resolveSha();
    const verRaw = await fetchRemote(VERSION_PATH, sha);
    const ver = JSON.parse(verRaw);
    const remoteHash = String(ver?.buildHash || '').trim().toLowerCase();
    const localHash = (typeof BUILD_HASH === 'string' ? BUILD_HASH : '').toLowerCase();

    if (!remoteHash || remoteHash === localHash) {
      return { updated: false, reason: 'latest', hash: localHash };
    }

    const code = await fetchRemote(BUNDLE_PATH, sha);
    if (!code || code.length < 200 || !code.includes('STRequestInspector')) {
      throw new Error('远端脚本校验失败');
    }

    const openState = typeof getOpenState === 'function' ? getOpenState() : null;
    saveLoaderCache(code, remoteHash);

    const prevRuntime = host[RUNTIME_KEY];
    if (prevRuntime && typeof prevRuntime.cleanup === 'function') {
      prevRuntime.cleanup();
    }

    const fn = new Function(code);
    fn();

    if (openState && openState.open && host.STRequestInspector?.open) {
      host.STRequestInspector.open({ select: openState.select || 'preview', mode: openState.mode });
    }
    if (!silent || openState?.open) {
      host.toastr?.success?.(`已热更新至新版 (${localHash || 'local'} → ${remoteHash})`, '请求查看器');
    }
    return { updated: true, from: localHash, to: remoteHash };
  } catch (err) {
    if (!silent) {
      host.toastr?.warning?.(`检查更新失败：${err?.message || err}`, '请求查看器');
    }
    return { updated: false, reason: 'error', error: err };
  } finally {
    reloadInFlight = false;
  }
}
