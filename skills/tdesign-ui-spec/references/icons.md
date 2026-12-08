# 图标

TDesign 本体启动时会把整套图标 sprite 注入 DOM，`<t-icon name="...">` 直接可用，**不需要额外装图标包**。

## 用法
```html
<t-icon name="add"></t-icon>
<t-button variant="text" shape="square" aria-label="列设置">
  <template #icon><t-icon name="setting"></t-icon></template>
</t-button>
```

## 硬规则
1. **禁止 emoji 当图标**（lint R9 会拦）。
2. **纯图标按钮必须带 `aria-label`**。
3. in-DOM 模板里必须显式闭合：`<t-icon name="x"></t-icon>`，写 `<t-icon name="x" />` 会被浏览器解析成开标签，后面的内容全被吞进去。
4. 图标只做辅助，不承担唯一语义（颜色/形状之外要有文字）。

## 允许的图标名单（按场景）
| 场景 | 图标名 |
|---|---|
| 导航 | dashboard / server / cloud-upload / notification / setting / user-circle |
| 操作 | add / delete / edit-1 / refresh / download / upload / poweroff / history / search / filter |
| 状态 | check-circle / error-circle / info-circle / time / loading |
| 方向 | chevron-left / chevron-right / chevron-down / arrow-up / arrow-down |
| 数据 | chart-bubble / chart-line / chart-pie / data-view |
| 其他 | help-circle / moon / sunny / link / copy / lock-on |

名单外的图标先用官方图标名在 https://tdesign.tencent.com/vue-next/components/icon 找到再写入本表，不要凭想象拼名字。
