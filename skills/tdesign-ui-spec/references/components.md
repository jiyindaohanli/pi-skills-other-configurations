# 组件规范索引

**深度规范在 `references/components/*.md`，每个都是六段式**（结构 / 视觉 / 状态 / 交互 / 响应式 / 不支持）。
本文件只做路由和**一句话决策**，不要在这里找细节。

## 先查这一张表

| 组件 | 深规范 | 一句话决策 |
|---|---|---|
| Button | `components/button.md` | 一屏 1 个主按钮，批量按钮绑选中数 |
| Input | `components/input.md` | 只承载自由文本；枚举用 Select |
| Select | `components/select.md` | 选项 > 4 或需搜索才用 |
| Table | `components/table.md` | 必配 `row-key` / `size="small"` / 操作列右固定 |
| Pagination | `components/pagination.md` | ≤ 20 条不分页；四种样式必须显式选 |
| Form | `components/form.md` | 就地报错，不用 Message 报表单错误 |
| Tag | `components/tag.md` | 一屏 ≤ 4 种颜色；不许只靠颜色传状态 |
| Tabs | `components/tabs.md` | 同一对象的不同切面，≤ 7 个 |
| Dialog / Drawer | `components/dialog.md` | Dialog 决策 ≤ 6 字段；Drawer 次级配置 520–640 |
| Menu | `components/menu.md` | 一级扁平 ≤ 7 项，不做二级 |
| Layout | `components/layout.md` | 只有内容区滚动；主区必须 `min-width: 0` |

## 没写深规范的组件（用官方默认，不许自造）

Badge / Tooltip / Popconfirm / Message / Notification / Descriptions / Timeline / Drawer 的滚动细节 / Radio / Checkbox / Switch / DateRangePicker / Breadcrumb / Empty / Loading。

这些只受 **三条通用约束**：
1. 颜色只用 `var(--spec-*)` / `var(--td-*)`，不写裸 hex。
2. 间距只用 `var(--spec-space-*)` / `var(--spec-gap)` / `var(--spec-card-pad)` / `var(--spec-page-pad)`。
3. 尺寸只用 TDesign 的 small / medium / large 三档，不自造中间值。

## 通用六条（所有组件都适用）

1. **三态**：任何异步数据区都要 loading / empty / error，且空态带动作。
2. **优先级**：`disabled > loading > error > active > hover > default`（组件自身另有说明时以本文档为准）。
3. **键盘**：Tab 可达、Enter/Space 可触发、Esc 可退出、焦点环 `2px var(--td-brand-color-7)`。
4. **文案**：按钮写动作，状态写业务词，错误写原因 + 下一步。
5. **数字**：`font-variant-numeric: tabular-nums`，右对齐。
6. **降级**：窄屏不横向滚动、不换行成两行、不隐藏关键信息（隐藏的必须能在别处找到）。
