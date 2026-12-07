# TagGroup 标签组

以紧凑的标签展示主题或过滤条件，可按需启用单选、多选或移除。

## 基本用法

示例中的主题允许单选，点击已选标签可以取消；设置 `selectionMode="multiple"` 可叠加筛选条件。提供 `onRemove` 时，每个标签旁会显示移除按钮，由调用方更新数据。

<<< ./demo.tsx

## API

| 属性                  | 类型                                | 默认值   | 说明                                               |
| --------------------- | ----------------------------------- | -------- | -------------------------------------------------- |
| `items`               | `readonly TagItem[]`                | 必填     | 标签的展示顺序与内容。                             |
| `selectionMode`       | `'none' \| 'single' \| 'multiple'`  | `'none'` | 仅展示、单选或多选。                               |
| `selectedKeys`        | `readonly string[]`                 | —        | 受控选中标识。                                     |
| `defaultSelectedKeys` | `readonly string[]`                 | `[]`     | 非受控时的初始选中标识。                           |
| `onSelectionChange`   | `(keys: readonly string[]) => void` | —        | 请求修改选中项时返回完整标识列表。                 |
| `onRemove`            | `(key: string) => void`             | —        | 请求移除时返回标签标识。受控选中状态由调用方同步。 |

### TagItem

| 属性       | 类型        | 默认值  | 说明                             |
| ---------- | ----------- | ------- | -------------------------------- |
| `key`      | `string`    | 必填    | 组内唯一且稳定的标识。           |
| `label`    | `string`    | 必填    | 显示文本，也用于读屏名称。       |
| `disabled` | `boolean`   | `false` | 禁用当前项。                     |
| `prefix`   | `ReactNode` | —       | 标题之前显示的图标或自定义内容。 |
