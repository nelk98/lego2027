# Checkbox 复选框

独立选择某项设置。点击标签或方框都可修改状态，适合包含多个可同时勾选的选项。

## 订阅与条款选择

表面容器中排列三个独立选项。复选框位于文字左侧，订阅新闻默认勾选。

<<< ./demo.tsx

## API

| 属性               | 类型                          | 默认值    | 说明                                                 |
| ------------------ | ----------------------------- | --------- | ---------------------------------------------------- |
| `label`            | `string`                      | —         | 可见名称，也用作默认无障碍名称。                     |
| `description`      | `string`                      | —         | 显示在名称下方，同时用作无障碍提示。                 |
| `selected`         | `boolean`                     | —         | 受控选中状态。                                       |
| `defaultSelected`  | `boolean`                     | `false`   | 非受控初始选中状态。                                 |
| `indicatorVariant` | `'primary' \| 'secondary'`    | `primary` | 复选框或单选圆点的底色，置于表面内时可选 secondary。 |
| `disabled`         | `boolean`                     | `false`   | 禁用整行交互。                                       |
| `onSelectedChange` | `(selected: boolean) => void` | —         | 选择操作后返回新的选中状态。                         |
