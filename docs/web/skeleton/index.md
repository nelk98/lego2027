# Skeleton 骨架屏

异步内容尚未就绪时，用接近最终布局的占位块减少跳动。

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

| 属性        | 类型            | 默认值 | 说明           |
| ----------- | --------------- | ------ | -------------- |
| `style`     | `CSSProperties` | —      | 指定宽度和高度 |
| `className` | `string`        | —      | 占位布局       |
