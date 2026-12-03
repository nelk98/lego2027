# ProgressCircle 环形进度

反馈异步任务的完成程度。环形适合紧凑布局，label 用作可访问名称。

## 引入

首次使用请先[引入公共样式](../../guide)。

```tsx
import { ProgressCircle } from '@lego/ui-web'
```

## 基本用法

通过 value 指定当前值。

<ReactDemo name="progress-circle" example="demo" key="progress-circle-demo">

<<< ./demo.tsx

</ReactDemo>

## 未知进度

无法估算耗时时显示持续动画。

<ReactDemo name="progress-circle" example="advanced" key="progress-circle-advanced">

<<< ./advanced.tsx

</ReactDemo>

## API

常用参数如下，完整类型见 `ProgressCircleProps`。默认值一栏的「—」表示可省略且未指定固定值。

| 属性                  | 类型      | 默认值  | 说明                        |
| --------------------- | --------- | ------- | --------------------------- |
| `label`               | `string`  | —       | 名称，省略时提供 aria-label |
| `minValue / maxValue` | `number`  | 0 / 100 | 范围上下限                  |
| `value`               | `number`  | 0       | 当前值                      |
| `isIndeterminate`     | `boolean` | false   | 进度未知时使用              |
