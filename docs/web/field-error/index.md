# FieldError 校验提示

为字段提供错误提示。常规表单直接使用 TextField 的 error 属性即可。

## 基本用法

输入用户名后移开焦点。少于两个字符时显示错误，补足后提示立即消失。

<ReactDemo name="field-error" example="demo" key="field-error-demo">

<<< ./demo.tsx

</ReactDemo>

## 字段简写

已知名称被占用时，可直接传入 error 展示错误状态。

<ReactDemo name="field-error" example="advanced" key="field-error-advanced">

<<< ./advanced.tsx

</ReactDemo>

## API

| 属性        | 类型        | 默认值 | 说明       |
| ----------- | ----------- | ------ | ---------- |
| `children`  | `ReactNode` | —      | 展示内容   |
| `className` | `string`    | —      | 自定义布局 |
