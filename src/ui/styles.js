export const STYLES_CSS = `
/* === ST-RequestInspector Multi-Theme Design System === */
#st-ri-overlay {
  position: fixed !important;
  inset: 0 !important;
  width: 100vw !important;
  height: 100dvh !important;
  z-index: 2147483000 !important;
  display: flex !important;
  align-items: center;
  justify-content: center;
  padding: 18px;
  box-sizing: border-box;
  opacity: 0;
  pointer-events: none;
  transition: opacity 160ms ease;
  font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", "PingFang SC", "Hiragino Sans GB", "Microsoft YaHei", sans-serif;
  -webkit-font-smoothing: antialiased;
  color: var(--ri-text);
  background: var(--ri-backdrop);
  backdrop-filter: blur(8px);
  -webkit-backdrop-filter: blur(8px);
}

#st-ri-overlay.is-open {
  opacity: 1;
  pointer-events: auto;
}

#st-ri-overlay *,
#st-ri-overlay *::before,
#st-ri-overlay *::after {
  box-sizing: border-box;
}

/* 强力免疫酒馆及第三方主题的全局 button 样式污染 */
#st-ri-overlay button {
  margin: 0 !important;
  width: auto !important;
  height: auto !important;
  min-width: 0 !important;
  min-height: 0 !important;
  max-width: none !important;
  box-shadow: none;
  text-shadow: none !important;
  letter-spacing: normal !important;
  text-transform: none !important;
  line-height: 1.25 !important;
}

#st-ri-overlay i.fa-regular {
  font-family: "Font Awesome 6 Free" !important;
  font-weight: 400 !important;
}

/* --- Theme 1: 酒馆自适应 (SmartTheme) --- */
#st-ri-overlay[data-ri-theme="smart"] {
  --ri-backdrop: rgba(8, 10, 14, 0.56);
  --ri-bg: rgb(from var(--SmartThemeChatTintColor, #1a1d24) r g b / 0.96);
  --ri-surface: color-mix(in srgb, var(--SmartThemeBodyColor, #e5e7eb) 6%, var(--ri-bg));
  --ri-surface-2: color-mix(in srgb, var(--SmartThemeBodyColor, #e5e7eb) 10%, var(--ri-bg));
  --ri-surface-hover: color-mix(in srgb, var(--SmartThemeBodyColor, #e5e7eb) 14%, var(--ri-bg));
  --ri-border: color-mix(in srgb, var(--SmartThemeBorderColor, #4b5563) 55%, transparent);
  --ri-border-strong: color-mix(in srgb, var(--SmartThemeBorderColor, #6b7280) 85%, transparent);
  --ri-text: var(--SmartThemeBodyColor, #e8ecf2);
  --ri-text-sub: color-mix(in srgb, var(--SmartThemeBodyColor, #e8ecf2) 74%, transparent);
  --ri-text-dim: color-mix(in srgb, var(--SmartThemeBodyColor, #e8ecf2) 52%, transparent);
  --ri-accent: var(--SmartThemeQuoteColor, #60a5fa);
  --ri-accent-soft: color-mix(in srgb, var(--ri-accent) 16%, transparent);
  --ri-accent-text: var(--ri-accent);
  --ri-shadow: 0 24px 60px rgba(0, 0, 0, 0.42);
  --ri-code-bg: color-mix(in srgb, var(--ri-bg) 72%, #000 28%);
  --ri-role-system: #8b5cf6;
  --ri-role-user: #3b82f6;
  --ri-role-assistant: #10b981;
  --ri-role-tool: #f59e0b;
  --ri-cat-preset: #8b5cf6;
  --ri-cat-world: #f59e0b;
  --ri-cat-chat: #3b82f6;
  --ri-cat-other: #64748b;
  --ri-add: #22c55e;
  --ri-add-bg: rgba(34, 197, 94, 0.14);
  --ri-del: #ef4444;
  --ri-del-bg: rgba(239, 68, 68, 0.14);
  --ri-mod: #f59e0b;
  --ri-mod-bg: rgba(245, 158, 11, 0.14);
  --ri-mark-bg: rgba(250, 204, 21, 0.32);
}

/* --- Theme 2: 极简纸墨 (Editorial Light) --- */
#st-ri-overlay[data-ri-theme="editorial"] {
  --ri-backdrop: rgba(15, 23, 42, 0.36);
  --ri-bg: #f8f7f4;
  --ri-surface: #ffffff;
  --ri-surface-2: #f1f0ec;
  --ri-surface-hover: #eae8e2;
  --ri-border: rgba(15, 23, 42, 0.09);
  --ri-border-strong: rgba(15, 23, 42, 0.18);
  --ri-text: #18181b;
  --ri-text-sub: #475569;
  --ri-text-dim: #71717a;
  --ri-accent: #2563eb;
  --ri-accent-soft: rgba(37, 99, 235, 0.1);
  --ri-accent-text: #1d4ed8;
  --ri-shadow: 0 24px 64px rgba(15, 23, 42, 0.18), 0 1px 3px rgba(15, 23, 42, 0.08);
  --ri-code-bg: #f4f3ef;
  --ri-role-system: #7c3aed;
  --ri-role-user: #2563eb;
  --ri-role-assistant: #059669;
  --ri-role-tool: #d97706;
  --ri-cat-preset: #7c3aed;
  --ri-cat-world: #d97706;
  --ri-cat-chat: #2563eb;
  --ri-cat-other: #94a3b8;
  --ri-add: #15803d;
  --ri-add-bg: rgba(22, 163, 74, 0.12);
  --ri-del: #b91c1c;
  --ri-del-bg: rgba(220, 38, 38, 0.11);
  --ri-mod: #b45309;
  --ri-mod-bg: rgba(217, 119, 6, 0.12);
  --ri-mark-bg: rgba(250, 204, 21, 0.48);
}

/* --- Theme 3: 午夜曜石 (Obsidian Dark) --- */
#st-ri-overlay[data-ri-theme="obsidian"] {
  --ri-backdrop: rgba(3, 5, 10, 0.72);
  --ri-bg: #0e1118;
  --ri-surface: #151924;
  --ri-surface-2: #1c2231;
  --ri-surface-hover: #232a3d;
  --ri-border: rgba(148, 163, 184, 0.12);
  --ri-border-strong: rgba(148, 163, 184, 0.24);
  --ri-text: #eef2f8;
  --ri-text-sub: #a8b3c7;
  --ri-text-dim: #6c7890;
  --ri-accent: #818cf8;
  --ri-accent-soft: rgba(129, 140, 248, 0.16);
  --ri-accent-text: #a5b4fc;
  --ri-shadow: 0 28px 72px rgba(0, 0, 0, 0.62);
  --ri-code-bg: #0a0d13;
  --ri-role-system: #a78bfa;
  --ri-role-user: #60a5fa;
  --ri-role-assistant: #34d399;
  --ri-role-tool: #fbbf24;
  --ri-cat-preset: #a78bfa;
  --ri-cat-world: #fbbf24;
  --ri-cat-chat: #60a5fa;
  --ri-cat-other: #64748b;
  --ri-add: #4ade80;
  --ri-add-bg: rgba(74, 222, 128, 0.14);
  --ri-del: #f87171;
  --ri-del-bg: rgba(248, 113, 113, 0.14);
  --ri-mod: #fbbf24;
  --ri-mod-bg: rgba(251, 191, 36, 0.14);
  --ri-mark-bg: rgba(250, 204, 21, 0.28);
}

/* --- Theme 4: 暖雾羊皮纸 (Parchment) --- */
#st-ri-overlay[data-ri-theme="parchment"] {
  --ri-backdrop: rgba(38, 28, 18, 0.42);
  --ri-bg: #f3ede2;
  --ri-surface: #fbf8f1;
  --ri-surface-2: #eae1d2;
  --ri-surface-hover: #e2d6c3;
  --ri-border: rgba(101, 74, 42, 0.14);
  --ri-border-strong: rgba(101, 74, 42, 0.26);
  --ri-text: #2e241b;
  --ri-text-sub: #5c4b3b;
  --ri-text-dim: #8a7763;
  --ri-accent: #b45309;
  --ri-accent-soft: rgba(180, 83, 9, 0.12);
  --ri-accent-text: #92400e;
  --ri-shadow: 0 24px 60px rgba(46, 36, 27, 0.24);
  --ri-code-bg: #efe7d8;
  --ri-role-system: #7c3aed;
  --ri-role-user: #2563eb;
  --ri-role-assistant: #2f7d57;
  --ri-role-tool: #b45309;
  --ri-cat-preset: #8b5cf6;
  --ri-cat-world: #c26d18;
  --ri-cat-chat: #3b719f;
  --ri-cat-other: #8a7763;
  --ri-add: #2b7a4b;
  --ri-add-bg: rgba(43, 122, 75, 0.13);
  --ri-del: #b53a2d;
  --ri-del-bg: rgba(181, 58, 45, 0.12);
  --ri-mod: #b45309;
  --ri-mod-bg: rgba(180, 83, 9, 0.13);
  --ri-mark-bg: rgba(234, 179, 8, 0.36);
}

/* --- Theme 5: 静谧极光 (Nordic Slate) --- */
#st-ri-overlay[data-ri-theme="nordic"] {
  --ri-backdrop: rgba(10, 15, 24, 0.66);
  --ri-bg: #171e2b;
  --ri-surface: #1f293a;
  --ri-surface-2: #273449;
  --ri-surface-hover: #30405a;
  --ri-border: rgba(148, 180, 214, 0.14);
  --ri-border-strong: rgba(148, 180, 214, 0.28);
  --ri-text: #e6eef8;
  --ri-text-sub: #a9bfd6;
  --ri-text-dim: #738aa6;
  --ri-accent: #38bdf8;
  --ri-accent-soft: rgba(56, 189, 248, 0.15);
  --ri-accent-text: #7dd3fc;
  --ri-shadow: 0 28px 70px rgba(7, 12, 20, 0.56);
  --ri-code-bg: #121824;
  --ri-role-system: #c084fc;
  --ri-role-user: #38bdf8;
  --ri-role-assistant: #2dd4bf;
  --ri-role-tool: #fbbf24;
  --ri-cat-preset: #c084fc;
  --ri-cat-world: #fbbf24;
  --ri-cat-chat: #38bdf8;
  --ri-cat-other: #64748b;
  --ri-add: #2dd4bf;
  --ri-add-bg: rgba(45, 212, 191, 0.14);
  --ri-del: #fb7185;
  --ri-del-bg: rgba(251, 113, 133, 0.14);
  --ri-mod: #fbbf24;
  --ri-mod-bg: rgba(251, 191, 36, 0.14);
  --ri-mark-bg: rgba(56, 189, 248, 0.3);
}

/* --- Theme 6: Kindle 墨水屏 (E-Ink Paper) --- */
#st-ri-overlay[data-ri-theme="kindle"] {
  --ri-backdrop: rgba(28, 28, 26, 0.42);
  --ri-bg: #e9e7e0;
  --ri-surface: #f2f0ea;
  --ri-surface-2: #dfddd5;
  --ri-surface-hover: #d5d2c8;
  --ri-border: rgba(28, 28, 26, 0.14);
  --ri-border-strong: rgba(28, 28, 26, 0.28);
  --ri-text: #1c1c1a;
  --ri-text-sub: #444440;
  --ri-text-dim: #6e6e68;
  --ri-accent: #2c2c29;
  --ri-accent-soft: rgba(28, 28, 26, 0.1);
  --ri-accent-text: #1c1c1a;
  --ri-shadow: 0 22px 54px rgba(28, 28, 26, 0.22);
  --ri-code-bg: #e3e1d9;
  --ri-role-system: #4a4a45;
  --ri-role-user: #2c2c29;
  --ri-role-assistant: #5c5c55;
  --ri-role-tool: #75756c;
  --ri-cat-preset: #3c3c38;
  --ri-cat-world: #696960;
  --ri-cat-chat: #8c8c82;
  --ri-cat-other: #b0b0a6;
  --ri-add: #2e5e3e;
  --ri-add-bg: rgba(46, 94, 62, 0.12);
  --ri-del: #8a3028;
  --ri-del-bg: rgba(138, 48, 40, 0.11);
  --ri-mod: #7a5a1e;
  --ri-mod-bg: rgba(122, 90, 30, 0.12);
  --ri-mark-bg: rgba(190, 175, 110, 0.42);
}

/* --- Theme 7: 莫兰迪 · 灰绿 (Morandi Sage) --- */
#st-ri-overlay[data-ri-theme="morandi-sage"] {
  --ri-backdrop: rgba(34, 42, 36, 0.38);
  --ri-bg: #ecefe9;
  --ri-surface: #f6f8f4;
  --ri-surface-2: #e1e6dd;
  --ri-surface-hover: #d7ded2;
  --ri-border: rgba(74, 92, 78, 0.14);
  --ri-border-strong: rgba(74, 92, 78, 0.26);
  --ri-text: #2c352e;
  --ri-text-sub: #526155;
  --ri-text-dim: #7b8a7e;
  --ri-accent: #5f7363;
  --ri-accent-soft: rgba(95, 115, 99, 0.14);
  --ri-accent-text: #46594a;
  --ri-shadow: 0 24px 58px rgba(44, 53, 46, 0.2);
  --ri-code-bg: #e5eae1;
  --ri-role-system: #7c758a;
  --ri-role-user: #5f788a;
  --ri-role-assistant: #5f7363;
  --ri-role-tool: #9c8265;
  --ri-cat-preset: #80788f;
  --ri-cat-world: #a68b6c;
  --ri-cat-chat: #647f91;
  --ri-cat-other: #8f9991;
  --ri-add: #4b7358;
  --ri-add-bg: rgba(75, 115, 88, 0.13);
  --ri-del: #9e5858;
  --ri-del-bg: rgba(158, 88, 88, 0.12);
  --ri-mod: #96774c;
  --ri-mod-bg: rgba(150, 119, 76, 0.13);
  --ri-mark-bg: rgba(196, 179, 120, 0.38);
}

/* --- Theme 8: 莫兰迪 · 烟粉 (Morandi Dusty Rose) --- */
#st-ri-overlay[data-ri-theme="morandi-rose"] {
  --ri-backdrop: rgba(48, 34, 36, 0.38);
  --ri-bg: #f3eceb;
  --ri-surface: #faf6f5;
  --ri-surface-2: #e9dedc;
  --ri-surface-hover: #dfd2cf;
  --ri-border: rgba(115, 80, 84, 0.14);
  --ri-border-strong: rgba(115, 80, 84, 0.25);
  --ri-text: #382a2c;
  --ri-text-sub: #665154;
  --ri-text-dim: #8f7a7d;
  --ri-accent: #9c666a;
  --ri-accent-soft: rgba(156, 102, 106, 0.14);
  --ri-accent-text: #804d51;
  --ri-shadow: 0 24px 58px rgba(56, 42, 44, 0.2);
  --ri-code-bg: #ede3e1;
  --ri-role-system: #8a728c;
  --ri-role-user: #708294;
  --ri-role-assistant: #9c666a;
  --ri-role-tool: #a68468;
  --ri-cat-preset: #8c728e;
  --ri-cat-world: #ad8b6e;
  --ri-cat-chat: #708294;
  --ri-cat-other: #9c8c8e;
  --ri-add: #537a62;
  --ri-add-bg: rgba(83, 122, 98, 0.13);
  --ri-del: #a85258;
  --ri-del-bg: rgba(168, 82, 88, 0.12);
  --ri-mod: #9e7950;
  --ri-mod-bg: rgba(158, 121, 80, 0.13);
  --ri-mark-bg: rgba(214, 174, 134, 0.4);
}

/* --- Theme 9: 莫兰迪 · 雾蓝 (Morandi Slate Blue) --- */
#st-ri-overlay[data-ri-theme="morandi-blue"] {
  --ri-backdrop: rgba(28, 38, 48, 0.38);
  --ri-bg: #eaedf2;
  --ri-surface: #f5f7fa;
  --ri-surface-2: #dde2ea;
  --ri-surface-hover: #d1d8e3;
  --ri-border: rgba(65, 86, 108, 0.14);
  --ri-border-strong: rgba(65, 86, 108, 0.26);
  --ri-text: #25303b;
  --ri-text-sub: #4c5d6e;
  --ri-text-dim: #778899;
  --ri-accent: #526d82;
  --ri-accent-soft: rgba(82, 109, 130, 0.14);
  --ri-accent-text: #3b5468;
  --ri-shadow: 0 24px 58px rgba(37, 48, 59, 0.2);
  --ri-code-bg: #e2e6ee;
  --ri-role-system: #757294;
  --ri-role-user: #526d82;
  --ri-role-assistant: #547a74;
  --ri-role-tool: #968063;
  --ri-cat-preset: #757294;
  --ri-cat-world: #9e8668;
  --ri-cat-chat: #526d82;
  --ri-cat-other: #8794a1;
  --ri-add: #457566;
  --ri-add-bg: rgba(69, 117, 102, 0.13);
  --ri-del: #9e545c;
  --ri-del-bg: rgba(158, 84, 92, 0.12);
  --ri-mod: #94764a;
  --ri-mod-bg: rgba(148, 118, 74, 0.13);
  --ri-mark-bg: rgba(168, 192, 214, 0.42);
}

/* --- Theme 10: 京都抹茶和纸 (Kyoto Matcha) --- */
#st-ri-overlay[data-ri-theme="matcha"] {
  --ri-backdrop: rgba(30, 42, 30, 0.4);
  --ri-bg: #f1f3ec;
  --ri-surface: #f9faf6;
  --ri-surface-2: #e5e9dc;
  --ri-surface-hover: #dbe1cf;
  --ri-border: rgba(74, 107, 72, 0.15);
  --ri-border-strong: rgba(74, 107, 72, 0.28);
  --ri-text: #253024;
  --ri-text-sub: #4c5e4a;
  --ri-text-dim: #768874;
  --ri-accent: #4a6b48;
  --ri-accent-soft: rgba(74, 107, 72, 0.13);
  --ri-accent-text: #375435;
  --ri-shadow: 0 24px 58px rgba(37, 48, 36, 0.2);
  --ri-code-bg: #e9ede2;
  --ri-role-system: #6e6a8f;
  --ri-role-user: #497187;
  --ri-role-assistant: #4a6b48;
  --ri-role-tool: #a67642;
  --ri-cat-preset: #6e6a8f;
  --ri-cat-world: #a67642;
  --ri-cat-chat: #497187;
  --ri-cat-other: #8a9486;
  --ri-add: #3d7548;
  --ri-add-bg: rgba(61, 117, 72, 0.13);
  --ri-del: #a64b42;
  --ri-del-bg: rgba(166, 75, 66, 0.12);
  --ri-mod: #9c7232;
  --ri-mod-bg: rgba(156, 114, 50, 0.13);
  --ri-mark-bg: rgba(196, 206, 128, 0.45);
}

/* --- Theme 11: 焦糖拿铁暗夜 (Espresso Dark) --- */
#st-ri-overlay[data-ri-theme="espresso"] {
  --ri-backdrop: rgba(12, 9, 7, 0.72);
  --ri-bg: #191512;
  --ri-surface: #231d19;
  --ri-surface-2: #2d2520;
  --ri-surface-hover: #382e28;
  --ri-border: rgba(212, 168, 130, 0.13);
  --ri-border-strong: rgba(212, 168, 130, 0.26);
  --ri-text: #f2e9e1;
  --ri-text-sub: #c4b3a3;
  --ri-text-dim: #8c7a6b;
  --ri-accent: #d49a6a;
  --ri-accent-soft: rgba(212, 154, 106, 0.16);
  --ri-accent-text: #e6b58a;
  --ri-shadow: 0 28px 72px rgba(0, 0, 0, 0.62);
  --ri-code-bg: #13100d;
  --ri-role-system: #c49cd4;
  --ri-role-user: #7eb0d5;
  --ri-role-assistant: #7cc49b;
  --ri-role-tool: #e0aa68;
  --ri-cat-preset: #c49cd4;
  --ri-cat-world: #e0aa68;
  --ri-cat-chat: #7eb0d5;
  --ri-cat-other: #8c7a6b;
  --ri-add: #7cc49b;
  --ri-add-bg: rgba(124, 196, 155, 0.14);
  --ri-del: #e07b72;
  --ri-del-bg: rgba(224, 123, 114, 0.14);
  --ri-mod: #e0aa68;
  --ri-mod-bg: rgba(224, 170, 104, 0.14);
  --ri-mark-bg: rgba(212, 154, 106, 0.32);
}

/* --- Theme 12: 暮色梅子暗夜 (Plum Twilight) --- */
#st-ri-overlay[data-ri-theme="plum-night"] {
  --ri-backdrop: rgba(12, 8, 18, 0.72);
  --ri-bg: #17131d;
  --ri-surface: #211c2a;
  --ri-surface-2: #2b2436;
  --ri-surface-hover: #362e44;
  --ri-border: rgba(196, 168, 224, 0.14);
  --ri-border-strong: rgba(196, 168, 224, 0.26);
  --ri-text: #f0ebf7;
  --ri-text-sub: #bfb3cf;
  --ri-text-dim: #847799;
  --ri-accent: #c084fc;
  --ri-accent-soft: rgba(192, 132, 252, 0.16);
  --ri-accent-text: #d8b4fe;
  --ri-shadow: 0 28px 72px rgba(8, 5, 14, 0.62);
  --ri-code-bg: #110e17;
  --ri-role-system: #d8b4fe;
  --ri-role-user: #7dd3fc;
  --ri-role-assistant: #6ee7b7;
  --ri-role-tool: #fcd34d;
  --ri-cat-preset: #d8b4fe;
  --ri-cat-world: #fcd34d;
  --ri-cat-chat: #7dd3fc;
  --ri-cat-other: #847799;
  --ri-add: #6ee7b7;
  --ri-add-bg: rgba(110, 231, 183, 0.14);
  --ri-del: #fda4af;
  --ri-del-bg: rgba(253, 164, 175, 0.14);
  --ri-mod: #fcd34d;
  --ri-mod-bg: rgba(252, 211, 77, 0.14);
  --ri-mark-bg: rgba(192, 132, 252, 0.32);
}

/* --- Main Shell --- */
.ri-shell {
  width: min(1160px, 100%);
  height: min(880px, 100%);
  display: flex;
  flex-direction: column;
  background: var(--ri-bg);
  border: 1px solid var(--ri-border-strong);
  border-radius: 18px;
  box-shadow: var(--ri-shadow);
  overflow: hidden;
  transform: translateY(10px) scale(0.985);
  transition: transform 180ms cubic-bezier(0.2, 0.8, 0.2, 1);
}

#st-ri-overlay.is-open .ri-shell {
  transform: translateY(0) scale(1);
}

/* --- Top Header --- */
.ri-header {
  flex-shrink: 0;
  display: flex;
  flex-direction: column;
  gap: 8px;
  padding: 11px 16px 10px;
  background: var(--ri-surface);
  border-bottom: 1px solid var(--ri-border);
}

.ri-header-row {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  flex-wrap: nowrap;
  min-height: 32px;
}

.ri-brand {
  display: flex;
  align-items: center;
  gap: 8px;
  min-width: 0;
  flex: 1;
  overflow: hidden;
}

.ri-brand-icon {
  width: 28px;
  height: 28px;
  border-radius: 8px;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  background: var(--ri-accent-soft);
  color: var(--ri-accent-text);
  font-size: 13px;
  flex-shrink: 0;
}

.ri-brand-title {
  font-size: 14.5px;
  font-weight: 700;
  letter-spacing: 0.01em;
  color: var(--ri-text);
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.ri-actions {
  display: flex;
  align-items: center;
  gap: 10px;
  flex-shrink: 0;
  flex-wrap: nowrap;
}

/* --- Segmented Controls & Selects --- */
.ri-controls {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  flex-wrap: nowrap;
}

.ri-seg-group {
  display: inline-flex;
  align-items: center;
  background: var(--ri-surface-2);
  border: 1px solid var(--ri-border);
  border-radius: 10px;
  padding: 3px;
  gap: 2px;
  min-width: 0;
}

.ri-seg-group.is-request {
  flex: 1 1 auto;
  max-width: 440px;
}

.ri-seg-group.is-modes {
  flex: 0 0 auto;
}

.ri-seg-btn {
  appearance: none;
  border: none !important;
  background: transparent;
  color: var(--ri-text-sub);
  font-size: 12.5px !important;
  font-weight: 500;
  padding: 5px 11px !important;
  border-radius: 7px;
  cursor: pointer;
  display: inline-flex !important;
  align-items: center;
  justify-content: center;
  gap: 5px;
  transition: background 140ms ease, color 140ms ease;
  white-space: nowrap !important;
  flex-shrink: 0;
}

.ri-seg-btn:hover {
  color: var(--ri-text);
  background: var(--ri-surface-hover);
}

.ri-seg-btn.is-active {
  background: var(--ri-surface);
  color: var(--ri-accent-text);
  font-weight: 600;
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.12);
}

.ri-select {
  appearance: none;
  border: none;
  background: transparent;
  color: var(--ri-text-sub);
  font-size: 12.5px;
  font-weight: 500;
  padding: 5px 28px 5px 10px !important;
  border-radius: 7px;
  cursor: pointer;
  min-width: 0;
  width: 0;
  flex: 1 1 0;
  max-width: 100%;
  text-overflow: ellipsis;
  white-space: nowrap;
  overflow: hidden;
  background-image: linear-gradient(45deg, transparent 50%, var(--ri-text-dim) 50%),
                    linear-gradient(135deg, var(--ri-text-dim) 50%, transparent 50%);
  background-position: calc(100% - 12px) 52%, calc(100% - 7px) 52%;
  background-size: 5px 5px, 5px 5px;
  background-repeat: no-repeat;
}

.ri-select.is-active {
  background-color: var(--ri-surface);
  color: var(--ri-accent-text);
  font-weight: 600;
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.12);
}

.ri-select option {
  background: var(--ri-surface);
  color: var(--ri-text);
}

.ri-icon-btn {
  appearance: none;
  border: none !important;
  background: transparent;
  color: var(--ri-text-sub);
  height: 34px !important;
  width: 34px !important;
  padding: 0 !important;
  border-radius: 9px;
  cursor: pointer;
  display: inline-flex !important;
  align-items: center;
  justify-content: center;
  font-size: 14.5px !important;
  flex-shrink: 0;
  white-space: nowrap !important;
  transition: background 140ms ease, color 140ms ease;
}

.ri-icon-btn:hover {
  background: var(--ri-surface-hover);
  color: var(--ri-text);
}

.ri-icon-btn.is-active {
  background: var(--ri-accent-soft);
  color: var(--ri-accent-text);
}

.ri-icon-btn.is-close:hover {
  background: var(--ri-del-bg);
  color: var(--ri-del);
}

/* --- Sub-drawer (Search / Theme / More) --- */
.ri-subbar {
  display: none;
  padding: 10px 18px;
  background: var(--ri-surface-2);
  border-bottom: 1px solid var(--ri-border);
  flex-shrink: 0;
}

.ri-subbar.is-open {
  display: block;
}

.ri-search-wrap {
  display: flex;
  align-items: center;
  gap: 8px;
  background: var(--ri-surface);
  border: 1px solid var(--ri-border-strong);
  border-radius: 10px;
  padding: 0 12px;
}

.ri-search-wrap i {
  color: var(--ri-text-dim);
  font-size: 13px;
}

.ri-search-input {
  flex: 1;
  border: none !important;
  background: transparent !important;
  color: var(--ri-text) !important;
  font-size: 13px !important;
  padding: 8px 0 !important;
  outline: none !important;
  box-shadow: none !important;
}

.ri-theme-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(168px, 1fr));
  gap: 8px;
  max-height: 280px;
  overflow-y: auto;
  padding-right: 2px;
}

.ri-theme-card {
  appearance: none;
  border: 1px solid var(--ri-border);
  background: var(--ri-surface);
  color: var(--ri-text);
  border-radius: 11px;
  padding: 10px 12px;
  display: flex;
  align-items: center;
  gap: 10px;
  text-align: left;
  cursor: pointer;
  transition: border-color 140ms ease, background 140ms ease, transform 120ms ease;
}

.ri-theme-card:hover {
  border-color: var(--ri-border-strong);
  background: var(--ri-surface-hover);
}

.ri-theme-card.is-active {
  border-color: var(--ri-accent);
  background: var(--ri-accent-soft);
}

.ri-theme-dot {
  width: 24px;
  height: 24px;
  border-radius: 50%;
  flex-shrink: 0;
  border: 2px solid rgba(255, 255, 255, 0.25);
  box-shadow: 0 2px 6px rgba(0, 0, 0, 0.18);
}

.ri-theme-name {
  font-size: 12.5px;
  font-weight: 600;
  line-height: 1.3;
}

.ri-theme-desc {
  font-size: 11px;
  color: var(--ri-text-dim);
  margin-top: 2px;
}

.ri-more-grid {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
}

.ri-more-group {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 8px;
}

.ri-pill-btn {
  appearance: none;
  border: 1px solid var(--ri-border-strong) !important;
  background: var(--ri-surface);
  color: var(--ri-text);
  font-size: 12px !important;
  font-weight: 500;
  padding: 6px 11px !important;
  border-radius: 8px;
  cursor: pointer;
  display: inline-flex !important;
  align-items: center;
  gap: 5px;
  white-space: nowrap !important;
  flex-shrink: 0;
  transition: background 140ms ease, border-color 140ms ease;
}

.ri-pill-btn:hover {
  background: var(--ri-surface-hover);
  border-color: var(--ri-accent);
  color: var(--ri-accent-text);
}

.ri-keep-box {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  font-size: 12px;
  color: var(--ri-text-sub);
}

.ri-keep-input {
  width: 64px !important;
  padding: 5px 8px !important;
  border-radius: 7px !important;
  border: 1px solid var(--ri-border-strong) !important;
  background: var(--ri-surface) !important;
  color: var(--ri-text) !important;
  font-size: 12px !important;
  text-align: center;
}

/* --- Scroll Body --- */
.ri-body {
  flex: 1;
  min-height: 0;
  overflow-y: auto;
  overflow-x: hidden;
  padding: 16px 18px 28px;
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.ri-body > * {
  flex-shrink: 0 !important;
  min-width: 0;
  max-width: 100%;
}

#st-ri-overlay[data-ri-scrollbar="hidden"] .ri-body {
  scrollbar-width: none !important;
}
#st-ri-overlay[data-ri-scrollbar="hidden"] .ri-body::-webkit-scrollbar {
  display: none !important;
}

/* --- Summary Dashboard Card --- */
.ri-hero {
  background: var(--ri-surface);
  border: 1px solid var(--ri-border);
  border-radius: 14px;
  padding: 14px 16px;
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.ri-hero-top {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 8px;
  flex-wrap: nowrap;
}

.ri-hero-badges {
  flex: 1 1 auto;
  min-width: 0;
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 6px;
}

.ri-badge {
  display: inline-flex;
  align-items: center;
  gap: 5px;
  padding: 3px 9px;
  border-radius: 999px;
  font-size: 11.5px;
  font-weight: 600;
  background: var(--ri-surface-2);
  color: var(--ri-text-sub);
  border: 1px solid var(--ri-border);
}

.ri-badge.is-accent {
  background: var(--ri-accent-soft);
  color: var(--ri-accent-text);
  border-color: transparent;
}

.ri-badge.is-ok {
  background: var(--ri-add-bg);
  color: var(--ri-add);
  border-color: transparent;
}

.ri-badge.is-err {
  background: var(--ri-del-bg);
  color: var(--ri-del);
  border-color: transparent;
}

.ri-badge.is-warn {
  background: var(--ri-mod-bg);
  color: var(--ri-mod);
  border-color: transparent;
}

.ri-hero-tools {
  display: flex;
  align-items: center;
  gap: 4px;
  flex-shrink: 0;
  margin-top: -2px;
}

/* --- Token Breakdown Bar --- */
.ri-breakdown {
  display: flex;
  flex-direction: column;
  gap: 7px;
}

.ri-bar-track {
  height: 8px;
  border-radius: 999px;
  background: var(--ri-surface-2);
  overflow: hidden;
  display: flex;
  gap: 2px;
}

.ri-bar-seg {
  height: 100%;
  border-radius: 999px;
  transition: width 260ms ease;
}

.ri-bar-legend {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 12px;
  font-size: 11.5px;
  color: var(--ri-text-sub);
}

.ri-legend-item {
  display: inline-flex;
  align-items: center;
  gap: 5px;
}

.ri-legend-dot {
  width: 8px;
  height: 8px;
  border-radius: 50%;
}

/* --- Compare Bar --- */
.ri-compare-bar {
  display: flex;
  flex-direction: column;
  gap: 8px;
  padding: 10px 12px;
  background: var(--ri-surface);
  border: 1px solid var(--ri-border);
  border-radius: 12px;
  min-width: 0;
  max-width: 100%;
  overflow: hidden;
}

.ri-compare-pick {
  display: flex;
  align-items: center;
  gap: 8px;
  width: 100%;
  min-width: 0;
  max-width: 100%;
  font-size: 12.5px;
  color: var(--ri-text-sub);
}

.ri-compare-pick > i,
.ri-compare-pick > span {
  flex-shrink: 0;
  white-space: nowrap;
}

.ri-compare-pick > select.ri-select {
  flex: 1 1 0 !important;
  width: 0 !important;
  min-width: 0 !important;
  max-width: 100% !important;
}

.ri-compare-stats {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 8px;
  font-size: 12px;
}

.ri-stat-chip {
  padding: 2px 8px;
  border-radius: 6px;
  font-weight: 600;
}
.ri-stat-chip.is-add { background: var(--ri-add-bg); color: var(--ri-add); }
.ri-stat-chip.is-del { background: var(--ri-del-bg); color: var(--ri-del); }
.ri-stat-chip.is-mod { background: var(--ri-mod-bg); color: var(--ri-mod); }
.ri-stat-chip.is-same { background: var(--ri-surface-2); color: var(--ri-text-dim); font-weight: 500; }

/* --- Notices / Errors --- */
.ri-notice {
  background: var(--ri-mod-bg);
  border: 1px solid color-mix(in srgb, var(--ri-mod) 35%, transparent);
  color: var(--ri-text);
  border-radius: 11px;
  padding: 9px 13px;
  font-size: 12.5px;
}

.ri-notice.is-error {
  background: var(--ri-del-bg);
  border-color: color-mix(in srgb, var(--ri-del) 35%, transparent);
  color: var(--ri-del);
}

.ri-notice summary {
  cursor: pointer;
  font-weight: 600;
}

.ri-notice ul {
  margin: 6px 0 0 18px;
  padding: 0;
  color: var(--ri-text-sub);
}

/* --- Section Divider --- */
.ri-section-title {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  font-size: 12px;
  font-weight: 700;
  letter-spacing: 0.02em;
  color: var(--ri-text-dim);
  padding: 4px 2px 0;
}

.ri-section-title-left {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  min-width: 0;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.ri-section-actions {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  flex-shrink: 0;
  white-space: nowrap;
}

/* --- Param Chips Grid --- */
.ri-param-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(160px, 1fr));
  gap: 8px;
}

.ri-param-card {
  background: var(--ri-surface);
  border: 1px solid var(--ri-border);
  border-radius: 11px;
  padding: 9px 11px;
  display: flex;
  flex-direction: column;
  gap: 3px;
}

.ri-param-label {
  font-size: 11px;
  color: var(--ri-text-dim);
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 4px;
}

.ri-param-key {
  font-family: ui-monospace, SFMono-Regular, Menlo, Consolas, monospace;
  font-size: 10px;
  opacity: 0.72;
}

.ri-param-val {
  font-size: 13px;
  font-weight: 600;
  color: var(--ri-text);
  word-break: break-word;
}

/* --- Message Card & Rows --- */
.ri-msg-card {
  background: var(--ri-surface);
  border: 1px solid var(--ri-border);
  border-left: 3.5px solid var(--ri-role-system);
  border-radius: 12px;
  overflow: hidden;
  flex-shrink: 0;
  transition: border-color 140ms ease;
}

.ri-msg-card[data-tone="system"] { border-left-color: var(--ri-role-system); }
.ri-msg-card[data-tone="user"] { border-left-color: var(--ri-role-user); }
.ri-msg-card[data-tone="assistant"] { border-left-color: var(--ri-role-assistant); }
.ri-msg-card[data-tone="tool"] { border-left-color: var(--ri-role-tool); }

.ri-msg-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  padding: 7px 12px;
  background: var(--ri-surface-2);
  border-bottom: 1px solid var(--ri-border);
  font-size: 11.5px;
}

.ri-role-tag {
  display: inline-flex;
  align-items: center;
  gap: 5px;
  font-weight: 700;
  color: var(--ri-text);
}

.ri-msg-card[data-tone="system"] .ri-role-tag i { color: var(--ri-role-system); }
.ri-msg-card[data-tone="user"] .ri-role-tag i { color: var(--ri-role-user); }
.ri-msg-card[data-tone="assistant"] .ri-role-tag i { color: var(--ri-role-assistant); }
.ri-msg-card[data-tone="tool"] .ri-role-tag i { color: var(--ri-role-tool); }

.ri-msg-meta {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  color: var(--ri-text-dim);
}

.ri-row {
  border-bottom: 1px solid var(--ri-border);
}

.ri-row:last-child {
  border-bottom: none;
}

.ri-row[data-change="added"] { background: var(--ri-add-bg); }
.ri-row[data-change="removed"] { background: var(--ri-del-bg); }
.ri-row[data-change="changed"] { background: var(--ri-mod-bg); }

.ri-row-trigger {
  width: 100%;
  color: inherit;
  padding: 11px 13px;
  text-align: left;
  cursor: pointer;
  display: flex;
  align-items: flex-start;
  gap: 10px;
  user-select: none;
  transition: background 120ms ease;
}

.ri-row-trigger.is-static {
  cursor: default;
}

.ri-row-trigger:not(.is-static):hover {
  background: var(--ri-surface-hover);
}

.ri-row-chevron {
  width: 14px;
  margin-top: 3px;
  color: var(--ri-text-dim);
  font-size: 11px;
  transition: transform 140ms ease;
  flex-shrink: 0;
  text-align: center;
}

.ri-row.is-open .ri-row-chevron {
  transform: rotate(90deg);
  color: var(--ri-accent-text);
}

.ri-row-main {
  flex: 1;
  min-width: 0;
  display: flex;
  flex-direction: column;
  gap: 3px;
}

.ri-row-top {
  display: flex;
  align-items: center;
  gap: 6px;
  flex-wrap: wrap;
}

.ri-row-name {
  font-size: 13px;
  font-weight: 600;
  color: var(--ri-text);
}

.ri-row-note {
  font-size: 11.5px;
  color: var(--ri-text-dim);
}

.ri-row-tag {
  font-size: 10.5px;
  font-weight: 600;
  padding: 1px 6px;
  border-radius: 5px;
  background: var(--ri-accent-soft);
  color: var(--ri-accent-text);
}

.ri-row-lead {
  font-size: 12.5px;
  line-height: 1.5;
  color: var(--ri-text-sub);
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
  word-break: break-word;
}

.ri-row-lead.is-code {
  font-family: ui-monospace, SFMono-Regular, Menlo, Consolas, monospace;
  font-size: 11.5px;
}

.ri-row-right {
  display: flex;
  align-items: center;
  gap: 8px;
  flex-shrink: 0;
}

.ri-token-pill {
  font-size: 11px;
  font-variant-numeric: tabular-nums;
  color: var(--ri-text-dim);
  background: var(--ri-surface-2);
  padding: 2px 7px;
  border-radius: 999px;
  border: 1px solid var(--ri-border);
}

.ri-change-sign {
  font-size: 11px;
  font-weight: 700;
  padding: 2px 6px;
  border-radius: 5px;
  font-family: ui-monospace, SFMono-Regular, Menlo, Consolas, monospace;
}
.ri-change-sign.is-add { background: var(--ri-add-bg); color: var(--ri-add); }
.ri-change-sign.is-del { background: var(--ri-del-bg); color: var(--ri-del); }
.ri-change-sign.is-mod { background: var(--ri-mod-bg); color: var(--ri-mod); }

.ri-row-body {
  padding: 12px 14px 14px;
  border-top: 1px solid var(--ri-border);
  background: var(--ri-surface);
}

.ri-row-body.is-code-body {
  background: var(--ri-code-bg);
}

.ri-row-body-bar {
  display: flex;
  align-items: center;
  justify-content: flex-end;
  flex-wrap: nowrap;
  gap: 6px;
  margin-bottom: 10px;
}

.ri-mini-btn {
  appearance: none;
  border: 1px solid var(--ri-border) !important;
  background: var(--ri-surface);
  color: var(--ri-text-sub);
  font-size: 11.5px !important;
  font-weight: 500;
  padding: 4px 8px !important;
  border-radius: 7px;
  cursor: pointer;
  display: inline-flex !important;
  align-items: center;
  gap: 4px;
  white-space: nowrap !important;
  flex-shrink: 0;
  line-height: 1.25 !important;
}

.ri-mini-btn:hover {
  border-color: var(--ri-accent);
  color: var(--ri-accent-text);
}

.ri-text-pre {
  margin: 0;
  white-space: pre-wrap;
  word-break: break-word;
  font-size: 13.5px;
  line-height: 1.75;
  color: var(--ri-text);
  font-family: inherit;
}

.ri-code-pre {
  margin: 0;
  white-space: pre-wrap;
  word-break: break-word;
  font-size: 12.5px;
  line-height: 1.6;
  color: var(--ri-text);
  font-family: ui-monospace, SFMono-Regular, Menlo, Consolas, monospace;
}

/* --- Diff Block --- */
.ri-diff-list {
  display: flex;
  flex-direction: column;
  border-radius: 8px;
  overflow: hidden;
  border: 1px solid var(--ri-border);
  font-family: ui-monospace, SFMono-Regular, Menlo, Consolas, monospace;
  font-size: 12px;
  line-height: 1.55;
}

.ri-diff-line {
  display: flex;
  gap: 8px;
  padding: 2px 10px;
  white-space: pre-wrap;
  word-break: break-word;
}

.ri-diff-line.is-add { background: var(--ri-add-bg); color: var(--ri-text); }
.ri-diff-line.is-del { background: var(--ri-del-bg); color: var(--ri-text); }
.ri-diff-line.is-same { color: var(--ri-text-dim); }
.ri-diff-line.is-skip {
  justify-content: center;
  background: var(--ri-surface-2);
  color: var(--ri-text-dim);
  font-size: 11px;
  padding: 4px;
}

.ri-diff-gutter {
  width: 14px;
  flex-shrink: 0;
  user-select: none;
  font-weight: 700;
}
.ri-diff-line.is-add .ri-diff-gutter { color: var(--ri-add); }
.ri-diff-line.is-del .ri-diff-gutter { color: var(--ri-del); }

.ri-word-add {
  background: color-mix(in srgb, var(--ri-add) 32%, transparent);
  border-radius: 3px;
  padding: 0 2px;
}

.ri-word-del {
  background: color-mix(in srgb, var(--ri-del) 30%, transparent);
  border-radius: 3px;
  padding: 0 2px;
  text-decoration: line-through;
}

/* --- Fold Card --- */
.ri-fold {
  background: var(--ri-surface-2);
  border: 1px dashed var(--ri-border-strong);
  border-radius: 12px;
  overflow: hidden;
  flex-shrink: 0;
}

.ri-fold-trigger {
  width: 100%;
  color: var(--ri-text-sub);
  padding: 10px 14px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
  cursor: pointer;
  user-select: none;
  font-size: 12.5px;
  text-align: left;
}

.ri-fold-left {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  min-width: 0;
  flex: 1;
  overflow: hidden;
}

.ri-fold-trigger:hover {
  background: var(--ri-surface-hover);
  color: var(--ri-text);
}

.ri-fold-body {
  display: flex;
  flex-direction: column;
  gap: 10px;
  padding: 10px 12px 12px;
  border-top: 1px dashed var(--ri-border);
}

/* --- Table inside Row --- */
.ri-kv-table {
  width: 100%;
  border-collapse: collapse;
  font-size: 12px;
}

.ri-kv-table tr {
  border-bottom: 1px solid var(--ri-border);
}

.ri-kv-table tr:last-child {
  border-bottom: none;
}

.ri-kv-table th,
.ri-kv-table td {
  padding: 6px 8px;
  text-align: left;
  vertical-align: top;
}

.ri-kv-table th {
  width: 36%;
  color: var(--ri-text-sub);
  font-weight: 600;
}

.ri-kv-table td {
  color: var(--ri-text);
  font-family: ui-monospace, SFMono-Regular, Menlo, Consolas, monospace;
  word-break: break-word;
}

/* --- Payload View --- */
.ri-http-card {
  background: var(--ri-surface);
  border: 1px solid var(--ri-border);
  border-radius: 12px;
  padding: 12px 14px;
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.ri-http-line {
  display: flex;
  align-items: center;
  gap: 8px;
  flex-wrap: wrap;
}

.ri-http-method {
  padding: 2px 8px;
  border-radius: 6px;
  background: var(--ri-accent-soft);
  color: var(--ri-accent-text);
  font-size: 11.5px;
  font-weight: 700;
  font-family: ui-monospace, SFMono-Regular, Menlo, Consolas, monospace;
}

.ri-http-url {
  flex: 1;
  min-width: 180px;
  font-size: 12px;
  color: var(--ri-text);
  font-family: ui-monospace, SFMono-Regular, Menlo, Consolas, monospace;
  word-break: break-all;
}

.ri-json-card {
  background: var(--ri-surface);
  border: 1px solid var(--ri-border);
  border-radius: 12px;
  padding: 12px 14px;
}

.ri-json-node {
  font-family: ui-monospace, SFMono-Regular, Menlo, Consolas, monospace;
  font-size: 12px;
  line-height: 1.6;
}

.ri-json-children {
  padding-left: 16px;
  border-left: 1px solid var(--ri-border);
  margin-left: 6px;
}

.ri-json-toggle {
  appearance: none;
  border: none;
  background: transparent;
  color: var(--ri-text);
  cursor: pointer;
  padding: 2px 4px;
  border-radius: 5px;
  font-family: inherit;
  font-size: inherit;
  text-align: left;
  display: inline-flex;
  align-items: center;
  gap: 5px;
}

.ri-json-toggle:hover {
  background: var(--ri-surface-hover);
}

.ri-json-key { color: var(--ri-accent-text); font-weight: 600; }
.ri-json-str { color: var(--ri-role-assistant); }
.ri-json-num { color: var(--ri-role-tool); }
.ri-json-bool { color: var(--ri-role-system); font-weight: 600; }
.ri-json-dim { color: var(--ri-text-dim); font-size: 11.5px; }

.ri-mark {
  background: var(--ri-mark-bg);
  color: inherit;
  border-radius: 3px;
  padding: 0 2px;
}

/* --- Empty / Loading State --- */
.ri-empty {
  flex: 1;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 10px;
  padding: 48px 20px;
  text-align: center;
  color: var(--ri-text-dim);
  font-size: 13.5px;
}

.ri-empty i {
  font-size: 28px;
  opacity: 0.6;
}

/* --- Fullscreen Text Modal --- */
.ri-submodal {
  position: absolute;
  inset: 0;
  z-index: 20;
  background: var(--ri-backdrop);
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 20px;
}

.ri-submodal-card {
  width: min(920px, 100%);
  height: min(760px, 100%);
  background: var(--ri-bg);
  border: 1px solid var(--ri-border-strong);
  border-radius: 16px;
  box-shadow: var(--ri-shadow);
  display: flex;
  flex-direction: column;
  overflow: hidden;
}

.ri-submodal-head {
  padding: 12px 16px;
  background: var(--ri-surface);
  border-bottom: 1px solid var(--ri-border);
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
  font-weight: 600;
  font-size: 14px;
}

.ri-submodal-body {
  flex: 1;
  min-height: 0;
  overflow: auto;
  padding: 14px 16px;
  background: var(--ri-code-bg);
}

/* --- Full-Text Reader View (通读) --- */
.ri-reader-stream {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.ri-reader-block {
  background: var(--ri-surface);
  border: 1px solid var(--ri-border);
  border-left: 3.5px solid var(--ri-role-system);
  border-radius: 12px;
  overflow: hidden;
}

.ri-reader-block[data-tone="system"] { border-left-color: var(--ri-role-system); }
.ri-reader-block[data-tone="user"] { border-left-color: var(--ri-role-user); }
.ri-reader-block[data-tone="assistant"] { border-left-color: var(--ri-role-assistant); }
.ri-reader-block[data-tone="tool"] { border-left-color: var(--ri-role-tool); }

.ri-reader-block-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  padding: 9px 14px;
  background: var(--ri-surface-2);
  border-bottom: 1px solid var(--ri-border);
  font-size: 12px;
  cursor: pointer;
  user-select: none;
  transition: background 120ms ease;
}

.ri-reader-block-head:hover {
  background: var(--ri-surface-hover);
}

.ri-reader-block.is-collapsed .ri-reader-block-head {
  border-bottom: none;
}

.ri-reader-chev {
  font-size: 10.5px;
  color: var(--ri-text-dim);
  width: 12px;
  text-align: center;
}

.ri-reader-collapsed-preview {
  padding: 8px 14px 10px;
  font-size: 12.5px;
  line-height: 1.5;
  color: var(--ri-text-dim);
  border-top: 1px dashed var(--ri-border);
  cursor: pointer;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.ri-reader-collapsed-preview:hover {
  color: var(--ri-text-sub);
}

/* --- Source Locator Modal --- */
.ri-locator-card {
  width: min(500px, 100%);
  background: var(--ri-bg);
  border: 1px solid var(--ri-border-strong);
  border-radius: 16px;
  box-shadow: var(--ri-shadow);
  overflow: hidden;
}

.ri-locator-body {
  padding: 16px;
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.ri-locator-rows {
  display: flex;
  flex-direction: column;
  gap: 8px;
  background: var(--ri-surface);
  border: 1px solid var(--ri-border);
  border-radius: 12px;
  padding: 12px 14px;
  font-size: 12.5px;
}

.ri-locator-item {
  display: flex;
  align-items: baseline;
  justify-content: space-between;
  gap: 12px;
}

.ri-locator-k {
  color: var(--ri-text-dim);
  flex-shrink: 0;
}

.ri-locator-v {
  color: var(--ri-text);
  font-weight: 600;
  text-align: right;
  word-break: break-all;
}

.ri-locator-actions {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  justify-content: flex-end;
}

.ri-reader-idx {
  font-size: 11px;
  font-weight: 700;
  color: var(--ri-text-dim);
  font-variant-numeric: tabular-nums;
}

.ri-reader-block-body {
  display: flex;
  flex-direction: column;
}

.ri-reader-seg {
  padding: 12px 14px;
  border-bottom: 1px dashed var(--ri-border);
}

.ri-reader-seg:last-child {
  border-bottom: none;
}

.ri-reader-seg-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  margin-bottom: 8px;
}

.ri-reader-seg-meta {
  display: flex;
  align-items: center;
  gap: 6px;
  flex-wrap: wrap;
  min-width: 0;
}

.ri-reader-seg-name {
  font-size: 12px;
  font-weight: 700;
  color: var(--ri-accent-text);
  background: var(--ri-accent-soft);
  padding: 2px 8px;
  border-radius: 6px;
}

.ri-reader-seg-right {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  flex-shrink: 0;
}

.ri-reader-prose {
  white-space: pre-wrap;
  word-break: break-word;
  font-size: 13.5px;
  line-height: 1.78;
  color: var(--ri-text);
}

.ri-reader-code {
  margin: 0;
  padding: 10px 12px;
  border-radius: 8px;
  background: var(--ri-code-bg);
  border: 1px solid var(--ri-border);
  white-space: pre-wrap;
  word-break: break-word;
  font-size: 12px;
  line-height: 1.6;
  color: var(--ri-text);
  font-family: ui-monospace, SFMono-Regular, Menlo, Consolas, monospace;
}

/* --- Mobile Responsive --- */
@media (max-width: 720px) {
  #st-ri-overlay {
    padding: 0;
  }
  .ri-shell {
    width: 100%;
    height: 100dvh;
    border-radius: 0;
    border: none;
  }
  .ri-header {
    padding: calc(10px + env(safe-area-inset-top, 0px)) 12px 10px;
    gap: 8px;
  }
  .ri-controls {
    flex-direction: column;
    align-items: stretch;
    gap: 6px;
  }
  .ri-seg-group.is-request,
  .ri-seg-group.is-modes {
    width: 100%;
    max-width: none;
  }
  .ri-seg-group.is-modes .ri-seg-btn {
    flex: 1;
  }
  .ri-select {
    max-width: none;
    flex: 1;
  }
  .ri-body {
    padding: 12px 12px calc(24px + env(safe-area-inset-bottom, 0px));
    gap: 12px;
  }
  .ri-row-body {
    padding: 11px 12px 13px;
  }
  .ri-param-grid {
    grid-template-columns: repeat(2, 1fr);
  }
  .ri-theme-grid {
    grid-template-columns: repeat(2, 1fr);
  }
}
`;
