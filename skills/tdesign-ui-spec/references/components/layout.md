# Layout（页面骨架 / AppShell）

## 1. 结构与职责
- **拥有**：侧栏、顶栏、内容区的三块几何关系与滚动归属。
- **不拥有**：导航项（Menu）、面包屑内容、页面内容的最大宽度策略（由内容区自己决定）。
- **边界**：大屏页面**不使用**本骨架（顶部 Tab 导航 + 全屏画布）。

## 2. 视觉·尺寸·Token
| 项 | 值 |
|---|---|
| 结构 | `t-layout > t-aside + t-layout > (t-header + t-content)` |
| 侧栏宽度 | `var(--spec-shell-aside-width)` |
| 顶栏高度 | `var(--spec-shell-header-height)`（56px） |
| 内容区内距 | `var(--spec-page-pad)`（24px） |
| 页面底色 | `var(--spec-surface-page)` |
| 卡片底色 | `var(--spec-surface-container)` |
| 分隔线 | `1px solid var(--spec-border-subtle)` |

必配三行 CSS（缺一行就会出事故）：
```css
.spec-aside { flex: 0 0 var(--spec-shell-aside-width); width: var(--spec-shell-aside-width); }
.spec-shell > .t-layout { flex: 1 1 auto; min-width: 0; }   /* 少了它侧栏被挤成 1px */
.spec-content { min-width: 0; overflow-y: auto; overflow-x: hidden; }
```

## 3. 状态与组合
- 滚动归属：**只有内容区滚动**；侧栏与顶栏固定；不允许整页出现第二条滚动条。
- 高度：外层 `height: 100vh`，内容区 `overflow-y: auto`；不使用 `min-height: 100vh`（会出现双滚动）。
- 页面结构顺序固定：页头（标题 + 统计 + 主操作）→ 内容卡片 → 底部操作条（如有）。

## 4. 交互与动态
- 折叠侧栏时内容区宽度动画 `200ms`，期间不触发图表 resize 抖动（结束后再 resize）。
- 浏览器窗口 resize 时图表 `resize()` 去抖 `150ms`。
- 深色切换只改 `theme-mode` 属性，不重排布局。

## 5. 响应式·溢出·降级
- ≥ 1440px：侧栏 232px 常驻。
- 1024–1440px：侧栏可折叠。
- < 1024px：侧栏折叠为图标条；< 768px：侧栏转为抽屉。
- 内容区最小宽度 0，靠卡片内部滚动兜底，禁止页面级横向滚动。

## 6. 不支持清单
- 不支持 `position: fixed` 手搓侧栏。
- 不支持侧栏内再嵌 `t-layout`。
- 不支持顶部与侧边两套并存的主导航。
- 不支持内容区固定 `width: 1440px`（会在 1280 屏出现横向滚动）。
