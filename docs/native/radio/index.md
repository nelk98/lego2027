# Radio 单选按钮

用于表示一个互斥选择。点击已选中的按钮会保留当前值。需要一组配置化选项时可使用 `RadioGroup`。

## 配送选项

参照官方单选组的配送场景，三行共享选中值。每个 Radio 都由该值决定是否显示选中圆点。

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
| `onSelectedChange` | `(selected: boolean) => void` | —         | 点选未选中的项时返回 `true`，重复点选不触发。        |
