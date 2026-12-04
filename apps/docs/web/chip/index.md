# Chip 状态标签

用简短文字标记状态，避免只依靠颜色传达含义。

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

| 属性       | 类型                   | 默认值    | 说明     |
| ---------- | ---------------------- | --------- | -------- |
| `color`    | `ChipProps["color"]`   | default   | 语义色   |
| `variant`  | `ChipProps["variant"]` | secondary | 强调程度 |
| `size`     | `sm \| md \| lg`       | md        | 尺寸     |
| `children` | `ReactNode`            | —         | 展示内容 |
