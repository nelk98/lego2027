# Surface 表面层

为内容提供 HeroUI 表面和层级上下文。

## 基本用法

次级背景区分嵌套内容。

<ReactDemo name="surface" example="demo" key="surface-demo">

<<< ./demo.tsx

</ReactDemo>

## 字段适配

默认 Surface 内的 Lego 字段自动使用 secondary。

<ReactDemo name="surface" example="advanced" key="surface-advanced">

<<< ./advanced.tsx

</ReactDemo>

## API

| 属性       | 类型                                              | 默认值  | 说明     |
| ---------- | ------------------------------------------------- | ------- | -------- |
| `variant`  | `default \| secondary \| tertiary \| transparent` | default | 表面层级 |
| `children` | `ReactNode`                                       | —       | 展示内容 |
