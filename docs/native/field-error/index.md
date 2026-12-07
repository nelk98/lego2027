# FieldError 字段错误信息

在无效状态下显示校验文案，默认使用错误文字颜色、`alert` 角色和 `polite` 动态区域。

## 切换校验提示

打开示例开关，可在只读用户名字段下看到错误文案。关闭时错误行收起。

<<< ./demo.tsx

## API

| 属性                      | 类型                                   | 默认值   | 说明                                       |
| ------------------------- | -------------------------------------- | -------- | ------------------------------------------ |
| `children`                | `ReactNode`                            | —        | 说明问题并给出修正方法的文本。             |
| `invalid`                 | `boolean`                              | `false`  | 仅在为 `true` 时渲染错误文本。             |
| `accessibilityRole`       | `TextProps["accessibilityRole"]`       | `alert`  | 错误文本的无障碍角色。                     |
| `accessibilityLiveRegion` | `TextProps["accessibilityLiveRegion"]` | `polite` | Android 上等待当前播报结束后提示内容变化。 |
| `style`                   | `TextProps["style"]`                   | —        | 覆盖错误文本样式。                         |
