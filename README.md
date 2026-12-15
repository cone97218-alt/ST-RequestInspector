# ST-RequestInspector（TauriTavern 请求查看器美化增强版）

> **一句话定位**：专为 **TauriTavern（TT 酒馆）** 打造的请求查看器高颜值重构脚本，直接复用 TT 官方底层接口（`window.__TAURITAVERN__.api.dev`），**无感接管所有原生入口**，无需新增任何额外按钮。

## 核心特性

1. **直接接管全部原生入口（不新增多余入口）**
   * 预设页面顶部的「预览请求」按钮 → 自动打开新版预览视图
   * 魔法棒菜单里的「请求查看器」→ 自动打开新版最新记录视图
   * 设置面板 → 开发里的请求查看器按钮、以及 `/llmlog` 命令 → 自动无缝接管
   * 同时在面板右上角「更多 (`⋯`)」中保留「临时打开原版」兜底入口。
2. **5 套精致 UI 主题一键切换**
   * **酒馆自适应（SmartTheme）**：跟随当前酒馆主题配色，高不透明底色彻底隔绝底层重影
   * **极简纸墨（Editorial）**：杂志浅白风，清爽高对比
   * **午夜曜石（Obsidian）**：深邃暗夜柔光玻璃风
   * **暖雾羊皮纸（Parchment）**：护眼米棕长文阅读风
   * **静谧极光（Nordic）**：北欧冷调蓝灰通透风
3. **优雅直观的内容呈现**
   * **顶部仪表盘 + Token 构成占比条**：一眼看出「预设与规则」「世界书与扩展」「聊天记录」「其他」各占多少 Token 与百分比；历史记录展示输入/缓存命中/输出/思考推理用量。
   * **提示词结构**：清晰的角色语义标签（系统指令 / 用户输入 / 助手回复 / 工具交互）、中文来源出处与深度、缓存断点标记、连续历史对话智能折叠。
   * **结构对比**：完整保留 TT 官方 Myers 分层对齐算法（预设层与对话层独立对齐），支持与「上一次预览」或任意历史请求比对，精准展示行级与词级增删改高亮。
   * **参数与报文（替代原始 Payload）**：自动把 `temperature`、`max_tokens`、`top_p`、`reasoning_effort` 等参数翻译成带中文注释的速览卡片，下方提供脱敏请求通道信息与可搜索的交互式 JSON / SSE 报文树。

## 安装方法（酒馆助手 / Tavern Helper）

将 `loader.js` 的内容粘贴到酒馆助手（JS-Slash-Runner）的新建全局脚本中并启用即可，后续支持面板顶栏刷新键一键远程热更新。

## 全局接口

* `window.STRequestInspector.open({ select: 'preview' | 'latest', mode?: 'structure' | 'compare' | 'payload' })`
* `window.STRequestInspector.close()`
* `window.STRequestInspector.checkUpdate()`
