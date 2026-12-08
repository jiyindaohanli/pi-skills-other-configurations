# 反模式清单（"AI 味"与常见事故）

违反任意一条，页面就不像人做的。

## 视觉

| 反模式 | 为什么错 | 改成 |
|---|---|---|
| 页面里写 `#3B82F6`、`rgb(59,130,246)` | 脱离令牌，深色模式直接崩 | `var(--td-brand-color-7)` / `var(--spec-status-success)` |
| 自造 12px 卡片圆角、16px 大间距 | 与 TDesign 的 3/6px、4 的倍数打架 | `var(--spec-radius-md)`、`var(--spec-space-4)` |
| 卡片套卡片套卡片 | 视觉噪音，层级失效 | 一层容器卡 + 内部只用分隔线 |
| 每个区块都加阴影 | 阴影是层级信息，不是装饰 | 只有浮层（弹窗/抽屉/下拉）用 `--td-shadow-*` |
| 主色铺满整个头部 | TDesign 是"白底 + 蓝色操作"，不是蓝色后台 | 头部保持 `--spec-surface-container` |
| 渐变按钮、发光边框（业务页） | 与 TDesign 组件指纹冲突 | 只在 `.spec-screen` 里用发光 |
| `t-tag` 写 `theme="error"` | 不报错，静默降级成灰色，浅色底上几乎看不见；必须用 `danger` | `theme="danger"` |
| 状态标签全部 `variant="light"` + 表头与卡片同色 | 整页发灰、层级只剩一个色阶（用户原话：颜色太淡） | 按 `SKILL.md` 1.3b 选浓度档；默认 B：`variant="dark"` + 表头 `--spec-surface-sunken` + 线 `--spec-border-strong` |
| 靠调低/调高透明度做层次 | 浅色底上直接糊掉，深色模式反过来翻车 | 层次用表面色（page / container / sunken / component）+ 线强/弱两级 |
| 图标用 emoji | 跨平台渲染不一致、无法着色 | `<t-icon>`，见 `icons.md` |
| 字号 13/14/15/16 混着来 | 节奏乱 | 正文 14、辅助 12/13、标题 16/20 |

## 布局

| 反模式 | 为什么错 | 改成 |
|---|---|---|
| 主区没写 `min-width: 0` | 侧栏被挤成 1px（真实踩过） | `.spec-shell > .t-layout { min-width: 0 }` |
| 用 `position: fixed` 做侧栏 | 滚动、高度、层级全失控 | `t-layout` + `t-aside` |
| 固定 `width: 1440px` 容器 | 1280 笔记本横向滚动 | 流式 + `max-width` |
| 表格列宽全靠自动 | 数字列右对齐后错位 | 显式 `width` + 关键列 `fixed` |
| 大屏用响应式流式布局 | 4K 上变成漂浮卡片 | 1920×1080 + `scale()` |
| 一屏塞 8 张图 | 没人看得清 | 大屏 ≤ 5 张，业务页 ≤ 3 张 |

## 交互与状态

| 反模式 | 为什么错 | 改成 |
|---|---|---|
| 只有"正常态" | 真实数据一定会空/失败 | loading / empty / error 三态齐全 |
| 空态只写"暂无数据" | 用户不知道下一步 | 空态必须带动作（新建 / 清空筛选） |
| 批量按钮常亮 | 点了没反应，像坏了 | `:disabled="!selectedKeys.length"` |
| 破坏性操作没有二次确认 | 误删 | `t-popconfirm` 且写清后果 |
| 提交按钮不 loading | 重复提交 | `:loading` |
| 表单校验只在顶部提示 | 不知道错在哪 | 就地 `t-form-item` 错误提示 |
| `href="javascript:void(0)"` / `href="#"` | 无法新开标签、键盘不可用 | 真实 `href="./detail.html?id=x"` |
| 只在 `hover` 里暴露信息 | 触屏/键盘拿不到 | 常显或可聚焦 |

## 技术（file:// 铁律）

| 反模式 | 后果 |
|---|---|
| `<script type="module">` / `import` | `file://` 下被 CORS 拦，页面白屏 |
| `fetch('./mock.json')` | `file://` 下报 Cross origin requests are only supported for HTTP |
| `@latest` / `@next` | 明天打开就坏 |
| 引 `tdesign-icons-vue-next` UMD | 多 3.5MB，且本体内置了图标 |
| 自闭合 `<t-icon name="x" />` | in-DOM 模板被解析错，后面内容被吞 |
| 用 `v-html` 渲染用户数据 | XSS |

## 文案

| 反模式 | 改成 |
|---|---|
| "操作成功" | "已提交，进入发布流水线"（说清发生了什么） |
| "错误：500" | "服务列表加载失败，网关返回 502，请稍后重试" |
| 中英混排无空格 | "共 128 个服务"（数字与中文之间留空格） |
| 按钮写 "确定" | 写动作："提交发布" / "停止服务" |
