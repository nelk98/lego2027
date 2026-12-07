# Alert 状态提示

在页面内持续展示操作结果或风险提示。

## 基本用法

状态图标随 status 自动生成。

<ReactDemo name="alert" example="demo" key="alert-demo">

<<< ./demo.tsx

</ReactDemo>

## 重试操作

失败时提供恢复入口。

<ReactDemo name="alert" example="advanced" key="alert-advanced">

<<< ./advanced.tsx

</ReactDemo>

## API

| 属性          | 类型                   | 默认值  | 说明           |
| ------------- | ---------------------- | ------- | -------------- |
| `status`      | `AlertProps["status"]` | default | 状态和对应图标 |
| `title`       | `ReactNode`            | —       | 简短结论       |
| `description` | `ReactNode`            | —       | 原因或建议     |
| `children`    | `ReactNode`            | —       | 展示内容       |
