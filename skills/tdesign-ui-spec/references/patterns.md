# 页面套路（可直接抄的结构）

所有套路都建立在同一套令牌上：间距用 `--spec-space-*`，表面用 `--spec-surface-*`，文本用 `--spec-text-*`。

## 1. AppShell（每个业务页的底座）

```html
<t-layout class="spec-shell">
  <t-aside class="spec-aside">
    <div class="spec-brand"><span class="spec-brand__mark"></span><span>产品名</span></div>
    <div class="spec-nav">
      <t-menu v-model="nav" theme="light" width="100%">
        <t-menu-item value="a"><template #icon><t-icon name="dashboard"></t-icon></template>概览</t-menu-item>
      </t-menu>
    </div>
  </t-aside>
  <t-layout>
    <t-header class="spec-header">
      <t-breadcrumb>…</t-breadcrumb>
      <div class="spec-header__actions">深色切换 / 帮助 / 用户</div>
    </t-header>
    <t-content class="spec-content">…页面…</t-content>
  </t-layout>
</t-layout>
```

必配 CSS：
```css
.spec-aside { flex: 0 0 var(--spec-shell-aside-width); width: var(--spec-shell-aside-width); }
.spec-shell > .t-layout { flex: 1 1 auto; min-width: 0; }   /* 少了这行侧栏会被挤成 1px */
```

## 2. 列表页

顺序固定：**页头 → 筛选卡 → 列表卡（工具栏 / 表格 / 分页）**

- 页头：标题 + 一句话统计（`共 N 个，同步于 …`）+ 主操作（新建）。
- 筛选卡：`t-form layout="inline"`，≤ 5 个条件，最后一格放查询/重置。
- 工具栏：批量按钮（`disabled` 绑 `!selectedKeys.length`）+ 右侧「已选 N 项」/ 刷新时间。
- 表格 → 分页放在同一个卡里，用 `spec-card--flush` 去掉内边距。

状态优先级：`loading > error > empty > ready`，四者互斥，用同一个 `state` 变量驱动。

## 3. 详情页

- 页头：返回链接 + 标题（带状态 Tag）+ 元信息一行 + 右侧操作（回滚/重启/停止）。
- 指标卡组：4 个，`grid-template-columns: repeat(4, minmax(0,1fr))`（1280 以下降 2 列）。
- Tabs：概览（Descriptions 3fr + 事件 2fr 双栏）/ 实例（表格）/ 日志（`pre`）/ 配置（`pre`）。

## 4. 表单页

- 分区：基本信息 → 运行配置 → 环境变量（可增删行）→ 底部 sticky 提交条。
- 校验：`t-form :rules` + `name`；提交时 `ctx.validateResult !== true` 直接拦。
- 次级配置走抽屉，不要另开页面。
- 提交按钮必须 `:loading`，避免重复提交。

## 5. 概览页

- 指标卡组（带环比箭头：`--spec-status-success` / `--spec-status-error`）。
- 上排：趋势折线（3fr）+ 分布环图（2fr）。
- 下排：最近记录表格（3fr）+ 待处理列表（2fr）。
- 图表初始化见下节。

## 6. 大屏

- 整屏套 `.spec-screen`，固定 1920×1080，`transform: translate(-50%,-50%) scale(s)` 等比铺满：
```js
const s = Math.min(innerWidth / 1920, innerHeight / 1080);
el.style.transform = `translate(-50%, -50%) scale(${s})`;
```
- 三栏：左 460 / 中自适应 / 右 460，`gap: var(--spec-space-4)`。
- 面板：`.spec-panel`（深蓝渐变 + 1px 描边 + 微光），标题栏左侧 3px 高亮条。
- 中央 KPI 数字 34px + `text-shadow` 微光；事件列表 4 条封顶。
- 终端：`.spec-devbar` 调试条**必须删掉**。

## 7. 图表（ECharts）

```html
<script src="https://unpkg.com/echarts@5.5.1/dist/echarts.min.js"></script>
<!-- 模板里已经内联了 chart-theme -->
```

```js
specRegisterChartThemes(echarts);                       // 只调一次
const theme = specChartTheme(isScreen);                  // 'spec-light' | 'spec-dark' | 'spec-screen'
const inst = echarts.init(el, theme);
inst.setOption({ animation: ANIM, series: [{ type: 'line', data }] });
```

- 禁止手写 `color: [...]`，色板来自主题。
- 切换深浅色后必须 `dispose()` 再 `init()`（主题变了要重建实例）。
- `resize` 事件要重绘；`?noanim` 时 `animation: false`（golden 截图用）。
- 系列 > 6 条就换图或聚合，不要靠调色板硬塞。

## 8. 三态与 URL 开关

每个模板都支持：`?state=ready|loading|empty|error`、`?theme=light|dark`、`?noanim`。
自检和截图都用这几个参数，不要手动点。

套件不靠 URL，改 `<html class="spec-suite-*>">` 一项即可。

## 9. 指挥中心大屏（6 个配方）

源头是已验收的 `dikong-ui` 暗色大屏，令牌已并入 `.spec-screen--command`（`--spec-screen-panel / -border / -accent-focus / -severity-high / -severity-mid / -table-header`）。
**不要自己调色**，只用这些变量。

### ① 三段式面板头

英文 kicker + 中文标题 + 右侧元信息，底部一条 1px 分隔线。

```html
<div class="cmd-panel__head">
  <div class="cmd-panel__titles">
    <span class="cmd-panel__kicker">Regional Overview</span>
    <h2 class="cmd-panel__title">区域总览</h2>
  </div>
  <div class="cmd-panel__meta">当前聚焦 全部 15 个区域</div>
</div>
```

### ② 四角括号 KPI

四角各一个 12×12 的 1px 括号（伪元素 2 个 + 显式 span 2 个），数值带微光。

```css
.cmd-kpi::before { left:0; top:0; border-right:0; border-bottom:0; }   /* 左上 */
.cmd-kpi::after  { right:0; bottom:0; border-left:0; border-top:0; }    /* 右下 */
.cmd-kpi__corner--tr / --bl { /* 显式 span 补另两角 */ }
.cmd-kpi__value { text-shadow: 0 0 14px rgba(0,174,255,.55); }
```

### ③ 环形仪表

不用图表库：SVG 圆 + `stroke-dasharray` / `stroke-dashoffset`，环心放百分比。

```js
const c = 2 * Math.PI * 52;
dashArray = c;  dashOffset = c * (1 - percent / 100);
```

### ④ 排行条

序号徽标（菱形 clip-path）+ 名称 + 堆叠条（3 系列）+ 右端总计值 + **与条形列对齐**的刻度轴。

刻度轴必须和条形用同一套 grid 列宽，不能靠 `padding-left` 硬推（会漂）。

```css
.cmd-rank__axis { display:grid; grid-template-columns: 32px 92px minmax(0,1fr) 52px; gap: var(--spec-space-2); }
```

### ⑤ 告警卡片

左侧 3px 严重度色条 + 图标块 + 「类型/标题/地点/时间」四行 + 右上严重度 Tag（紧急/一般）。
紧急卡片的时间写「已超时 HH:MM:SS」并用 `--spec-screen-severity-high`。

### ⑥ 顶部 Tab 主导航

`grid-template-columns: 420px 1fr 420px`（品牌区 / Tab 居中 / 状态区），激活项底部渐变指示条。

## 10. 能力边界（明确不做）

- **六边形地图 / 地理可视化**：本规范不含投影、缩放、区域拓扑。需要时另接 ECharts 地图或自建 SVG，并说明它是业务可视化而不是 UI 规范的一部分。
- 大屏里的表格：`.spec-screen` 只覆盖 `--spec-*`，TDesign 组件底色仍是官方暗色中性灰（`#242424`），不是深蓝面板色；需要表格时用指挥中心的 `.cmd-table` 自建。
