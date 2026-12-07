# CloseButton 关闭按钮

给可关闭的消息、面板或弹层提供带有无障碍名称的关闭入口。

## 基础用法

首例将默认关闭按钮放在中央。接入面板时，通过 onPress 更新面板状态。

<<< ./demo.tsx

## API

| 属性                 | 类型                        | 默认值     | 说明                                   |
| -------------------- | --------------------------- | ---------- | -------------------------------------- |
| `children`           | `ReactNode`                 | `×`        | 关闭图标或替代内容。                   |
| `accessibilityLabel` | `string`                    | `关闭`     | 用于读屏，可说明将关闭的具体对象。     |
| `variant`            | `ButtonProps['variant']`    | `tertiary` | 继承 Button 的外观。                   |
| `size`               | `ButtonProps['size']`       | `sm`       | 可选 sm、md、lg。                      |
| `isIconOnly`         | `boolean`                   | `true`     | 采用纯图标按钮布局。                   |
| `hitSlop`            | `PressableProps['hitSlop']` | `12`       | 在原生父容器允许的边界内扩大触按区域。 |
| `onPress`            | `PressableProps['onPress']` | —          | 触发关闭操作。                         |
