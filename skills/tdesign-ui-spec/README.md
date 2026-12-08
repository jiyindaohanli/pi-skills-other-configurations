# tdesign-ui-spec

TDesign（Vue3）管理端页面生成规范 Skill。产出物是**单个可双击打开的 HTML**：不装依赖、不起服务、不构建。

## 内容

| 路径 | 说明 |
|---|---|
| `SKILL.md` | 技能入口：先问后做的问卷、生成五步、验证闭环 |
| `references/tokens.md` | 设计令牌（颜色/间距/大屏色板） |
| `references/components.md` + `components/*.md` | 组件六段式规范 |
| `references/patterns.md` | 页面套路（筛选区 / 详情分栏 / 表单分区 / 大屏配方） |
| `references/anti-patterns.md` | 已知事故与"AI 味"清单 |
| `references/icons.md` | 图标名 |
| `references/versions.md` | 版本锁定与升级 |
| `assets/templates/*.html` | 6 套已内联令牌的页面模板（list / detail / form / overview / screen / screen-command） |
| `assets/tools/lint-page.mjs` | 11 条规则的页面 lint |
| `assets/vendor/*` | 离线 UMD 依赖：vue.global.prod / tdesign.min (js+css) / echarts.min |

## 三条硬规则

1. **单文件 + classic script**：只允许 `<script src>` + UMD，禁止 `type="module"` / `import` / `fetch`。
2. **零裸值**：不写 `#hex`、`rgb()`；颜色只用 `var(--spec-*)` / `var(--td-*)`，间距只用 `var(--spec-space-*)`。
3. **三态齐全**：数据区必须有 loading / empty / error，且支持 `?state=loading|empty|error`。

## 使用

把本目录放到 agent 的 skills 目录下即可（例如 `~/.pi/agent/skills/tdesign-ui-spec`）。触发口令：

> 出页面 / 按规范出页 / 做个后台页 / 出个大屏 / 套 TDesign 做

## 校验

```bash
node assets/tools/lint-page.mjs <页面.html>
```

## 来源

规范源仓库：`F:/code/fivenull/ui`。本仓库是**已构建产物**（模板已内联令牌）——不要在 `assets/templates/*` 手改，会被下次 `npm run build:skill` 覆盖；只改 `references/*.md` 与 `SKILL.md` 是安全的。
