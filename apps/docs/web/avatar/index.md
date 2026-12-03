# Avatar 头像

展示图片或文字头像。图片缺失或加载失败时显示替代内容。

## 引入

首次使用请先[引入公共样式](../../guide)。

```tsx
import { Avatar } from '@lego/ui-web'
```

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

常用参数如下，完整类型见 `AvatarProps`。默认值一栏的「—」表示可省略且未指定固定值。

| 属性       | 类型             | 默认值   | 说明             |
| ---------- | ---------------- | -------- | ---------------- |
| `src`      | `string`         | —        | 图片地址         |
| `alt`      | `string`         | 空字符串 | 图片替代文本     |
| `fallback` | `ReactNode`      | —        | 图片不可用时显示 |
| `size`     | `sm \| md \| lg` | md       | 头像尺寸         |
