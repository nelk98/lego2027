# Badge 角标

在头像或其他元素旁展示计数。

## 基本用法

给目标元素补充完整的可访问名称。

<ReactDemo name="badge" example="demo" key="badge-demo">

<<< ./demo.tsx

</ReactDemo>

## 上限与零值

大数字缩写，零值默认隐藏。

<ReactDemo name="badge" example="advanced" key="badge-advanced">

<<< ./advanced.tsx

</ReactDemo>

## API

| 属性            | 类型                  | 默认值  | 说明               |
| --------------- | --------------------- | ------- | ------------------ |
| `count`         | `number`              | —       | 非负计数           |
| `overflowCount` | `number`              | 99      | 超过时显示上限加号 |
| `showZero`      | `boolean`             | false   | 显示零值           |
| `color`         | `BadgeProps["color"]` | default | 语义颜色           |
| `children`      | `ReactNode`           | —       | 展示内容           |
