# Avatar 头像

展示图片或文字头像。图片缺失或加载失败时显示替代内容。

## 基本用法

没有图片时直接传 fallback。

<ReactDemo name="avatar" example="demo" key="avatar-demo">

<<< ./demo.tsx

</ReactDemo>

## 图片与尺寸

提供可读的 alt 和明确的备用文字。

<ReactDemo name="avatar" example="advanced" key="avatar-advanced">

<<< ./advanced.tsx

</ReactDemo>

## API

| 属性       | 类型             | 默认值   | 说明             |
| ---------- | ---------------- | -------- | ---------------- |
| `src`      | `string`         | —        | 图片地址         |
| `alt`      | `string`         | 空字符串 | 图片替代文本     |
| `fallback` | `ReactNode`      | —        | 图片不可用时显示 |
| `size`     | `sm \| md \| lg` | md       | 头像尺寸         |
