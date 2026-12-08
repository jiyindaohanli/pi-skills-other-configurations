# 版本与依赖

| 包 | 锁定版本 | 用途 |
|---|---|---|
| vue | 3.5.46 | 全局构建 `vue.global.prod.js`（classic script） |
| tdesign-vue-next | 1.20.11 | 组件库 UMD `tdesign.min.js` + `tdesign.min.css` |
| echarts | 5.5.1 | 仅 `overview` / `screen` 模板需要 |

## 铁律
- 只允许改版本号，**不许**改 `@latest` / `@next`。
- 不许引 `tdesign-icons-vue-next`（3.5MB）——TDesign 本体已内置图标 sprite，`<t-icon>` 直接可用。
- 不许把 `type="module"`、`import`、`fetch`、`XMLHttpRequest` 写进页面（`file://` 会被 CORS 拦死）。

## 离线交付（现场无网）
默认模板引 CDN。需要离线时，只做 3 处替换，并把 `assets/vendor/` 整个目录拷到页面同级：

```
https://unpkg.com/tdesign-vue-next@1.20.11/dist/tdesign.min.css  ->  ./vendor/tdesign.min.css
https://unpkg.com/vue@3.5.46/dist/vue.global.prod.js                          ->  ./vendor/vue.global.prod.js
https://unpkg.com/tdesign-vue-next@1.20.11/dist/tdesign.min.js ->  ./vendor/tdesign.min.js
https://unpkg.com/echarts@5.5.1/dist/echarts.min.js                      ->  ./vendor/echarts.min.js   (仅图表页)
```

## 升级 TDesign 的对账清单
1. 改 `tokens/tokens.json` 里的 `pins.tdesign-vue-next`
2. `npm run vendor:force` → `npm run build:tokens`（品牌阶梯 diff 必须为 0，否则先跑 `npm run brand -- --sync`）
3. `npm run build:skill` → `node scripts/lint-page.mjs` 全部通过
4. 5 个模板逐个目视比对 `templates/golden/`

## 已知版本差异陷阱
- 品牌阶梯的**基准色是第 7 阶**（不是第 6 阶）：`--td-brand-color-7: #0052d9`，hover=6，active=8。
- 暗色不是"深蓝"而是中性灰（`--td-gray-color-14: #181818`）。大屏的深蓝底必须走 `.spec-screen` 覆盖层。
