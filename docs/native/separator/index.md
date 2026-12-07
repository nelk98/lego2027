# Separator 分隔线

在列表行、工具栏或并列信息之间绘制轻量的视觉边界。

## 在简介与栏目间分隔

简介与栏目之间使用水平分隔线，底部一行的三个栏目之间使用两条垂直分隔线。

<<< ./demo.tsx

## API

| 属性          | 类型                            | 默认值           | 说明                                                      |
| ------------- | ------------------------------- | ---------------- | --------------------------------------------------------- |
| `orientation` | `SeparatorProps['orientation']` | `horizontal`     | horizontal 绘制水平线，vertical 绘制垂直线。              |
| `variant`     | `SeparatorProps['variant']`     | `thin`           | thin 使用原生发丝线宽，thick 的厚度为 6。                 |
| `thickness`   | `number`                        | `取决于 variant` | 自定义线宽，单位为独立像素。覆盖 variant，负值按 0 处理。 |
| `style`       | `ViewProps['style']`            | —                | 可覆盖长度、间距或默认的主题边框色。                      |
