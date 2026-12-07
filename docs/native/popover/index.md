# Popover 气泡弹层

在按钮旁显示简短说明，适合字段解释、格式说明和操作提示。

## 基本用法

轻点触发按钮显示说明，再轻点外部区域或使用 Android 返回键关闭。弹层优先在按钮下方打开，空间不足时可翻到上方；较长内容在弹层内滚动。

<<< ./demo.tsx

## API

| 属性                    | 类型                      | 默认值     | 说明                                            |
| ----------------------- | ------------------------- | ---------- | ----------------------------------------------- |
| `label`                 | `string`                  | 必填       | 触发按钮的文本和读屏名称。                      |
| `children`              | `ReactNode`               | —          | 面板内容，可以传入文字或原生组件。              |
| `open`                  | `boolean`                 | —          | 受控展开状态。                                  |
| `defaultOpen`           | `boolean`                 | `false`    | 非受控时的初始展开状态。                        |
| `onOpenChange`          | `(open: boolean) => void` | —          | 请求展开或关闭时调用。受控时由调用方更新 open。 |
| `disabled`              | `boolean`                 | `false`    | 禁用触发按钮。                                  |
| `width`                 | `number`                  | 自动       | 期望的弹层宽度，实际宽度受视口限制。            |
| `placement`             | `'top' \| 'bottom'`       | `'bottom'` | 首选展开方向，空间不足时自动翻转。              |
| `contentContainerStyle` | `StyleProp<ViewStyle>`    | —          | 覆盖弹层内容容器样式。                          |
