# Description 字段说明

为字段提供填写说明。常规表单直接使用 TextField 的 description 属性即可。

## 引入

首次使用请先[引入公共样式](../../guide)。

```tsx
import { Description } from '@lego/ui-web'
```

## 基本用法

自定义字段结构时放在 TextField 内，由字段建立可访问关联。

<ReactDemo name="description" example="demo" key="description-demo">

<<< ./demo.tsx

</ReactDemo>

## 字段简写

把文字交给 TextField 自动生成关联节点。

<ReactDemo name="description" example="advanced" key="description-advanced">

<<< ./advanced.tsx

</ReactDemo>

## API

常用参数如下，完整类型见 `DescriptionProps`。默认值一栏的「—」表示可省略且未指定固定值。

| 属性        | 类型        | 默认值 | 说明       |
| ----------- | ----------- | ------ | ---------- |
| `children`  | `ReactNode` | —      | 展示内容   |
| `className` | `string`    | —      | 自定义布局 |
