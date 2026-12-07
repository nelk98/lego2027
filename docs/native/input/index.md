# Input 单行输入

输入短标题、姓名等单行文本。`ref` 指向原生 `TextInput`，可调用 `focus()` 或 `blur()`。

## 输入邮箱

点击输入框后出现主题色焦点环。在设备上，邮箱键盘提供输入 @ 和域名的快捷键。

<<< ./demo.tsx

## API

| 属性                 | 类型                      | 默认值  | 说明                                 |
| -------------------- | ------------------------- | ------- | ------------------------------------ |
| `value`              | `string`                  | —       | 受控文本，配合 `onChangeText` 回写。 |
| `defaultValue`       | `string`                  | —       | 仅用于设置非受控输入的初始文本。     |
| `onChangeText`       | `(text: string) => void`  | —       | 编辑后返回整段文本。                 |
| `disabled`           | `boolean`                 | `false` | 禁用编辑并降低不透明度。             |
| `editable`           | `boolean`                 | `true`  | 设为 `false` 可阻止编辑。            |
| `invalid`            | `boolean`                 | `false` | 用错误色标记边框。                   |
| `accessibilityLabel` | `string`                  | —       | 为输入框提供屏幕阅读器可读的名称。   |
| `placeholder`        | `string`                  | —       | 空值提示。                           |
| `maxLength`          | `number`                  | —       | 原生输入长度上限。                   |
| `ref`                | `Ref<TextInput>`          | —       | 访问底层原生输入框。                 |
| `onFocus / onBlur`   | `TextInputProps 对应事件` | —       | 接收原生焦点事件。                   |
