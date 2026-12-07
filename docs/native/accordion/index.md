# Accordion 手风琴

将常见问题整理成可折叠的面板，让读者按需查看答案。

## 基本用法

轻点问题展开答案，再次轻点收起。单开模式下，展开另一个问题会收起前一个。设置 `multiple` 可以同时保留多个答案。

<<< ./demo.tsx

## API

| 属性                  | 类型                                | 默认值  | 说明                                         |
| --------------------- | ----------------------------------- | ------- | -------------------------------------------- |
| `items`               | `readonly AccordionItem[]`          | 必填    | 按展示顺序提供折叠面板。                     |
| `multiple`            | `boolean`                           | `false` | 允许同时展开多项。单开模式读取首个展开标识。 |
| `expandedKeys`        | `readonly string[]`                 | —       | 受控展开标识。                               |
| `defaultExpandedKeys` | `readonly string[]`                 | `[]`    | 初始展开标识。                               |
| `onExpandedChange`    | `(keys: readonly string[]) => void` | —       | 展开或收起后返回完整展开标识列表。           |

### AccordionItem

| 属性       | 类型        | 默认值  | 说明                             |
| ---------- | ----------- | ------- | -------------------------------- |
| `key`      | `string`    | 必填    | 组内唯一且稳定的标识。           |
| `label`    | `string`    | 必填    | 显示文本，也用于读屏名称。       |
| `children` | `ReactNode` | 必填    | 展开后显示的面板内容。           |
| `disabled` | `boolean`   | `false` | 禁用当前项。                     |
| `prefix`   | `ReactNode` | —       | 标题之前显示的图标或自定义内容。 |
