# ThemeBackground 主题背景

在卡片、标题栏或预览区域中铺设会随主题切换的装饰底色。

## 填充表面背景

在 Surface 的 background 插槽放入 ThemeBackground，子内容跟随父容器圆角裁剪。背景不拦截触摸。

<<< ./demo.tsx

## API

| 属性            | 类型                                    | 默认值       | 说明                                                     |
| --------------- | --------------------------------------- | ------------ | -------------------------------------------------------- |
| `fallbackColor` | `ThemeBackgroundProps['fallbackColor']` | `background` | 从当前原生主题取色，例如 surface、accent 或 background。 |
| `children`      | `ReactNode`                             | —            | 背景内额外的装饰节点。                                   |
| `style`         | `ViewProps['style']`                    | `绝对填充`   | 可覆盖填充范围、透明度或圆角。                           |
| `pointerEvents` | `ViewProps['pointerEvents']`            | `none`       | 默认让触按穿过背景到达其他控件。                         |
