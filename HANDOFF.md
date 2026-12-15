# ST-RequestInspector Handoff

## 当前状态
- 版本：`1.0.0`
- 构建产物：`dist/st-request-inspector.bundle.js` + `dist/version.json`
- 测试校验：`node scripts/build.mjs`（含 `node --check`）与 `node scripts/test.mjs` 均已通过。

## 项目结构
- `loader.js`：IndexedDB 主存 + SHA-pinned 多 CDN 竞速远程热更新加载器（指向 `cone97218-alt/ST-RequestInspector`）。
- `src/core/`：无损移植自 `Darkatse/TauriTavern` 的 `text-diff`、`prompt-sources`、`outline`、`compare`、`json-tree` 与中文参数/来源格式化逻辑。
- `src/ui/styles.js`：5 套主题完整 CSS（`smart`、`editorial`、`obsidian`、`parchment`、`nordic`）+ 移动端响应式。
- `src/ui/entry.js`：捕获阶段拦截 `.tt-request-preview-button` 与 `#tauritavern_shortcut_llm-api-logs`，并用 `MutationObserver` 兜底接管 `.tt-request-inspector-popup`（支持 `allowNativeOnce` 临时放行原版）。

## 关键决策与避坑
- **仅面向 TauriTavern**：直接调用 `window.__TAURITAVERN__.api.dev`（`requestInspector` 与 `llmApiLogs`），不做原版 SillyTavern 的 `fetch` 模拟。
- **不新增额外菜单入口**：严格接管 TT 原生入口，不在魔法棒或顶栏追加新按钮。
- **图标兼容**：全部使用 Font Awesome 6 Free 图标，严禁混入 FA Pro 图标与原生彩色 Emoji。
