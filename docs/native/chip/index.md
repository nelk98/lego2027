---
apiPreviews:
  size: demo.tsx
---

# Chip 标签

用紧凑标签标记内容状态，或提供可轻触的筛选选项。

## 标签尺寸

同一行展示强调色的小、中、大三种标签。设置 onPress 或 onLongPress 后，标签使用按钮无障碍角色。

<<< ./demo.tsx

## API

| 属性          | 类型                            | 默认值    | 说明                                               |
| ------------- | ------------------------------- | --------- | -------------------------------------------------- |
| `children`    | `ReactNode`                     | —         | 标签文字或自定义图标与文字。                       |
| `variant`     | `ChipProps['variant']`          | `primary` | 可选 primary、secondary、tertiary、soft。          |
| `color`       | `ChipProps['color']`            | `accent`  | 可选 accent、default、success、warning、danger。   |
| `size`        | `ChipProps['size']`             | `md`      | sm、md、lg 的单行文字的默认高度分别为 20、28、36。 |
| `disabled`    | `boolean`                       | `false`   | 禁用触按并降低不透明度。                           |
| `onPress`     | `PressableProps['onPress']`     | —         | 轻触时调用。                                       |
| `onLongPress` | `PressableProps['onLongPress']` | —         | 长按时调用。                                       |
