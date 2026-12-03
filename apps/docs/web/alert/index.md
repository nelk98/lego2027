# Alert 状态提示

在页面内持续展示操作结果或风险提示。

## 引入

首次使用请先[引入公共样式](../../guide)。

```tsx
import { Alert } from '@lego/ui-web'
```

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

常用参数如下，完整类型见 `AlertProps`。默认值一栏的「—」表示可省略且未指定固定值。

| 属性          | 类型                   | 默认值  | 说明           |
| ------------- | ---------------------- | ------- | -------------- |
| `status`      | `AlertProps["status"]` | default | 状态和对应图标 |
| `title`       | `ReactNode`            | —       | 简短结论       |
| `description` | `ReactNode`            | —       | 原因或建议     |
| `children`    | `ReactNode`            | —       | 展示内容       |
