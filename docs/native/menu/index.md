# Menu 菜单

在同一个按钮下集中放置与当前内容相关的操作。

## 基本用法

点击按钮显示浮动菜单，点击可用项触发 `onAction` 并请求关闭。点击菜单外部或使用 Android 返回键可以取消操作。

<<< ./demo.tsx

## API

| 属性                    | 类型                      | 默认值     | 说明                                            |
| ----------------------- | ------------------------- | ---------- | ----------------------------------------------- |
| `label`                 | `string`                  | 必填       | 触发按钮的文本和读屏名称。                      |
| `items`                 | `readonly MenuItem[]`     | —          | 按数组顺序展示的操作。                          |
| `children`              | `ReactNode`               | —          | 操作项之后的内容，可放入 SubMenu。              |
| `onAction`              | `(key: string) => void`   | —          | 点击可用操作项时返回其标识。                    |
| `open`                  | `boolean`                 | —          | 受控展开状态。                                  |
| `defaultOpen`           | `boolean`                 | `false`    | 非受控时的初始展开状态。                        |
| `onOpenChange`          | `(open: boolean) => void` | —          | 请求展开或关闭时调用。受控时由调用方更新 open。 |
| `disabled`              | `boolean`                 | `false`    | 禁用触发按钮。                                  |
| `width`                 | `number`                  | 自动       | 期望的弹层宽度，实际宽度受视口限制。            |
| `placement`             | `'top' \| 'bottom'`       | `'bottom'` | 首选展开方向，空间不足时自动翻转。              |
| `contentContainerStyle` | `StyleProp<ViewStyle>`    | —          | 覆盖弹层内容容器样式。                          |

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
