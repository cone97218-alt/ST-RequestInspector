export const SCRIPT_ID = 'st-request-inspector';
export const RUNTIME_KEY = Symbol.for('st-request-inspector-runtime');
export const STYLE_ID = 'st-ri-style';
export const ROOT_ID = 'st-ri-overlay';

export const REPO_OWNER = 'cone97218-alt';
export const REPO_NAME = 'ST-RequestInspector';
export const BRANCH = 'main';
export const BUNDLE_PATH = 'dist/st-request-inspector.bundle.js';
export const VERSION_PATH = 'dist/version.json';

export const IDB_NAME = 'st_ri_store_db';
export const IDB_STORE = 'kv';
export const PREFS_KEY = 'prefs_v1';
export const LS_PREFS_KEY = 'st_ri_prefs_v1';

export const LOADER_IDB_NAME = 'st_ri_loader_db';
export const LOADER_IDB_STORE = 'kv';
export const LOADER_KEY_CODE = 'loader_bundle_code';
export const LOADER_KEY_HASH = 'loader_bundle_hash';
export const LOADER_LS_HASH_KEY = 'st_ri_loader_hash';

export const THEMES = [
  { id: 'smart', name: '酒馆自适应', desc: '跟随当前酒馆主题配色', dot: 'linear-gradient(135deg,#6b7280,#d97706)' },
  { id: 'kindle', name: 'Kindle 墨水屏', desc: '电子纸柔灰 · 极简护眼', dot: 'linear-gradient(135deg,#e9e7e0,#3f3f3c)' },
  { id: 'morandi-sage', name: '莫兰迪 · 灰绿', desc: '低饱和雾绿 · 温柔克制', dot: 'linear-gradient(135deg,#dce2d7,#5f7363)' },
  { id: 'morandi-rose', name: '莫兰迪 · 烟粉', desc: '干枯玫瑰雾 · 温润雅致', dot: 'linear-gradient(135deg,#ebdcdc,#9c666a)' },
  { id: 'morandi-blue', name: '莫兰迪 · 雾蓝', desc: '青黛灰蓝 · 沉静高级', dot: 'linear-gradient(135deg,#dce3ec,#526d82)' },
  { id: 'editorial', name: '极简纸墨', desc: '杂志浅白 · 清爽高对比', dot: 'linear-gradient(135deg,#faf9f6,#2563eb)' },
  { id: 'parchment', name: '暖雾羊皮纸', desc: '护眼米棕 · 长文阅读', dot: 'linear-gradient(135deg,#f4efe6,#b45309)' },
  { id: 'matcha', name: '京都抹茶和纸', desc: '温润竹青 · 自然清新', dot: 'linear-gradient(135deg,#e8eee2,#4a6b48)' },
  { id: 'obsidian', name: '午夜曜石', desc: '深邃暗夜 · 柔光玻璃', dot: 'linear-gradient(135deg,#11141c,#818cf8)' },
  { id: 'nordic', name: '静谧极光', desc: '北欧蓝灰 · 冷冽通透', dot: 'linear-gradient(135deg,#1c2433,#38bdf8)' },
  { id: 'espresso', name: '焦糖拿铁暗夜', desc: '暖黑咖啡 · 温润不刺眼', dot: 'linear-gradient(135deg,#231d19,#d49a6a)' },
  { id: 'plum-night', name: '暮色梅子暗夜', desc: '浆果深紫 · 柔和氛围', dot: 'linear-gradient(135deg,#211c2a,#c084fc)' },
];

export const ROLE_META = {
  system: { label: '系统指令', short: '系统', tone: 'system', icon: 'fa-compass' },
  developer: { label: '系统指令', short: '系统', tone: 'system', icon: 'fa-compass' },
  user: { label: '用户输入', short: '用户', tone: 'user', icon: 'fa-user' },
  assistant: { label: '助手回复', short: '助手', tone: 'assistant', icon: 'fa-feather-pointed' },
  model: { label: '助手回复', short: '助手', tone: 'assistant', icon: 'fa-feather-pointed' },
  tool: { label: '工具交互', short: '工具', tone: 'tool', icon: 'fa-wrench' },
  function: { label: '工具交互', short: '工具', tone: 'tool', icon: 'fa-wrench' },
};

export const PARAM_LABELS = {
  model: { label: '模型', tip: '本次调用的大语言模型标识' },
  temperature: { label: '采样温度', tip: '越高越有创意与随机性，越低越稳定严谨' },
  max_tokens: { label: '回复上限', tip: '单次回复最多生成的 Token 数量' },
  max_completion_tokens: { label: '回复上限', tip: '单次回复（含思考）最多生成的 Token 数量' },
  max_output_tokens: { label: '回复上限', tip: '单次输出最多生成的 Token 数量' },
  top_p: { label: '核采样 Top-P', tip: '仅从累计概率前 P 的候选词中抽样' },
  top_k: { label: 'Top-K 采样', tip: '每步仅从概率最高的前 K 个词中抽样' },
  min_p: { label: 'Min-P 过滤', tip: '过滤概率低于最高值一定比例的冷门词' },
  frequency_penalty: { label: '频率惩罚', tip: '正值降低重复用词，负值鼓励复用' },
  presence_penalty: { label: '存在惩罚', tip: '正值鼓励引入新话题与新词汇' },
  repetition_penalty: { label: '重复惩罚', tip: '大于 1 时抑制重复句式' },
  stream: { label: '流式输出', tip: '开启后逐字实时吐出，关闭则整段返回' },
  reasoning_effort: { label: '思考强度', tip: '控制模型深度思考的投入程度' },
  reasoning: { label: '思考配置', tip: '模型推理过程相关设置' },
  thinking: { label: '深度思考', tip: '开启或设定思考预算（Token 数）' },
  stop: { label: '停止词', tip: '生成遇到这些词时立即停止' },
  stop_sequences: { label: '停止词', tip: '生成遇到这些词时立即停止' },
  seed: { label: '随机种子', tip: '固定种子可让相同输入尽量产生一致结果' },
  n: { label: '候选数量', tip: '一次生成的回复版本数' },
  tool_choice: { label: '工具调用策略', tip: '控制模型是否自动或强制调用工具' },
  parallel_tool_calls: { label: '并行调用工具', tip: '允许模型在同一回合同时调用多个工具' },
  response_format: { label: '输出格式', tip: '约束模型返回 JSON 或特定结构' },
  service_tier: { label: '服务档位', tip: 'API 服务优先级或计费档位' },
  include_reasoning: { label: '返回思考', tip: '是否在响应中包含模型推理过程' },
  prompt_cache_key: { label: '缓存键', tip: '用于命中服务端上下文缓存的标识' },
};

export const EXTENSION_SOURCE_NAMES = {
  '1_memory': '剧情摘要',
  '2_floating_prompt': '作者附言',
  '3_vectors': '向量记忆',
  '4_vectors_data_bank': '资料库',
  chromadb: '智能上下文',
  PERSONA_DESCRIPTION: '用户人设',
};

export const EXTENSION_SOURCE_PREFIXES = [
  ['customDepthWI', '世界书'],
  ['DEPTH_PROMPT', '角色附言'],
];

export const FINISH_REASON_LABELS = {
  stop: '正常完成',
  end_turn: '正常完成',
  length: '达到长度上限',
  max_tokens: '达到长度上限',
  MAX_TOKENS: '达到长度上限',
  STOP: '正常完成',
  tool_calls: '调用工具',
  tool_use: '调用工具',
  content_filter: '触发安全过滤',
  SAFETY: '触发安全过滤',
  RECITATION: '触发引用限制',
};

export const CATEGORY_META = {
  preset: { label: '预设与规则', color: 'var(--ri-cat-preset)' },
  world: { label: '世界书与扩展', color: 'var(--ri-cat-world)' },
  chat: { label: '聊天记录', color: 'var(--ri-cat-chat)' },
  other: { label: '其他内容', color: 'var(--ri-cat-other)' },
};
