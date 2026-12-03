# Separator 分隔线

分隔相邻内容或操作组。

## 引入

首次使用请先[引入公共样式](../../guide)。

```tsx
import { Separator } from '@lego/ui-web'
```

## 基本用法

水平分隔两组信息。

<ReactDemo name="separator" example="demo" key="separator-demo">

<<< ./demo.tsx

</ReactDemo>

## 垂直分隔

父级提供高度并横向排列。

<ReactDemo name="separator" example="advanced" key="separator-advanced">

<<< ./advanced.tsx

</ReactDemo>

## API

常用参数如下，完整类型见 `SeparatorProps`。默认值一栏的「—」表示可省略且未指定固定值。

| 属性          | 类型                     | 默认值     | 说明     |
| ------------- | ------------------------ | ---------- | -------- |
| `orientation` | `horizontal \| vertical` | horizontal | 分隔方向 |
| `className`   | `string`                 | —          | 布局样式 |
