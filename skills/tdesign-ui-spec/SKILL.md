---
name: tdesign-ui-spec
description: 用 TDesign (Vue3) 生成**可直接双击打开**的管理端 HTML 页面（列表/详情/表单/概览/数据大屏/指挥中心大屏）。先用一问一答确认需求（每问带默认值，可一次回「都默认」），再生成单文件 HTML，并自动跑 lint + 截图验证。触发口令：「出页面」「按规范出页」「做个后台页」「出个大屏」「套 TDesign 做」。当用户要新建后台/运维控制台/数据大屏，或把页面改造成 TDesign 规范样式时使用。
---

# TDesign UI 规范生成器

**产出物唯一形态**：单个 `.html`，双击用浏览器打开就能跑。不装依赖、不起服务、不构建。
**交互形态**：先问后做，一问一答，每问都有默认值。用户回"都默认"就跳到生成。

## 0. 三条硬规则（违反即返工）

1. **单文件 + classic script**：只能 `<script src>` + UMD（`Vue` / `TDesign` / `echarts`）。禁止 `type="module"`、`import`、`fetch`、`XMLHttpRequest`、SPA 路由。多页用相对链接 `href="./detail.html?id=x"`。
2. **零裸值**：不出现 `#hex`、`rgb()`；颜色只用 `var(--spec-*)` / `var(--td-*)`；`padding/margin/gap` 只用 `var(--spec-space-*)`。
3. **三态齐全**：任何数据区必须有 loading / empty / error，且支持 `?state=loading|empty|error` 直接打开。

---

# 第一部分：怎么问

## 1.1 先判断走哪条路

| 用户说的话 | 走 |
|---|---|
| "给我个服务列表页"（没给细节） | **快速通道**：只问 3 个，其余全默认 |
| "我要一个工单列表，带状态筛选和分页" | **完整问卷**：23 问，分 3 轮 |
| "照这个截图做" | 先读图 → 只问图里看不出来的（字段含义、分页、套件） |
| "改一下刚才那个" | 不重新问，只确认改动点 |

**硬规则**：每问必须给默认值；用户回"默认 / 都默认 / 你定"就直接采用默认并继续。

## 1.2 快速通道（3 问）

```
1. 这个页面的数据实体是什么？列出要展示的字段（逗号分隔即可）
   默认：服务 / 名称、状态、环境、负责人、实例数、更新时间
2. 要分页吗？每页多少条？
   默认：要，10/20/50
3. 用哪套：标准后台 / 紧凑运维 / 大字版 / 指挥中心
   默认：标准后台
```
其余（主题浅色、官方蓝、14px、系统字体、3px 圆角、侧栏 5 项、三态齐全、**浓度 B 实心锚点**）全部按默认。

## 1.3 完整问卷（24 问 · 3 轮；第 24 问「视觉浓度」见 1.3b，与第 2 轮一起问）

> 一次只问**一轮**，等用户回答再问下一轮。不要把 23 问一次抛出。

**第 1 轮·骨架（6 问）**

| # | 问题 | 选项 | 默认 |
|---|---|---|---|
| 1 | 页面类型 | 列表 / 详情 / 表单 / 概览 / 大屏 / 指挥中心大屏 | 列表 |
| 2 | 页面标题 + 一句话用途 | 自由文本 | 取业务名 |
| 3 | 数据实体名（"服务""工单""设备"） | 自由文本 | — |
| 4 | 套件 | 标准后台 / 紧凑运维 / 大字版 / 指挥中心 | 标准后台 |
| 5 | 主题 | 浅色 / 深色 / 跟随系统 | 浅色 |
| 6 | 品牌主色 | hex 或留空 | 留空（官方蓝 `#0052d9`） |

**第 2 轮·视觉与字段（9 问）**

| # | 问题 | 选项 | 默认 |
|---|---|---|---|
| 7 | 字号基准 | 13 / 14 / 16 | 14 |
| 8 | 字体 | 系统栈（PingFang/微软雅黑）/ 思源黑体 / 数字用等宽 | 系统栈 |
| 9 | 圆角 | 直角 0 / 标准 3 / 圆润 6 | 标准 3 |
| 10 | 侧栏一级菜单（≤7 项） | 自由文本 | 概览/列表/记录/告警/设置 |
| 11 | 表格列（列名 + 类型：文本/数字/状态/时间/操作） | 自由文本 | — |
| 12 | 主标识列（可点进详情） | 列名 | 第 1 列 |
| 13 | 状态枚举与配色（如 运行中=绿/降级=黄/停止=灰） | 自由文本 | — |
| 14 | 需要行选择（多选批量）吗 | 要 / 不要 | 要 |
| 15 | 操作列放哪些动作（≤3 个，超出收下拉） | 自由文本 | 详情 / 日志 |

**第 3 轮·查询/分页/状态（8 问）**

| # | 问题 | 选项 | 默认 |
|---|---|---|---|
| 16 | 筛选条件（字段 + 控件，如 服务名=输入、状态=下拉、更新时间=日期范围） | 自由文本 | — |
| 17 | 需要"重置"按钮吗 | 要 / 不要 | 要 |
| 18 | 要分页吗 | 要 / 不要（≤20 条） | 要 |
| 19 | 分页样式 | 标准 / 简洁（上/下页）/ 迷你 / 无 | 标准 |
| 20 | 每页条数 | 10/20/50 | 10/20/50 |
| 21 | 需要跳页吗 | 要 / 不要 | 要 |
| 22 | 空态动作 | 新建 / 清空筛选 / 两者 | 新建 |
| 23 | 需要深色截图验收吗 | 要 / 不要 | 不要 |

> 筛选条件 > 5 个时，自动把第 6 个起收进"高级筛选"抽屉，并在回显里说明。

## 1.3b 视觉浓度（第 24 问 · 必问，与 1.3 同轮问完）

模板自带的 TDesign 浅色调**默认偏淡**：`t-tag variant="light"` 只有 8% 透明度底，表头 `#f5f5f5` 与卡片白相差 4%，整页只剩一个色阶分层。用户的第一反馈通常就是"颜色太淡/看不清"。所以浓度必须问，且必须落在**零裸值**的写法上。

| 档位 | 名字 | 状态标签 | 表头 / 分隔 | 侧栏选中 | 数字 |
|---|---|---|---|---|---|
| A | 官方淡 | `variant="light"` | `--spec-border-subtle` | 品牌色 1 阶底 | 常规 |
| B | 实心锚点（默认） | `variant="dark"` | 表头 `--spec-surface-sunken`，线 `--spec-border-strong` | 品牌色 7 阶实心底 + `--spec-text-anti` | 常规 |
| C | 强对比 | `variant="dark"` | 表头 `--spec-surface-component`，线 `--td-border-level-2-color` | 品牌色 8 阶实心底 | 主标识/实例/时间用 `class="spec-num"` + `--spec-text-1` |

硬约束：

- 只有这三档，**不接受**"你看着调"式微调；要换色就换品牌色阶（问 6），不许在页面里写 hex / rgb。
- 浓度 B/C 下，`theme="danger"` 的破坏性提示、`variant="dark"` 的状态标签，都必须在浅色底上**肉眼可读**，截图自查。
- 一页里同一类信息只能有一种浓度：状态标签全 dark 或全 light，不许混用。

## 1.4 收齐后必须回显（6 行）

```
将按此生成：
套件 = 标准后台 / 浅色 / 14px / 系统字体 / 3px
页面 = 服务列表（列表页）+ 侧栏 5 项
字段 = 名称(主标识) 状态 环境 负责人 实例 更新时间 + 操作(详情,日志)
查询 = 服务名(输入) 状态(下拉) 更新时间(日期范围) + 重置
分页 = 标准 · 10/20/50 · 跳页 · 空态=新建
浓度 = B 实心锚点（dark 标签 + 深表头 + 强边框）
```
用户确认后才生成。答案同步写进产物 HTML 顶部 `<!-- spec: {...} -->` 一行 JSON。

---

# 第二部分：怎么生成

## 2.1 选模板

| 页面类型 | 模板 | 关键结构 |
|---|---|---|
| 列表 | `assets/templates/list.html` | 筛选卡 → 工具栏 → 表格 → 分页 |
| 详情 | `assets/templates/detail.html` | 页头操作 → 指标卡 → Tabs |
| 表单 | `assets/templates/form.html` | 分区表单 → 动态行 → 抽屉 → 提交条 |
| 概览 | `assets/templates/overview.html` | 指标卡 → 折线/环图 → 表格 + 告警 |
| 大屏 | `assets/templates/screen.html` | 三栏面板 + 5 图 + scale 适配 |
| 指挥中心 | `assets/templates/screen-command.html` | 顶部 Tab + 6 配方（三段头/角标 KPI/环形仪表/排行条/告警卡/区域矩阵） |
| 不确定 | `list.html` | 覆盖 90% 组件组合 |

## 2.2 套件（改 `<html class>` 一项即可）

| 套件 | class | 字号 | 圆角 | 侧栏 | 适用 |
|---|---|---|---|---|---|
| 标准后台 | `spec-suite-standard` | 14 | 3px | 232px | 90% 业务页 |
| 紧凑运维 | `spec-suite-compact` | 13 | 3px | 232px | 大表格、运维 |
| 大字版 | `spec-suite-large` | 16 | 6px | 256px | 投屏、门店 |
| 指挥中心 | `spec-suite-command` | 14 | 3px | 无（顶部 Tab） | 1920×1080 大屏 |

## 2.2b 答案 → 写法（问 7/8/9 的落地通道）

套件已覆盖字号/圆角，但用户单选覆写时**必须**用叠加类，不许自己算值：

| 答案 | 写法（加在 `<html class>` 上） |
|---|---|
| 字号 13 / 14 / 16 | 选对应套件：`spec-suite-compact` / `standard` / `large` |
| 字体 = 系统栈 | `spec-font-system`（或省略，默认就是） |
| 字体 = 思源黑体 | `spec-font-source-han` |
| 字体 = 数字用等宽 | 套件不变，给数字单元加 `class="spec-num"` |
| 圆角 = 直角 | `spec-radius-flat` |
| 圆角 = 标准 3px | `spec-radius-standard`（或省略） |
| 圆角 = 圆润 6px | `spec-radius-round` |

组合示例：`<html lang="zh-CN" class="spec-suite-compact spec-font-source-han spec-radius-round" theme-mode="dark">`

**禁止**：页面里写 `style="font-size:15px"` 或 `border-radius:8px` 这类裸值——lint 会拦。

## 2.3 五步生成

1. 复制模板 → 改名（如 `order-list.html`）。
2. `<html>` 上的 `theme-mode` 与 `class="spec-suite-*"` 按答案改。
3. `<style id="spec-tokens">` **整段保留**，不许改、不许外链。
4. 替换 `<script>` 顶部的 `MOCK`（字段名 = 表格 `colKey`）。
5. 删除底部「模板调试」`div.spec-devbar`。

## 2.4 组装要点

- AppShell：`t-layout > t-aside + t-layout > t-header + t-content`；主区 **必须** `min-width: 0`。
- 批量按钮 `:disabled="!selectedKeys.length"`；破坏性操作套 `t-popconfirm` 写清后果。
- **状态色映射**：TDesign 没有 `error` 主题，错误态一律 `theme="danger"`；写 `error` 会静默变灰（浅底上几乎不可见）。
- **视觉浓度**：按 1.3b 的档位落地。默认 B 档 —— 状态标签 `variant="dark"`、表头 `--spec-surface-sunken`、线 `--spec-border-strong`、侧栏选中用品牌色 7 阶实心底；一律不许写 hex/rgb 换色。
- 图表只用 `echarts.init(el, specChartTheme(isScreen))`，禁止手写 `color: [...]`。
- 深色切换：`document.documentElement.setAttribute('theme-mode', 'light'|'dark')`，只有两个值。
- 大屏：`.spec-screen` + 1920×1080 + `translate(-50%,-50%) scale(s)`。

---

# 第三部分：怎么验

## 3.1 验证闭环（由执行者跑，用户不用敲命令）

```
生成 → node assets/tools/lint-page.mjs <页面> → 无头截图（浅色 + 深色 + 三态）
     → 有违规/异常就地自修 → 最多 3 轮 → 报结果
```

必须覆盖：
- `lint-page.mjs` 11 条规则（版本锁定 / file:// 安全 / 无裸 hex / 令牌用量 / 三态 / 标签闭合 / focus-visible / 间距刻度 / 无 emoji / 真链接 / a11y）
- 浏览器实开：`?state=ready|loading|empty|error`、`?theme=light|dark`、大屏加 `?noanim`
- 页面 `title` 会显示首个运行时错误——title 不是 JSON 诊断就说明有异常

## 3.2 交付时必须写清三档

- **PASS**：真跑过并看到的
- **PARTIAL**：跑了但只覆盖部分场景（说明覆盖了什么）
- **未验**：没跑过的，不许写成 PASS

例：`lint 11/11 PASS；浅色/深色截图 PASS；大屏 1920×1080 PASS；375px 移动端未验（本规范不承诺移动端）`。

---

# 第四部分：读哪个文件（默认一次最多 2 个）

| 你要做的事 | 读这个 |
|---|---|
| 查令牌名/色值/间距/大屏色 | `references/tokens.md` |
| 查某个组件的六段式规范 | `references/components.md`（索引）→ `references/components/<name>.md` |
| 拼页面套路（筛选区/详情分栏/表单分区/大屏配方） | `references/patterns.md` |
| 避免"AI 味"与已知事故 | `references/anti-patterns.md` |
| 查图标名 | `references/icons.md` |
| 升版本 / 离线交付 / 版本陷阱 | `references/versions.md` |

## 交付前 30 秒检查

- [ ] 双击打开无报错（title 是诊断 JSON 而非 `ERR:`）
- [ ] 三态 + 深色各看一遍
- [ ] lint 0 违规
- [ ] 没残留「模板调试」条
- [ ] 纯图标按钮都有 `aria-label`
- [ ] 批量按钮 disabled 态正确、空态有动作
- [ ] 浓度与回显一致（1.3b）；缩到 80% 仍能分清状态颜色和表头/内容

---

# 维护与来源

- 规范源仓库：`F:/code/fivenull/ui`（改令牌/模板/规范后在那里跑 `npm run build:skill` 再重装）
- 本 skill 是**已构建产物**：`assets/templates/*` 已内联令牌，直接可用；不要在本目录手改模板（会被下次构建覆盖）
- 只改 `references/*.md` 与 `SKILL.md` 是安全的（它们不在构建覆盖范围内）
- 升级依赖、换品牌色、重拍 golden：回源仓库做，见 `references/versions.md`
