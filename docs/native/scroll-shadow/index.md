# ScrollShadow 滚动阴影

在有限高度的列表或横向滚动区域边缘提示还有内容可浏览。

## 滚动阅读长文

文章视口占窗口高度的六成。滚动时沿可滚动边缘渐隐，阴影范围为窗口高度的一成。

<<< ./demo.tsx

## API

| 属性                  | 类型                                     | 默认值                | 说明                                                                                            |
| --------------------- | ---------------------------------------- | --------------------- | ----------------------------------------------------------------------------------------------- |
| `orientation`         | `ScrollShadowProps['orientation']`       | `vertical`            | vertical 使用上下边缘，horizontal 使用左右边缘。                                                |
| `horizontal`          | `boolean`                                | `由 orientation 决定` | 显式设置时优先于 orientation。                                                                  |
| `visibility`          | `ScrollShadowProps['visibility']`        | `auto`                | auto 随滚动更新。both、none 固定显示两边或隐藏。top、bottom、left、right 可指定当前轴上的单边。 |
| `isEnabled`           | `boolean`                                | `true`                | 控制阴影层，关闭后仍可滚动。                                                                    |
| `size`                | `number`                                 | `50`                  | 阴影厚度，负值按 0 处理。                                                                       |
| `color`               | `string`                                 | `主题 background 色`  | 边缘阴影颜色。                                                                                  |
| `containerStyle`      | `StyleProp<ViewStyle>`                   | —                     | 最外层样式，常用于指定视口高度。                                                                |
| `scrollEventThrottle` | `number`                                 | `16`                  | 原生滚动事件节流间隔，单位为毫秒。                                                              |
| `onScroll`            | `ScrollViewProps['onScroll']`            | —                     | 滚动时接收原生事件。                                                                            |
| `onLayout`            | `ScrollViewProps['onLayout']`            | —                     | 视口布局变化时调用。                                                                            |
| `onContentSizeChange` | `ScrollViewProps['onContentSizeChange']` | —                     | 接收内容宽度和高度。                                                                            |
