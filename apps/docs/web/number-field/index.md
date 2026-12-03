# NumberField 数字输入

输入数量或带步长的数值，内置增减按钮与键盘操作。

## 引入

首次使用请先[引入公共样式](../../guide)。

```tsx
import { NumberField } from '@lego/ui-web'
```

## 基本用法

试用加减按钮或上下方向键。

<ReactDemo name="number-field" example="demo" key="number-field-demo">

<<< ./demo.tsx

</ReactDemo>

## 小数与受控值

按 0.5 递增。清空后检查 NaN，再决定如何提交。

<ReactDemo name="number-field" example="advanced" key="number-field-advanced">

<<< ./advanced.tsx

</ReactDemo>

## API

常用参数如下，完整类型见 `NumberFieldProps`。默认值一栏的「—」表示可省略且未指定固定值。

| 属性                  | 类型                       | 默认值   | 说明                                  |
| --------------------- | -------------------------- | -------- | ------------------------------------- |
| `label`               | `string`                   | —        | 可见标签，省略时提供 aria-label       |
| `placeholder`         | `string`                   | —        | 空值提示                              |
| `description`         | `string`                   | —        | 辅助说明                              |
| `error`               | `string`                   | —        | 非空时标记无效并关联提示              |
| `disabled`            | `boolean`                  | 继承配置 | 禁用交互，显式 false 可覆盖父级       |
| `variant`             | `primary \| secondary`     | 随层级   | 默认 Surface 或 Card 内使用 secondary |
| `name`                | `string`                   | —        | 表单提交字段名                        |
| `value`               | `number`                   | —        | 受控值                                |
| `defaultValue`        | `number`                   | —        | 非受控初始值                          |
| `onChange`            | `(value: number) => void`  | —        | 返回新值                              |
| `minValue / maxValue` | `number`                   | —        | 取值边界                              |
| `step`                | `number`                   | 1        | 增减步长                              |
| `formatOptions`       | `Intl.NumberFormatOptions` | —        | 本地化数字格式                        |

## 使用注意

受控时在 onChange 中更新 value。传入 children 会替换自动生成的字段内容，适合需要自定义布局的场景。 数值通常在提交编辑或失焦时更新，清空可返回 NaN。
