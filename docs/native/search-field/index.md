# SearchField 搜索框

搜索框自带搜索图标和清除按钮。输入非空且可编辑时可以清空查询。

## 输入与清空搜索词

输入后末尾出现清除按钮，点击可清空文本。

<<< ./demo.tsx

## API

| 属性                 | 类型                              | 默认值   | 说明                                   |
| -------------------- | --------------------------------- | -------- | -------------------------------------- |
| `value`              | `string`                          | —        | 受控文本，配合 `onChangeText` 回写。   |
| `defaultValue`       | `string`                          | 空字符串 | 仅用于设置非受控输入的初始文本。       |
| `onChangeText`       | `(text: string) => void`          | —        | 编辑后返回整段文本。                   |
| `onClear`            | `() => void`                      | —        | 点击清除按钮时，在通知文本变化后调用。 |
| `clearLabel`         | `string`                          | 清除搜索 | 清除按钮的无障碍名称。                 |
| `placeholder`        | `string`                          | 搜索     | 输入框占位提示。                       |
| `accessibilityLabel` | `string`                          | 搜索     | 输入框的无障碍名称。                   |
| `returnKeyType`      | `TextInputProps["returnKeyType"]` | `search` | 软键盘回车键的显示形式。               |
| `disabled`           | `boolean`                         | `false`  | 禁用编辑并降低不透明度。               |
| `editable`           | `boolean`                         | `true`   | 设为 `false` 可阻止编辑。              |
