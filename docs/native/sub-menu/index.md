# SubMenu 子菜单

在父菜单中按层级组织更多操作，例如把多个导出格式收进同一项。

## 基本用法

点击子菜单标题就地展开或折叠，父菜单保持打开。选择直接子项会触发本级的 `onAction`，再通知根菜单并请求关闭。

<<< ./demo.tsx

## API

| 属性           | 类型                      | 默认值  | 说明                                            |
| -------------- | ------------------------- | ------- | ----------------------------------------------- |
| `label`        | `string`                  | 必填    | 触发按钮的文本和读屏名称。                      |
| `items`        | `readonly MenuItem[]`     | —       | 按数组顺序展示的操作。                          |
| `children`     | `ReactNode`               | —       | 操作项之后的内容，可放入 SubMenu。              |
| `onAction`     | `(key: string) => void`   | —       | 点击可用操作项时返回其标识。                    |
| `open`         | `boolean`                 | —       | 受控展开状态。                                  |
| `defaultOpen`  | `boolean`                 | `false` | 非受控时的初始展开状态。                        |
| `onOpenChange` | `(open: boolean) => void` | —       | 请求展开或关闭时调用。受控时由调用方更新 open。 |
| `disabled`     | `boolean`                 | `false` | 禁用触发按钮。                                  |

### MenuItem

| 属性          | 类型                    | 默认值      | 说明                             |
| ------------- | ----------------------- | ----------- | -------------------------------- |
| `key`         | `string`                | 必填        | 组内唯一且稳定的标识。           |
| `label`       | `string`                | 必填        | 显示文本，也用于读屏名称。       |
| `description` | `string`                | —           | 标题下方的补充文字。             |
| `disabled`    | `boolean`               | `false`     | 禁用当前项。                     |
| `prefix`      | `ReactNode`             | —           | 标题之前显示的图标或自定义内容。 |
| `variant`     | `'default' \| 'danger'` | `'default'` | 危险操作使用警示色。             |
| `section`     | `string`                | —           | 相邻项目共用分组标题。           |
