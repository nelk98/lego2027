# Card 卡片

用标题、说明、正文和底部操作组成内容卡片。

## 引入

首次使用请先[引入公共样式](../../guide)。

```tsx
import { Card } from '@lego/ui-web'
```

## 基本用法

直接传入标题和说明，正文放在 children 中。

<ReactDemo name="card" example="demo" key="card-demo">

<<< ./demo.tsx

</ReactDemo>

## 底部操作

footer 可以放按钮或链接。

<ReactDemo name="card" example="advanced" key="card-advanced">

<<< ./advanced.tsx

</ReactDemo>

## API

常用参数如下，完整类型见 `CardProps`。默认值一栏的「—」表示可省略且未指定固定值。

| 属性                  | 类型                                              | 默认值  | 说明       |
| --------------------- | ------------------------------------------------- | ------- | ---------- |
| `title / description` | `ReactNode`                                       | —       | 标题与说明 |
| `footer`              | `ReactNode`                                       | —       | 底部操作   |
| `variant`             | `default \| secondary \| tertiary \| transparent` | default | 表面层级   |
| `children`            | `ReactNode`                                       | —       | 展示内容   |
