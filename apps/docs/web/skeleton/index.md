# Skeleton 骨架屏

异步内容尚未就绪时，用接近最终布局的占位块减少跳动。

## 引入

首次使用请先[引入公共样式](../../guide)。

```tsx
import { Skeleton } from '@lego/ui-web'
```

## 基本用法

用两个占位块模拟标题和摘要。

<ReactDemo name="skeleton" example="demo" key="skeleton-demo">

<<< ./demo.tsx

</ReactDemo>

## 切换加载状态

内容就绪后移除占位，并同步 aria-busy。

<ReactDemo name="skeleton" example="advanced" key="skeleton-advanced">

<<< ./advanced.tsx

</ReactDemo>

## API

常用参数如下，完整类型见 `SkeletonProps`。默认值一栏的「—」表示可省略且未指定固定值。

| 属性        | 类型            | 默认值 | 说明           |
| ----------- | --------------- | ------ | -------------- |
| `style`     | `CSSProperties` | —      | 指定宽度和高度 |
| `className` | `string`        | —      | 占位布局       |
