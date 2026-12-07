# InputGroup 带前后缀的输入框

把固定单位、符号或自定义节点放到输入框两侧。输入值只包含用户编辑的文本。

## 切换密码可见性

输入框前显示锁形图标，末尾按钮用于显示或隐藏同一个输入值。

<<< ./demo.tsx

## API

| 属性                 | 类型                      | 默认值  | 说明                                         |
| -------------------- | ------------------------- | ------- | -------------------------------------------- |
| `prefix`             | `ReactNode`               | —       | 输入框左侧内容，字符串和数字会自动排为文本。 |
| `suffix`             | `ReactNode`               | —       | 输入框右侧内容，可传入自定义操作。           |
| `value`              | `string`                  | —       | 受控文本，配合 `onChangeText` 回写。         |
| `defaultValue`       | `string`                  | —       | 仅用于设置非受控输入的初始文本。             |
| `onChangeText`       | `(text: string) => void`  | —       | 编辑后返回整段文本。                         |
| `disabled`           | `boolean`                 | `false` | 禁用编辑并降低不透明度。                     |
| `editable`           | `boolean`                 | `true`  | 设为 `false` 可阻止编辑。                    |
| `invalid`            | `boolean`                 | `false` | 用错误色标记边框。                           |
| `accessibilityLabel` | `string`                  | —       | 为输入框提供屏幕阅读器可读的名称。           |
| `style`              | `TextInputProps["style"]` | —       | 作用于组内输入框。                           |
