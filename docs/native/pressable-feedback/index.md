# PressableFeedback 按压反馈

在自定义列表项、封面或图标上提供与原生触按一致的反馈。

## 按压图片卡片

方形机器人图片卡片保留产品名、状态和订阅按钮。卡片按下时轻微缩小，触屏上叠加官方涟漪。示例把 PressableFeedback.Ripple 放在背景图片和订阅按钮之间，使订阅按钮可以独立响应。图片来自官方示例 CDN。

<<< ./demo.tsx

## API

| 属性              | 类型                                        | 默认值            | 说明                                                                                               |
| ----------------- | ------------------------------------------- | ----------------- | -------------------------------------------------------------------------------------------------- |
| `feedbackVariant` | `PressableFeedbackProps['feedbackVariant']` | `scale-highlight` | scale-highlight 缩放并显示高亮，scale-ripple 使用缩放与触屏涟漪，scale 只缩放，none 关闭内置反馈。 |
| `isDisabled`      | `boolean`                                   | `false`           | 与 disabled 任一为 true 时禁用触按并降低不透明度。                                                 |
| `children`        | `PressableProps['children']`                | —                 | 可使用普通节点或接收 pressed 状态的函数。                                                          |
| `style`           | `PressableProps['style']`                   | —                 | 原生样式或按压状态样式函数。                                                                       |
| `onPress`         | `PressableProps['onPress']`                 | —                 | 完成触按时调用。                                                                                   |
| `onLongPress`     | `PressableProps['onLongPress']`             | —                 | 长按时调用。                                                                                       |
| `pressedScale`    | `number`                                    | 按控件宽度计算    | 按住时的缩放比例。                                                                                 |
