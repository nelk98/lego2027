# ActionBar 浮动操作栏

在底部集中显示当前选择可用的操作。

## 文件批量操作

沿用官方六个文件的多选布局。点击操作回显事件键与数量，点击 × 清空选择。示例使用中文文案与 Lego 的操作配置。

<ReactDemo name="action-bar" example="demo" key="action-bar-demo">

<<< ./demo.tsx

</ReactDemo>

## API

| 属性         | 类型                       | 默认值    | 说明                                     |
| ------------ | -------------------------- | --------- | ---------------------------------------- |
| `count`      | `number`                   | —         | 选中数量，用于显示计数和推导显隐         |
| `open`       | `boolean`                  | count > 0 | 显式传入时优先于计数                     |
| `actions`    | `readonly ActionBarItem[]` | []        | 按顺序生成按钮                           |
| `onAction`   | `(key: string) => void`    | —         | 点击可用按钮时触发                       |
| `onClose`    | `() => void`               | —         | 提供后显示关闭按钮，由页面更新选择或显隐 |
| `closeLabel` | `string`                   | 关闭      | 关闭按钮的提示与无障碍名称               |
| `prefix`     | `ReactNode`                | 计数      | 传 null 隐藏前缀                         |
| `suffix`     | `ReactNode`                | —         | 关闭按钮前的内容                         |
| `children`   | `ReactNode`                | —         | 追加在操作区末尾                         |
| `isAttached` | `boolean`                  | true      | 使用相连的工具栏样式                     |
| `aria-label` | `string`                   | 操作      | 工具栏名称                               |

### ActionBarItem

| 属性       | 类型                     | 默认值   | 说明                       |
| ---------- | ------------------------ | -------- | -------------------------- |
| `key`      | `string`                 | 必填     | 操作的唯一标识             |
| `label`    | `string`                 | 必填     | 按钮文字和无障碍名称       |
| `icon`     | `ReactNode`              | —        | 带图标的按钮在窄屏隐藏文字 |
| `variant`  | `ButtonProps['variant']` | ghost    | 按钮样式                   |
| `disabled` | `boolean`                | 继承配置 | 禁用交互                   |
| `loading`  | `boolean`                | false    | 加载期间阻止重复触发       |
| `danger`   | `boolean`                | false    | 强调危险操作               |
| `divider`  | `boolean`                | false    | 在按钮前插入分隔线         |

操作栏默认固定在视口底部。示例用 `contain: layout` 把它限制在预览区，并为操作栏预留空间。
