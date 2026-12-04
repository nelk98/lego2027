# Link 链接

页面导航或锚点跳转使用链接。执行操作使用 Button。

## 基本用法

跳转到本页参数表。

<ReactDemo name="link" example="demo" key="link-demo">

<<< ./demo.tsx

</ReactDemo>

## 新窗口

在文本中提示新窗口，并声明安全的链接关系。

<ReactDemo name="link" example="advanced" key="link-advanced">

<<< ./advanced.tsx

</ReactDemo>

## API

| 属性       | 类型        | 默认值 | 说明       |
| ---------- | ----------- | ------ | ---------- |
| `href`     | `string`    | —      | 目标地址   |
| `target`   | `string`    | —      | 浏览上下文 |
| `rel`      | `string`    | —      | 链接关系   |
| `children` | `ReactNode` | —      | 展示内容   |
