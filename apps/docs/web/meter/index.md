# Meter 计量条

展示有上下限的读数，适用于容量或用量。

## 引入

首次使用请先[引入公共样式](../../guide)。

```tsx
import { Meter } from '@lego/ui-web'
```

## 基本用法

通过 value 指定当前值。

<ReactDemo name="meter" example="demo" key="meter-demo">

<<< ./demo.tsx

</ReactDemo>

## 自定义范围

按自定义上限计算比例。

<ReactDemo name="meter" example="advanced" key="meter-advanced">

<<< ./advanced.tsx

</ReactDemo>

## API

常用参数如下，完整类型见 `MeterProps`。默认值一栏的「—」表示可省略且未指定固定值。

| 属性                  | 类型      | 默认值  | 说明                        |
| --------------------- | --------- | ------- | --------------------------- |
| `label`               | `string`  | —       | 名称，省略时提供 aria-label |
| `minValue / maxValue` | `number`  | 0 / 100 | 范围上下限                  |
| `value`               | `number`  | 0       | 当前值                      |
| `showValue`           | `boolean` | true    | 显示格式化读数              |
