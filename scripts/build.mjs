import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import { execFileSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, '..');
const distDir = path.join(rootDir, 'dist');

const MODULE_ORDER = [
  'src/constants.js',
  'src/host.js',
  'src/store.js',
  'src/core/format.js',
  'src/core/text-diff.js',
  'src/core/prompt-sources.js',
  'src/core/outline.js',
  'src/core/compare.js',
  'src/core/json-tree.js',
  'src/core/locator.js',
  'src/hot-reload.js',
  'src/ui/styles.js',
  'src/ui/render-reader.js',
  'src/ui/render-outline.js',
  'src/ui/render-payload.js',
  'src/ui/panel.js',
  'src/ui/entry.js',
  'src/index.js',
];

function stripEsmSyntax(code) {
  return code
    .replace(/^\s*import\s+[\s\S]*?from\s+['"][^'"]+['"];?\s*$/gm, '')
    .replace(/^export\s+(?=(?:async\s+)?(?:function|const|let|var|class)\b)/gm, '');
}

const parts = MODULE_ORDER.map((rel) => {
  const full = path.join(rootDir, rel);
  const raw = fs.readFileSync(full, 'utf8').replace(/^\uFEFF/, '');
  const content = stripEsmSyntax(raw);
  return `// === ${rel} ===\n${content.trim()}\n`;
});

const rawBody = parts.join('\n');
const buildHash = crypto.createHash('sha1').update(rawBody).digest('hex').slice(0, 8);
const builtAt = new Date().toISOString();

const bundle = `// ST-RequestInspector Bundle | build ${buildHash} | ${builtAt}
(function () {
  'use strict';
  const BUILD_HASH = '${buildHash}';

${rawBody}
})();
`;

fs.mkdirSync(distDir, { recursive: true });
const bundlePath = path.join(distDir, 'st-request-inspector.bundle.js');
const versionPath = path.join(distDir, 'version.json');

fs.writeFileSync(bundlePath, bundle, 'utf8');
fs.writeFileSync(
  versionPath,
  JSON.stringify({ buildHash, builtAt, file: 'dist/st-request-inspector.bundle.js' }, null, 2) + '\n',
  'utf8'
);

// Fail-fast syntax validation
execFileSync(process.execPath, ['--check', bundlePath], { stdio: 'inherit' });

const kb = (Buffer.byteLength(bundle, 'utf8') / 1024).toFixed(1);
console.log(`[build] OK -> dist/st-request-inspector.bundle.js (${kb} KB, hash ${buildHash})`);
