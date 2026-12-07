# ListView 列表

展示可选择的单列数据，支持键盘导航和虚拟滚动。

## 文件多选

沿用官方文件列表的图标、标题和更新时间。点击行或按空格切换选择，用方向键移动焦点。示例使用中文文案和 Lego 的键数组。

<ReactDemo name="list-view" example="demo" key="list-view-demo">

<<< ./demo.tsx

</ReactDemo>

## API

| 属性                  | 类型                               | 默认值   | 说明                                     |
| --------------------- | ---------------------------------- | -------- | ---------------------------------------- |
| `items`               | `readonly T[]`                     | 必填     | 行数据，T 扩展 ListViewItem              |
| `selectionMode`       | `'none' \| 'single' \| 'multiple'` | none     | 选择模式                                 |
| `selectedKeys`        | `readonly K[]`                     | —        | 受控选择，传空数组清空                   |
| `defaultSelectedKeys` | `readonly K[]`                     | —        | 非受控初始选择                           |
| `onSelectionChange`   | `(keys: K[], items: T[]) => void`  | —        | 按列表顺序返回键和原始行，全选排除禁用项 |
| `onAction`            | `(key: K, item: T) => void`        | —        | 激活行时触发，例如按 Enter               |
| `renderItem`          | `(item: T) => ReactNode`           | —        | 替换行内容，保留选择控件                 |
| `emptyText`           | `ReactNode`                        | 暂无数据 | 空列表内容                               |
| `variant`             | `'primary' \| 'secondary'`         | primary  | 列表样式                                 |
| `virtualized`         | `boolean`                          | false    | 开启虚拟滚动，需限制列表高度             |
| `rowHeight`           | `number`                           | 48       | 虚拟滚动预估行高，单位为像素             |
| `aria-label`          | `string`                           | 列表     | 列表名称                                 |

### ListViewItem

| 属性          | 类型               | 默认值 | 说明                                |
| ------------- | ------------------ | ------ | ----------------------------------- |
| `key`         | `string \| number` | 必填   | 唯一且稳定，表中的 K 为该字段的类型 |
| `title`       | `string`           | 必填   | 标题，也用于键盘定位                |
| `description` | `ReactNode`        | —      | 标题下方的说明                      |
| `icon`        | `ReactNode`        | —      | 行首图标                            |
| `disabled`    | `boolean`          | false  | 禁用该行的选择和操作                |
