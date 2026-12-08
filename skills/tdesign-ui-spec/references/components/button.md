# Button（按钮）

> 六段式规范：结构 / 视觉 / 状态 / 交互 / 响应式 / 不支持。冲突时以本文为准，不以 TDesign 默认值为准。

## 1. 结构与职责
- **拥有**：文案、图标槽位、点击热区、加载态、禁用态。
- **不拥有**：按钮组的排布与间距（由页面区块决定）；确认弹窗（属于 Popconfirm/Dialog）；权限判断（业务层先判断再渲染）。
- **数量边界**：一个操作区最多 1 个主按钮（`theme="primary"`）；同级次按钮不超过 3 个，超过收进 Dropdown。

## 2. 视觉·尺寸·Token
| 项 | 值 | 来源 |
|---|---|---|
| 高度（medium） | `32px` | TDesign 默认，不覆盖 |
| 高度（small / large） | `24px` / `40px` | 同上 |
| 圆角 | `var(--spec-radius-md)` | 3px |
| 主按钮底色 | `var(--td-brand-color-7)` | 品牌层 |
| 主按钮文字 | `var(--td-text-color-anti)` | 官方层 |
| 危险按钮 | `var(--spec-status-error)` | 语义层 |
| 图标与文字间距 | `var(--spec-space-1)`（4px） | 规范层 |
| 按钮组水平间距 | `var(--spec-space-2)`（8px） | 规范层 |

- 主按钮一屏最多 **1 个**；列表页工具栏的"新建"是主按钮，其余全为 `variant="outline"`。
- 纯图标按钮必须 `shape="square"` + `aria-label`，热区不小于 `32×32`。

## 3. 状态与组合
- **优先级**：`disabled > loading > hover > active > default`。disabled 与 loading 同时存在时，disabled 优先且不显示 loading 文案。
- `loading` 状态下按钮**不可再次点击**，且宽度不变（用 `loading` 属性而非替换文字，否则会抖动）。
- 批量操作按钮的 `disabled` 必须绑定选中数：`:disabled="!selectedKeys.length"`。
- 破坏性操作的按钮不直接执行，外面套 `t-popconfirm` 并写明后果。

## 4. 交互与动态
- 键盘：`Tab` 聚焦、`Enter`/`Space` 触发，焦点环为 `2px var(--td-brand-color-7)` + `2px` offset。
- 异步操作：点击后立即进入 `loading`，成功用 `MessagePlugin.success` 反馈，失败用 `MessagePlugin.error` 且按钮恢复可点。
- 防重复：提交类按钮必须 `:loading="submitting"`，不可用"禁用 2 秒"这类 hack。

## 5. 响应式·溢出·降级
- 窄屏（< 1024px）时按钮组改为 `flex-wrap: wrap`，主按钮保持最右且不换行到上一行。
- 文案超长时按钮不换行（`white-space: nowrap`），改用更短的动词（"提交发布" → "提交"）。
- 禁用态必须保留可读对比度（≥ 3:1），不能靠降到 30% 透明度。

## 6. 不支持清单
- 不支持渐变/发光/描边动画按钮（大屏专属配方见 `patterns.md` 指挥中心）。
- 不支持一个按钮承载两个动作（如"保存并发布"），拆成两个按钮。
- 不支持按钮内嵌表单控件。
- 不支持自定义尺寸（除了 small/medium/large 三档）。
