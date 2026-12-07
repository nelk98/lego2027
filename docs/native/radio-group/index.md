# RadioGroup 单选组

从一组选项中选择一个值。`options` 定义各项的值、名称、说明和可用状态。

## 配送方式

选项的名称和送达时间位于左侧，右侧圆点标记当前方式。每次只能选中一项。

<<< ./demo.tsx

## API

| 属性                 | 类型                          | 默认值     | 说明                                                 |
| -------------------- | ----------------------------- | ---------- | ---------------------------------------------------- |
| `options`            | `readonly RadioGroupOption[]` | 必填       | 按数组顺序展示的单选项。                             |
| `value`              | `string`                      | —          | 受控选中值。                                         |
| `defaultValue`       | `string`                      | —          | 非受控初始选中值。省略时可保持空选。                 |
| `onValueChange`      | `(value: string) => void`     | —          | 选中另一项时返回该项的值。                           |
| `indicatorVariant`   | `'primary' \| 'secondary'`    | `primary`  | 复选框或单选圆点的底色，置于表面内时可选 secondary。 |
| `disabled`           | `boolean`                     | `false`    | 禁用组内所有选项。                                   |
| `showDividers`       | `boolean`                     | `false`    | 在相邻选项间显示分隔线。                             |
| `orientation`        | `'vertical' \| 'horizontal'`  | `vertical` | 水平排列时，空间不足会换行。                         |
| `accessibilityLabel` | `string`                      | —          | 为组提供无障碍名称。                                 |

### RadioGroupOption

| 属性          | 类型      | 默认值  | 说明                       |
| ------------- | --------- | ------- | -------------------------- |
| `value`       | `string`  | 必填    | 在组内唯一，作为选中值。   |
| `label`       | `string`  | 必填    | 可见名称和默认无障碍名称。 |
| `description` | `string`  | —       | 选项说明和无障碍提示。     |
| `disabled`    | `boolean` | `false` | 仅禁用这一项。             |
