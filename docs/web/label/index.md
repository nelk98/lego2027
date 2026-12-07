# Label 字段标签

为字段提供可见名称。常规表单直接使用 TextField 的 label 属性即可。

## 基本用法

自定义字段结构时放在 TextField 内，由字段建立可访问关联。

<ReactDemo name="label" example="demo" key="label-demo">

<<< ./demo.tsx

</ReactDemo>

## 字段简写

把文字交给 TextField 自动生成关联节点。

<ReactDemo name="label" example="advanced" key="label-advanced">

<<< ./advanced.tsx

</ReactDemo>

## API

| 属性       | 类型        | 默认值 | 说明                    |
| ---------- | ----------- | ------ | ----------------------- |
| `children` | `ReactNode` | —      | 展示内容                |
| `htmlFor`  | `string`    | —      | 独立使用时指向输入框 id |
