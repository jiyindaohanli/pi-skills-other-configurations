# 设计令牌（自动生成）

> 来源: `tokens/tokens.json` · 官方层 tdesign-vue-next@1.20.11 · 生成于 `npm run build:tokens`

## 间距
| 令牌 | 值 |
|---|---|
| `--spec-space-0` | 0 |
| `--spec-space-1` | 4px |
| `--spec-space-2` | 8px |
| `--spec-space-3` | 12px |
| `--spec-space-4` | 16px |
| `--spec-space-5` | 24px |
| `--spec-space-6` | 32px |
| `--spec-space-7` | 48px |

## 语义角色
| 令牌 | 值 |
|---|---|
| `--spec-gap-tight` | var(--spec-space-2) |
| `--spec-gap` | var(--spec-space-3) |
| `--spec-gap-loose` | var(--spec-space-4) |
| `--spec-gap-section` | var(--spec-space-5) |
| `--spec-page-pad` | var(--spec-space-5) |
| `--spec-card-pad` | var(--spec-space-4) |

## 文本 / 表面 / 描边
| 令牌 | light | dark |
|---|---|---|
| `--spec-text-1` | rgba(0,0,0,.9) | hsla(0,0%,100%,.9) |
| `--spec-text-2` | rgba(0,0,0,.6) | hsla(0,0%,100%,.55) |
| `--spec-text-3` | rgba(0,0,0,.4) | hsla(0,0%,100%,.35) |
| `--spec-text-4` | rgba(0,0,0,.26) | hsla(0,0%,100%,.22) |
| `--spec-text-anti` | #fff | #fff |
| `--spec-text-brand` | #0052d9 | #4582e6 |
| `--spec-surface-page` | #eeeeee | #181818 |
| `--spec-surface-container` | #ffffff | #242424 |
| `--spec-surface-sunken` | #f3f3f3 | #2c2c2c |
| `--spec-surface-component` | #e8e8e8 | #393939 |
| `--spec-border-subtle` | #e8e8e8 | #393939 |
| `--spec-border-strong` | #dddddd | #5e5e5e |

## 品牌色阶（锁定官方值）
| 阶 | light | dark |
|---|---|---|
| 1 | `#f2f3ff` | `#1b2f51` |
| 2 | `#d9e1ff` | `#173463` |
| 3 | `#b5c7ff` | `#143975` |
| 4 | `#8eabff` | `#103d88` |
| 5 | `#618dff` | `#0d429a` |
| 6 | `#366ef4` | `#054bbe` |
| 7 | `#0052d9` | `#2667d4` |
| 8 | `#003cab` | `#4582e6` |
| 9 | `#002a7c` | `#699ef5` |
| 10 | `#001a57` | `#96bbf8` |

## 状态色 / 图表色板
| 令牌 | 值 |
|---|---|
| `--spec-status-success` | #008858 |
| `--spec-status-warning` | #be5a00 |
| `--spec-status-error` | #d54941 |
| `--spec-status-info` | #0052d9 |
| `--spec-chart-1` (light) | #0052d9 |
| `--spec-chart-2` (light) | #008858 |
| `--spec-chart-3` (light) | #be5a00 |
| `--spec-chart-4` (light) | #d54941 |
| `--spec-chart-5` (light) | #618dff |
| `--spec-chart-1` (dark) | #699ef5 |
| `--spec-chart-2` (dark) | #46bf96 |
| `--spec-chart-3` (dark) | #e8935c |
| `--spec-chart-4` (dark) | #de6670 |
| `--spec-chart-5` (dark) | #054bbe |
| `--spec-chart-1` (screen) | #4582e6 |
| `--spec-chart-2` (screen) | #46bf96 |
| `--spec-chart-3` (screen) | #e8935c |
| `--spec-chart-4` (screen) | #de6670 |
| `--spec-chart-5` (screen) | #699ef5 |
| `--spec-chart-6` (screen) | #b4e1d3 |
| `--spec-chart-7` (screen) | #eed7bf |
| `--spec-chart-8` (screen) | #edb1b6 |

## 大屏层
| 令牌 | 值 |
|---|---|
| 画布 | 1920×1080，fit |
| `--spec-screen-bg` | `#0a1628` |
| `--spec-screen-panel` | `#0f1e33` |
| `--spec-screen-panel-border` | `rgba(255,255,255,0.08)` |
| `--spec-screen-text` | `#e6f0ff` |

## 指挥中心大屏（.spec-screen--command，取自已验收 dikong 暗色）
| 令牌 | 值 |
|---|---|
| `--spec-screen-background` | `#001630` |
| `--spec-screen-panel` | `#002244` |
| `--spec-screen-panelRaised` | `#0a2753` |
| `--spec-screen-panelBorder` | `#264d86` |
| `--spec-screen-panelDeep` | `#143360` |
| `--spec-screen-textPrimary` | `#ffffff` |
| `--spec-screen-textSecondary` | `#a1c7ff` |
| `--spec-screen-textTitle` | `#d8f0ff` |
| `--spec-screen-accent` | `#366ef4` |
| `--spec-screen-accentFocus` | `#00aeff` |
| `--spec-screen-accentCyan` | `#01cae9` |
| `--spec-screen-severityHigh` | `#ff5a5f` |
| `--spec-screen-severityMid` | `#ffb020` |
| `--spec-screen-ok` | `#2ba471` |
| `--spec-screen-tableHeader` | `#3d63ae` |
| `--spec-screen-tableBody` | `#0a2753` |

## 预设套件（挂 <html class>）
| 套件 | class | 字号 | 圆角 sm/md/lg | 间距 gap/card/page | 侧栏 |
|---|---|---|---|---|---|
| 标准后台 | `spec-suite-standard` | 14px | 2px/3px/6px | space.3/space.4/space.5 | 232px |
| 紧凑运维 | `spec-suite-compact` | 13px | 2px/3px/4px | space.2/space.3/space.4 | 232px |
| 大字版 | `spec-suite-large` | 16px | 3px/6px/9px | space.4/space.5/space.6 | 256px |
| 指挥中心 | `spec-suite-command` | 14px | 2px/3px/6px | space.4/space.4/space.5 | 0 |

> 套件之外可叠加：`spec-font-system` / `spec-font-source-han` / `spec-radius-flat|standard|round`；数字加 `class="spec-num"`。
