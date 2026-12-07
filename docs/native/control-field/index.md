# ControlField 选择字段

将标题、说明和选择指示器组合成可点击的整行。可选开关、复选框或单选按钮三种外观。

## 通知、外观与自动更新

三行设置共用一个表面容器，默认仅开启自动更新。点击任意一行，右侧开关随之切换。

<<< ./demo.tsx

## API

| 属性                 | 类型                                | 默认值        | 说明                                                 |
| -------------------- | ----------------------------------- | ------------- | ---------------------------------------------------- |
| `variant`            | `'switch' \| 'checkbox' \| 'radio'` | `switch`      | 开关和复选框可反复切换，单选按钮只支持选中。         |
| `label`              | `string`                            | —             | 可见名称，也用作默认无障碍名称。                     |
| `description`        | `string`                            | —             | 显示在名称下方，同时用作无障碍提示。                 |
| `selected`           | `boolean`                           | —             | 受控选中状态。                                       |
| `defaultSelected`    | `boolean`                           | `false`       | 非受控初始选中状态。                                 |
| `indicatorVariant`   | `'primary' \| 'secondary'`          | `primary`     | 复选框或单选圆点的底色，置于表面内时可选 secondary。 |
| `disabled`           | `boolean`                           | `false`       | 禁用整行交互。                                       |
| `onSelectedChange`   | `(selected: boolean) => void`       | —             | 选择操作后返回新的选中状态。                         |
| `accessibilityLabel` | `string`                            | `label`       | 覆盖整行的无障碍名称。                               |
| `accessibilityHint`  | `string`                            | `description` | 覆盖整行的无障碍说明。                               |
