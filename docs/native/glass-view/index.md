# GlassView 玻璃背景

为浮层或图片上的文字提供背景。在支持的 iOS 宿主中，可注入原生模糊图层。

## 独立背景层

沿用官方库文档的独立用法，在圆角容器内铺满背景，并将正文放在背景之后。iOS 宿主安装 expo-blur 后默认使用官方模糊层，也可用 blurLayer 替换。Android、Web 及强制回退时使用主题实色。

<<< ./demo.tsx

## API

| 属性                 | 类型                                    | 默认值    | 说明                                                    |
| -------------------- | --------------------------------------- | --------- | ------------------------------------------------------- |
| `blurLayer`          | `ReactNode`                             | —         | 由 iOS 宿主实现的模糊层，可使用宿主已有的原生模糊组件。 |
| `forceFallbackColor` | `boolean`                               | `false`   | 为 true 时始终绘制实色。                                |
| `fallbackColor`      | `ThemeBackgroundProps['fallbackColor']` | `overlay` | 实色背景使用的主题字段。                                |
| `children`           | `ReactNode`                             | —         | 绘制在背景上的装饰内容，随背景从无障碍树隐藏。          |
