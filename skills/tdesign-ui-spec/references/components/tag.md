# Tag / Badge（标签）

## 1. 结构与职责
- **拥有**：状态文案、色块、点状徽标、关闭按钮（`closable`）。
- **不拥有**：状态判定（业务层给枚举）；点击行为（Tag 不做按钮）；数量聚合（属于 Badge 的 `count`）。
- **边界**：状态枚举必须收敛成有限集合，收敛不到就说明数据模型有问题，不是在 UI 层解决。

## 2. 视觉·尺寸·Token
| 项 | 值 |
|---|---|
| 默认形态 | `variant="light"` + `size="small"` |
| 成功 / 警告 / 危险 | `var(--spec-status-success|warning|error)` |
| **theme 枚举** | `default` / `primary` / `success` / `warning` / `danger`（**没有 `error`**） |
| 中性（已停止/未知） | `var(--spec-text-2)` + `var(--spec-surface-sunken)` |
| 圆角 | `var(--spec-radius-sm)`（2px），与官方一致 |
| 图标与文字间距 | `var(--spec-space-1)` |
| 最大宽度 | `120px`，超出截断 + Tooltip |

- **致命点**：TDesign Tag 用 `theme="danger"` 表达错误；写成 `theme="error"` 不会报错，会**静默降级成灰色 default**，在浅色背景上几乎看不见（本项目真实踩过）。
- 一屏标签颜色 ≤ 4 种；同一状态在所有页面用同一色（建立枚举 → 颜色的映射表，写进业务层常量）。
- Badge 的 `count` 超过 `99` 显示 `99+`。

## 3. 状态与组合
- **优先级**：`closable 的 hover > disabled > default`。
- 表格里的状态列**只放一个** Tag，不放"状态 + 环境 + 版本"三个 Tag 并列。
- 状态文案用词：`运行中 / 降级 / 已停止`，不用 `OK / Warn / Down` 这类内部词。
- 不可只用颜色传达状态：必须有文字（色盲可读性），必要时加图标。

## 4. 交互与动态
- 非交互 Tag 不设 `cursor: pointer`、不进 Tab 序列。
- `closable` 标签的点按热区 ≥ 24×24，删除后焦点回到相邻元素（不落到 `body`）。
- 状态变化时颜色切换需 `150ms` 过渡，不允许闪烁。

## 5. 响应式·溢出·降级
- 窄屏下 Tag 不换行成两行；超出容器时整体截断（`text-overflow`），不拆词。
- 标签组超过 3 个时，第 4 个起折叠为 `+N`，点击展开（用 Popover），不使用省略号裸奔。

## 6. 不支持清单
- 不支持用 Tag 做筛选器/按钮（要可点就用 Button/Link）。
- 不支持一个标签同时表达两个维度（"生产-运行中"拆成两个）。
- 不支持自定义任意 hex 作为标签色。
- 不支持在 Tag 内放多行文本。
