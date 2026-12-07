# SkeletonGroup 骨架屏组

让卡片标题、摘要等多个骨架项跟随同一加载状态。

## 同步切换摘要各行

将同一份 `isLoading` 和 `variant` 设置在分组上。每个 Skeleton 可以覆盖这两个值。纯占位列表可设置 `isSkeletonOnly`，在载入结束后卸载整个分组。

<<< ./demo.tsx

## API

| 属性             | 类型                       | 默认值                         | 说明                                        |
| ---------------- | -------------------------- | ------------------------------ | ------------------------------------------- |
| `isLoading`      | `boolean`                  | `继承父分组，顶层为 true`      | 后代骨架默认使用此加载状态。                |
| `variant`        | `SkeletonProps['variant']` | `继承父分组，骨架默认 shimmer` | 可选 shimmer、pulse、none，分组传递给后代。 |
| `isSkeletonOnly` | `boolean`                  | `false`                        | 为 true 且加载结束时卸载整个分组及其内容。  |
| `children`       | `ReactNode`                | —                              | 可包含多层布局和多个 Skeleton。             |
| `style`          | `ViewProps['style']`       | —                              | 设置分组布局，例如行间距。                  |
