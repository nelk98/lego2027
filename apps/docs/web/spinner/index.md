# Spinner 加载指示

表示正在执行耗时未知的操作。进度可量化时使用 ProgressBar。

## 引入

首次使用请先[引入公共样式](../../guide)。

```tsx
import { Spinner } from '@lego/ui-web'
```

## 基本用法

用 status 区域给出可读的加载说明。

<ReactDemo name="spinner" example="demo" key="spinner-demo">

<<< ./demo.tsx

</ReactDemo>

## 不同尺寸

根据容器尺寸选择大小。

<ReactDemo name="spinner" example="advanced" key="spinner-advanced">

<<< ./advanced.tsx

</ReactDemo>

## API

常用参数如下，完整类型见 `SpinnerProps`。默认值一栏的「—」表示可省略且未指定固定值。

| 属性          | 类型             | 默认值 | 说明                     |
| ------------- | ---------------- | ------ | ------------------------ |
| `size`        | `sm \| md \| lg` | md     | 指示器尺寸               |
| `aria-hidden` | `boolean`        | —      | 有文字说明时隐藏重复提示 |
