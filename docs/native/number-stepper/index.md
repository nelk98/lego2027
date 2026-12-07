# NumberStepper 数字步进器

适用于有固定调整幅度的数量或时长。轻点按钮调整一步，长按可连续调整，到达边界后对应按钮禁用。

## 默认步进器

官方录像的 Default 场景从 0 开始，轻点两侧按钮可加减 1。增加时新数字从下方进入，减少时从上方进入。长按可连续调整。

<<< ./demo.tsx

## API

| 属性                 | 类型                        | 默认值      | 说明                                           |
| -------------------- | --------------------------- | ----------- | ---------------------------------------------- |
| `value`              | `number`                    | —           | 受控值，更新由父组件提交                       |
| `defaultValue`       | `number`                    | `0`         | 非受控模式的初始值                             |
| `onValueChange`      | `(value: number) => void`   | —           | 调整产生不同数值后触发                         |
| `minValue`           | `number`                    | `-Infinity` | 下界，达到后禁用减少按钮                       |
| `maxValue`           | `number`                    | `Infinity`  | 上界，达到后禁用增加按钮                       |
| `step`               | `number`                    | `1`         | 每步的有限正数，支持小数                       |
| `disabled`           | `boolean`                   | `false`     | 同时禁用两个按钮                               |
| `formatValue`        | `(value: number) => string` | —           | 自定义中间显示的文本，回调值保持数字类型       |
| `accessibilityLabel` | `string`                    | `'数量'`    | 加减按钮的朗读名称会加上「增加」或「减少」前缀 |
| `style`              | `ViewProps['style']`        | —           | 整个步进器的容器样式                           |

颠倒的区间或无效步长会禁用两侧操作。超出上下界的有限值按最近边界显示。
