# InputOTP 分格验证码

用一个原生输入框接收键盘输入、短信自动填充或粘贴，将各位字符分别显示在格子里。

## 六位账户验证码

六格分为两组。填满后显示完成通知，一秒后清空。重发按钮在示例中清空并提示已请求重发。

<<< ./demo.tsx

## API

| 属性               | 类型                          | 默认值       | 说明                                                                         |
| ------------------ | ----------------------------- | ------------ | ---------------------------------------------------------------------------- |
| `value`            | `string`                      | —            | 受控文本，配合 `onChangeText` 回写。                                         |
| `defaultValue`     | `string`                      | 空字符串     | 非受控初始验证码。                                                           |
| `groupSize`        | `number`                      | `0`          | 为正整数时，每组间隔一条短横线。                                             |
| `maxLength`        | `number`                      | `6`          | 格数与长度上限；有限值向下取整，最小为 1。                                   |
| `pattern`          | `RegExp`                      | —            | 对截断后的非空候选值进行匹配，清空始终允许。                                 |
| `pasteTransformer` | `(text: string) => string`    | 内置提取规则 | 一次增加多位时转换整段文本。默认优先提取等长连续数字，否则移除空白及连字符。 |
| `onChangeText`     | `(text: string) => void`      | —            | 通过校验且内容变化时触发。                                                   |
| `onComplete`       | `(code: string) => void`      | —            | 用户输入从未填满变为填满时，在变化事件后触发。                               |
| `inputMode`        | `TextInputProps["inputMode"]` | `numeric`    | 键盘类型，字母验证码可改为 `text`。                                          |
| `placeholder`      | `string`                      | —            | 空格显示占位文本对应位置的字符。                                             |
| `secureTextEntry`  | `boolean`                     | `false`      | 将已填写的字符显示为圆点。                                                   |
| `disabled`         | `boolean`                     | `false`      | 禁用编辑并降低不透明度。                                                     |
| `editable`         | `boolean`                     | `true`       | 设为 `false` 可阻止编辑。                                                    |
| `invalid`          | `boolean`                     | `false`      | 用错误色标记边框。                                                           |
