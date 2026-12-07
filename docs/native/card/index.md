# Card 卡片

将同一条内容的标题、说明、正文和操作组织在一个圆角容器内。

## 商品卡片

首例沿用官方沙发卡片的结构，依次呈现价格、名称、描述、购买与加购操作。示例在本地显示操作反馈。

<<< ./demo.tsx

## API

| 属性          | 类型                      | 默认值    | 说明                                                        |
| ------------- | ------------------------- | --------- | ----------------------------------------------------------- |
| `title`       | `string`                  | —         | 使用 18 号中等字重标题。                                    |
| `description` | `string`                  | —         | 标题下方的次要文字。                                        |
| `header`      | `ReactNode`               | —         | 卡片顶部内容。                                              |
| `children`    | `ReactNode`               | —         | 正文内容。                                                  |
| `footer`      | `ReactNode`               | —         | 正文后的补充信息或操作。                                    |
| `variant`     | `SurfaceProps['variant']` | `default` | 继承 Surface 的 default、secondary、tertiary、transparent。 |
| `background`  | `ReactNode`               | —         | 位于卡片内容后方的自定义层。                                |
