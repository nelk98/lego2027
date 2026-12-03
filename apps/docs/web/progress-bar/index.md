# ProgressBar 进度条

反馈异步任务的完成程度。线性布局可同时显示名称和读数。

## 引入

首次使用请先[引入公共样式](../../guide)。

```tsx
import { ProgressBar } from '@lego/ui-web'
```

## 基本用法

通过 value 指定当前值。

<ReactDemo name="progress-bar" example="demo" key="progress-bar-demo">

<<< ./demo.tsx

</ReactDemo>

## 未知进度

无法估算耗时时显示持续动画。

<ReactDemo name="progress-bar" example="advanced" key="progress-bar-advanced">

<<< ./advanced.tsx

</ReactDemo>

## API

常用参数如下，完整类型见 `ProgressBarProps`。默认值一栏的「—」表示可省略且未指定固定值。

| 属性                  | 类型      | 默认值  | 说明                        |
| --------------------- | --------- | ------- | --------------------------- |
| `label`               | `string`  | —       | 名称，省略时提供 aria-label |
| `minValue / maxValue` | `number`  | 0 / 100 | 范围上下限                  |
| `value`               | `number`  | 0       | 当前值                      |
| `showValue`           | `boolean` | true    | 显示格式化读数              |
| `isIndeterminate`     | `boolean` | false   | 进度未知时使用              |
