# BottomSheet 底部面板

从屏幕底部展示当前页面的可选操作，例如切换列表的排序方式。

## 基本用法

触发按钮控制面板的打开状态。选择排序方式后可在回调里关闭面板。用户也可以向下拖动顶部手柄、轻点遮罩或关闭按钮，或使用 Android 返回键关闭。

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
