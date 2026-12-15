import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildOutline, filterOutline } from '../src/core/outline.js';
import { compareRequests } from '../src/core/compare.js';
import { parseSseEvents, searchJsonTree } from '../src/core/json-tree.js';
import { buildCurl } from '../src/core/format.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, '..');

function assert(cond, msg) {
  if (!cond) throw new Error(`Assertion failed: ${msg}`);
}

const view1 = {
  request: {
    system: [{ type: 'text', text: 'You are a helpful narrator.', path: '/system/0' }],
    messages: [
      { role: 'user', parts: [{ type: 'text', text: 'World Info: Dragon lives in north.\nHello world', path: '/messages/0/content' }] },
      { role: 'assistant', parts: [{ type: 'reasoning', text: 'Thinking step 1' }, { type: 'text', text: 'Greetings!', cacheBreakpoint: true }] },
    ],
    parameters: [{ key: 'temperature', value: 0.8 }, { key: 'max_tokens', value: 2048 }],
    tools: [{ name: 'search', description: 'Web search', parameters: { type: 'object' } }],
    http: {
      transport: 'http',
      method: 'POST',
      url: 'https://api.example.com/v1/chat',
      headers: [{ name: 'Authorization', value: '[redacted]' }],
    },
  },
  response: { finishReason: 'stop', candidates: [{ role: 'assistant', parts: [{ type: 'text', text: 'Reply text' }] }] },
};

const assembly1 = {
  promptSources: [
    { role: 'system', tokens: 120, pieces: [{ type: 'prompt', identifier: 'main', text: 'You are a helpful narrator.', tokens: 120 }] },
    {
      role: 'user',
      tokens: 80,
      pieces: [
        { type: 'extension', identifier: 'customDepthWI_1', text: 'World Info: Dragon lives in north.', tokens: 50 },
        { type: 'chat', messageId: 1, text: 'Hello world', tokens: 30 },
      ],
    },
  ],
  toolSources: [{ name: 'search', type: 'mcp', server: 'exa' }],
  promptNames: { main: '主系统预设' },
  chatHistory: { included: 2, candidates: 5 },
};

// 1. Outline + Source Attribution + Token Breakdown
const out1 = buildOutline(view1, assembly1);
assert(out1.tokens === 200, `Expected 200 tokens, got ${out1.tokens}`);
assert(out1.breakdown.buckets.preset === 120, 'preset bucket mismatch');
assert(out1.breakdown.buckets.world === 50, 'world bucket mismatch');
assert(out1.breakdown.buckets.chat === 30, 'chat bucket mismatch');

// 2. Search filter
const filtered = filterOutline(out1, 'Dragon');
assert(filtered.count >= 1, 'outline filter failed');

// 3. Compare Requests (Parameter change + Text diff)
const view2 = structuredClone(view1);
view2.request.parameters[0].value = 1.0;
view2.request.messages[0].parts[0].text = 'World Info: Dragon lives in south.\nHello world';
const comp = compareRequests({ view: view1, assembly: null }, { view: view2, assembly: null });
assert(comp.changed >= 2, `Expected >=2 changes (param + text), got ${comp.changed}`);

// 4. SSE & JSON Search
const sse = parseSseEvents('event: delta\ndata: {"text":"hi"}\n\ndata: [DONE]\n\n');
assert(sse.length === 2, `Expected 2 SSE events, got ${sse.length}`);
const treeHit = searchJsonTree({ model: 'claude-4', messages: [{ content: 'hello dragon' }] }, 'dragon');
assert(treeHit && treeHit.count === 1, 'json tree search failed');

// 5. cURL generation with redacted header
const curl = buildCurl(view1.request.http, '{"model":"gpt"}');
assert(curl && curl.includes('HEADER_AUTHORIZATION'), 'cURL redaction failed');

// 6. Bundle static safety checks (no native alert/confirm/prompt, no color emoji, no cross-iframe instanceof Element)
const bundle = fs.readFileSync(path.join(rootDir, 'dist/st-request-inspector.bundle.js'), 'utf8');
assert(!/\b(?:window|host)\.(?:alert|confirm|prompt)\s*\(/.test(bundle), 'Found forbidden native dialog');
assert(!/[\u{1F300}-\u{1FAFF}]/u.test(bundle), 'Found forbidden native color emoji');
assert(!/\binstanceof\s+(?:HTML)?Element\b/.test(bundle), 'Found cross-iframe unsafe instanceof Element');

console.log('[test] ALL CHECKS PASSED:', {
  tokens: out1.tokens,
  breakdown: out1.breakdown.buckets,
  diffChanged: comp.changed,
  sseCount: sse.length,
  bundleKB: (Buffer.byteLength(bundle, 'utf8') / 1024).toFixed(1),
});
