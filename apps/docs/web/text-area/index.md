# TextArea 多行输入

适合只需要输入框的场景。需要可见标签、说明或校验时优先使用 TextField。

## 引入

首次使用请先[引入公共样式](../../guide)。

```tsx
import { TextArea } from '@lego/ui-web'
```

## 基本用法

用 onValueChange 接收文本，不需要解析事件。

<ReactDemo name="text-area" example="demo" key="text-area-demo">

<<< ./demo.tsx

</ReactDemo>

## 只读与禁用

只读内容可以复制，禁用控件不参与表单提交。

<ReactDemo name="text-area" example="advanced" key="text-area-advanced">

<<< ./advanced.tsx

</ReactDemo>

## API

常用参数如下，完整类型见 `TextAreaProps`。默认值一栏的「—」表示可省略且未指定固定值。

| 属性                   | 类型                      | 默认值 | 说明               |
| ---------------------- | ------------------------- | ------ | ------------------ |
| `value / defaultValue` | `string`                  | —      | 当前文本或初始文本 |
| `onValueChange`        | `(value: string) => void` | —      | 直接返回字符串     |
| `onChange`             | `ChangeEventHandler`      | —      | 原生输入事件       |
| `placeholder`          | `string`                  | —      | 空值提示           |
| `maxLength`            | `number`                  | —      | 长度上限           |
| `disabled / readOnly`  | `boolean`                 | false  | 禁用或只读         |
| `aria-label`           | `string`                  | —      | 没有关联标签时必填 |
| `rows`                 | `number`                  | —      | 初始行数           |
