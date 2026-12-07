# Dialog 对话框

在提交更改前请求确认，保留当前页面上下文。

## 基本用法

由按钮打开对话框。轻点遮罩、关闭按钮或使用 Android 返回键都会请求关闭。较长的说明和内容可以在框内滚动。

<<< ./demo.tsx

## API

| 属性              | 类型                      | 默认值    | 说明                               |
| ----------------- | ------------------------- | --------- | ---------------------------------- |
| `open`            | `boolean`                 | 必填      | 由调用方控制面板可见性。           |
| `onOpenChange`    | `(open: boolean) => void` | 必填      | 请求关闭时传入 false。             |
| `title`           | `string`                  | 必填      | 标题，按无障碍标题朗读。           |
| `description`     | `string`                  | —         | 标题下方的说明。                   |
| `children`        | `ReactNode`               | —         | 面板内容，可以传入文字或原生组件。 |
| `icon`            | `ReactNode`               | —         | 标题上方展示的图标或插图。         |
| `align`           | `'start' \| 'center'`     | `'start'` | 标题、说明和图标的对齐方式。       |
| `hideCloseButton` | `boolean`                 | `false`   | 隐藏右上角关闭按钮。               |
