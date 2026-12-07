# Button 按钮

触发保存、重试或确认等单次操作。用 `variant` 表达操作的重要程度。

## 按钮变体

按官方录像的 Variants 场景展示六种默认按钮。锁定版本 1.0.11 的组件还支持描边样式，可传入 `variant="outline"`。

<<< ./demo.tsx

## API

| 属性              | 类型                             | 默认值            | 说明                                                                          |
| ----------------- | -------------------------------- | ----------------- | ----------------------------------------------------------------------------- |
| `children`        | `ReactNode`                      | —                 | 字符串和数字使用按钮文字样式，也可传入图标等节点。                            |
| `variant`         | `ButtonProps['variant']`         | `primary`         | 可选 primary、secondary、tertiary、outline、ghost、danger、danger-soft。      |
| `size`            | `ButtonProps['size']`            | `md`              | sm、md、lg 的最小高度分别为 40、48、56。                                      |
| `isIconOnly`      | `boolean`                        | `false`           | 按最小高度设置最小宽度并移除水平内边距。纯图标按钮应提供 accessibilityLabel。 |
| `isLoading`       | `boolean`                        | `false`           | 显示加载指示器并禁止再次触按。                                                |
| `isDisabled`      | `boolean`                        | `false`           | 禁用按钮，同时支持原生 disabled。                                             |
| `feedbackVariant` | `ButtonProps['feedbackVariant']` | `scale-highlight` | 按压反馈，可选 scale-highlight、scale-ripple、scale、none。                   |
| `onPress`         | `PressableProps['onPress']`      | —                 | 有效触按结束时接收原生事件。                                                  |
