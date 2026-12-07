# TextArea 多行文本

输入备注、反馈等多行内容。文字从顶部开始排列。

## 输入多行消息

点击消息框开始填写，回车可换行。默认高度为 128 个独立像素。

<<< ./demo.tsx

## API

| 属性                 | 类型                                  | 默认值  | 说明                                 |
| -------------------- | ------------------------------------- | ------- | ------------------------------------ |
| `value`              | `string`                              | —       | 受控文本，配合 `onChangeText` 回写。 |
| `defaultValue`       | `string`                              | —       | 仅用于设置非受控输入的初始文本。     |
| `onChangeText`       | `(text: string) => void`              | —       | 编辑后返回整段文本。                 |
| `disabled`           | `boolean`                             | `false` | 禁用编辑并降低不透明度。             |
| `editable`           | `boolean`                             | `true`  | 设为 `false` 可阻止编辑。            |
| `invalid`            | `boolean`                             | `false` | 用错误色标记边框。                   |
| `accessibilityLabel` | `string`                              | —       | 为输入框提供屏幕阅读器可读的名称。   |
| `placeholder`        | `string`                              | —       | 空值提示。                           |
| `maxLength`          | `number`                              | —       | 原生输入长度上限。                   |
| `textAlignVertical`  | `TextInputProps["textAlignVertical"]` | `top`   | 文本沿垂直方向的对齐方式。           |
| `style`              | `TextInputProps["style"]`             | —       | 可覆盖默认高度。                     |
