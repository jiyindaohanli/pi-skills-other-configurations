# Input / Textarea / InputNumber（输入）

## 1. 结构与职责
- **拥有**：输入框框体、占位提示、清除按钮、前后缀图标或单位、校验态描边。
- **不拥有**：字段标签（属于 FormItem）、错误文案的内容与位置（属于 FormItem）、业务格式化（千分位/脱敏由业务层处理）。
- **边界**：`Input` 只承载自由文本；枚举值必须用 Select/Radio/Cascader，不用 Input + 手输。

## 2. 视觉·尺寸·Token
| 项 | 值 |
|---|---|
| 高度 medium | `32px`（small `24px` / large `40px`） |
| 圆角 | `var(--spec-radius-md)` |
| 默认描边 | 官方 `--td-component-border`，不自定义颜色 |
| 错误描边 | `var(--spec-status-error)` |
| 内边距（水平） | `var(--spec-space-3)`（12px） |
| 表单内字段垂直间距 | `var(--spec-gap)`（12px） |
| 输入区最大宽度 | 单行 `420px`，长文本 `560px`（由 Form 控制，不写死在 Input 上） |

- 聚焦描边使用官方 focus 变量，不自造 box-shadow。
- 数字类输入统一 `font-variant-numeric: tabular-nums`。

## 3. 状态与组合
- **优先级**：`disabled > readonly > error > warning > success > focus > hover > default`。
- `disabled` 与 `readonly` 语义不同：`disabled` 不可聚焦、不提交；`readonly` 可聚焦可复制、会提交。只读信息优先用 Descriptions，不要用 disabled Input 堆一片。
- 清除按钮（`clearable`）只在有值且可编辑时出现；`disabled` 时不出现。
- 校验错误由 FormItem 就地显示，Input 只负责描边变红，**不自己弹 Message**。

## 4. 交互与动态
- 键盘：`Tab` 进入、`Esc` 清空（若 `clearable` 且未禁用）、`Enter` 在单行输入中触发表单提交（若在 `<form>` 语境）。
- 提交中 `readonly` 而非 `disabled`，避免焦点丢失导致屏幕阅读器跳到页首。
- 输入节流：远程搜索类输入去抖 `300ms`，不允许每次击键都发请求。

## 5. 响应式·溢出·降级
- 窄屏下输入框宽度 100%，不固定 `px` 宽度。
- `maxlength` 必须与计数器同时出现（`:maxlength` + 显示 `x/120`）。
- 超长文本单行截断用 `ellipsis`，完整内容进 Tooltip；多行用 Textarea 的自动增高，不强制固定行高。

## 6. 不支持清单
- 不支持在 Input 内嵌按钮（用 InputGroup 或独立按钮）。
- 不支持 `placeholder` 替代 label。
- 不支持用 Input 承载日期/时间/枚举。
- 不支持自定义高度超出 24/32/40 三档。
