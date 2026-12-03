# TextField 文本字段

带可见标签、说明和校验信息的文本输入。单行和多行共用字符串回调。

## 引入

首次使用请先[引入公共样式](../../guide)。

```tsx
import { TextField } from '@lego/ui-web'
```

## 基本用法

输入标题时同步更新字数。

<ReactDemo name="text-field" example="demo" key="text-field-demo">

<<< ./demo.tsx

</ReactDemo>

## 多行与校验

输入两个字符后错误消失。

<ReactDemo name="text-field" example="advanced" key="text-field-advanced">

<<< ./advanced.tsx

</ReactDemo>

## API

常用参数如下，完整类型见 `TextFieldProps`。默认值一栏的「—」表示可省略且未指定固定值。

| 属性           | 类型                      | 默认值   | 说明                                  |
| -------------- | ------------------------- | -------- | ------------------------------------- |
| `label`        | `string`                  | —        | 可见标签，省略时提供 aria-label       |
| `placeholder`  | `string`                  | —        | 空值提示                              |
| `description`  | `string`                  | —        | 辅助说明                              |
| `error`        | `string`                  | —        | 非空时标记无效并关联提示              |
| `disabled`     | `boolean`                 | 继承配置 | 禁用交互，显式 false 可覆盖父级       |
| `variant`      | `primary \| secondary`    | 随层级   | 默认 Surface 或 Card 内使用 secondary |
| `name`         | `string`                  | —        | 表单提交字段名                        |
| `value`        | `string`                  | —        | 受控值                                |
| `defaultValue` | `string`                  | —        | 非受控初始值                          |
| `onChange`     | `(value: string) => void` | —        | 返回新值                              |
| `multiline`    | `boolean`                 | false    | 改用多行输入                          |
| `rows`         | `number`                  | —        | 多行时的初始行数                      |
| `maxLength`    | `number`                  | —        | 最大输入长度                          |

## 使用注意

受控时在 onChange 中更新 value。传入 children 会替换自动生成的字段内容，适合需要自定义布局的场景。
