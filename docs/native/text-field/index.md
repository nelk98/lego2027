# TextField 文本字段

把可点击的标签、输入框、填写说明和校验信息组合成一个字段。点击可编辑字段的标签会聚焦输入框。

## 填写必填邮箱

必填星号位于标签末尾，输入框下方显示隐私说明。点标签也能开始编辑。

<<< ./demo.tsx

## API

| 属性           | 类型                       | 默认值    | 说明                                                           |
| -------------- | -------------------------- | --------- | -------------------------------------------------------------- |
| `label`        | `string`                   | 必填      | 可见标签，默认也用作输入框的无障碍名称。                       |
| `required`     | `boolean`                  | `false`   | 显示必填星号，并在默认无障碍名称中注明必填。校验由调用方执行。 |
| `description`  | `string`                   | —         | 平时显示的填写说明。                                           |
| `error`        | `string`                   | —         | 无效状态下替换说明的错误文案。                                 |
| `invalid`      | `boolean`                  | `!!error` | 显式控制错误状态。                                             |
| `value`        | `string`                   | —         | 受控文本，配合 `onChangeText` 回写。                           |
| `defaultValue` | `string`                   | —         | 仅用于设置非受控输入的初始文本。                               |
| `onChangeText` | `(text: string) => void`   | —         | 编辑后返回整段文本。                                           |
| `disabled`     | `boolean`                  | `false`   | 禁用编辑并降低不透明度。                                       |
| `editable`     | `boolean`                  | `true`    | 设为 `false` 可阻止编辑。                                      |
| `onBlur`       | `TextInputProps["onBlur"]` | —         | 输入失去焦点时调用。                                           |
