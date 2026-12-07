# Text 文本

在标题、正文、辅助说明和代码片段中统一字号、字重和主题文字色。

## 标题、正文与代码

沿用官方 Typography 的字号示例，依次展示六级标题、三级正文和代码。系统参照书写方向解释 start 和 end。

<<< ./demo.tsx

## API

| 属性            | 类型                  | 默认值                       | 说明                                                        |
| --------------- | --------------------- | ---------------------------- | ----------------------------------------------------------- |
| `type`          | `TextProps['type']`   | `body`                       | 可选 h1 至 h6、body、body-sm、body-xs、code。               |
| `align`         | `TextProps['align']`  | `原生默认`                   | start 和 end 随界面书写方向变化，也支持 center 和 justify。 |
| `color`         | `TextProps['color']`  | `default`                    | default 为正文色，muted 为次要文字色。                      |
| `weight`        | `TextProps['weight']` | `标题 semibold，其余 normal` | 可选 normal、medium、semibold、bold。                       |
| `truncate`      | `boolean`             | `false`                      | 启用时默认限制为一行。                                      |
| `numberOfLines` | `number`              | `由 truncate 决定`           | 显式限制行数，优先于 truncate。                             |
| `children`      | `ReactNode`           | —                            | 文本、嵌套文本或原生 Text 支持的行内内容。                  |
