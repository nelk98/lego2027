# Chip 状态标签

用简短文字标记状态，避免只依靠颜色传达含义。

## 引入

首次使用请先[引入公共样式](../../guide)。

```tsx
import { Chip } from '@lego/ui-web'
```

## 基本用法

直接传入状态文字。

<ReactDemo name="chip" example="demo" key="chip-demo">

<<< ./demo.tsx

</ReactDemo>

## 多种状态

同一列表使用一致的标签尺寸。

<ReactDemo name="chip" example="advanced" key="chip-advanced">

<<< ./advanced.tsx

</ReactDemo>

## API

常用参数如下，完整类型见 `ChipProps`。默认值一栏的「—」表示可省略且未指定固定值。

| 属性       | 类型                   | 默认值    | 说明     |
| ---------- | ---------------------- | --------- | -------- |
| `color`    | `ChipProps["color"]`   | default   | 语义色   |
| `variant`  | `ChipProps["variant"]` | secondary | 强调程度 |
| `size`     | `sm \| md \| lg`       | md        | 尺寸     |
| `children` | `ReactNode`            | —         | 展示内容 |
