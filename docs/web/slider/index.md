# Slider 滑动条

用拖动或方向键选择数值。数组值生成多个滑块，适合选择范围。

## 基本用法

按 5 为步长调整音量。

<ReactDemo name="slider" example="demo" key="slider-demo">

<<< ./demo.tsx

</ReactDemo>

## 范围选择

提供两个初始值即可选择上下界。

<ReactDemo name="slider" example="advanced" key="slider-advanced">

<<< ./advanced.tsx

</ReactDemo>

## API

| 属性                  | 类型                                  | 默认值   | 说明                            |
| --------------------- | ------------------------------------- | -------- | ------------------------------- |
| `label`               | `string`                              | —        | 名称，省略时提供 aria-label     |
| `minValue / maxValue` | `number`                              | 0 / 100  | 范围上下限                      |
| `value`               | `number \| number[]`                  | —        | 受控值                          |
| `defaultValue`        | `number \| number[]`                  | —        | 非受控初始值                    |
| `onChange`            | `(value: number \| number[]) => void` | —        | 返回新值                        |
| `step`                | `number`                              | 1        | 每次变化的步长                  |
| `onChangeEnd`         | `(value: number \| number[]) => void` | —        | 操作结束时触发                  |
| `showValue`           | `boolean`                             | true     | 展示读数                        |
| `disabled`            | `boolean`                             | 继承配置 | 禁用交互，显式 false 可覆盖父级 |
