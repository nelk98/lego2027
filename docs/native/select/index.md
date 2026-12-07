# Select 选择器

从一组命名选项中选择值，例如为文档指定可见范围。

## 基本用法

触发按钮会显示已选标签。单选后弹层关闭；设置 `multiple` 后，点击选项会切换其选中状态，弹层持续打开，直到用户轻点外部或返回。

<<< ./demo.tsx

## API

| 属性                    | 类型                                                                 | 默认值     | 说明                                            |
| ----------------------- | -------------------------------------------------------------------- | ---------- | ----------------------------------------------- |
| `label`                 | `string`                                                             | 必填       | 触发按钮的文本和读屏名称。                      |
| `options`               | `readonly SelectOption[]`                                            | 必填       | 按展示顺序提供选项。                            |
| `multiple`              | `boolean`                                                            | `false`    | 开启多选，值和回调参数均改为数组。              |
| `value`                 | `string \| readonly string[]`                                        | —          | 受控值。单选传字符串，多选传数组。              |
| `defaultValue`          | `string \| readonly string[]`                                        | —          | 非受控时的初始选择，按选择模式传入。            |
| `onValueChange`         | `((value: string) => void) \| ((values: readonly string[]) => void)` | —          | 单选返回选项标识，多选返回全部已选标识。        |
| `open`                  | `boolean`                                                            | —          | 受控展开状态。                                  |
| `defaultOpen`           | `boolean`                                                            | `false`    | 非受控时的初始展开状态。                        |
| `onOpenChange`          | `(open: boolean) => void`                                            | —          | 请求展开或关闭时调用。受控时由调用方更新 open。 |
| `disabled`              | `boolean`                                                            | `false`    | 禁用触发按钮。                                  |
| `width`                 | `number`                                                             | 自动       | 期望的弹层宽度，实际宽度受视口限制。            |
| `placement`             | `'top' \| 'bottom'`                                                  | `'bottom'` | 首选展开方向，空间不足时自动翻转。              |
| `contentContainerStyle` | `StyleProp<ViewStyle>`                                               | —          | 覆盖弹层内容容器样式。                          |

### SelectOption

| 属性          | 类型      | 默认值  | 说明                       |
| ------------- | --------- | ------- | -------------------------- |
| `value`       | `string`  | 必填    | 唯一且稳定的选项标识。     |
| `label`       | `string`  | 必填    | 显示文本，也用于读屏名称。 |
| `description` | `string`  | —       | 标题下方的补充文字。       |
| `disabled`    | `boolean` | `false` | 禁用当前项。               |
