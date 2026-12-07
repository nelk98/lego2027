# Spinner 加载指示

请求持续时间未知时，用旋转圆环让用户知道后台操作仍在进行。

## 指示器尺寸

横向并列三种尺寸的强调色旋转圆环。加载期间向读屏器报告进度条角色和忙碌状态。

<<< ./demo.tsx

## API

| 属性                 | 类型                              | 默认值    | 说明                                                                      |
| -------------------- | --------------------------------- | --------- | ------------------------------------------------------------------------- |
| `isLoading`          | `boolean`                         | `true`    | 为 true 时绘制旋转圆环。                                                  |
| `size`               | `SpinnerProps['size']`            | `md`      | sm、md、lg 的外框分别为 16、24、32。                                      |
| `color`              | `string`                          | `default` | default 取主题 accent；也支持 success、warning、danger 或原生颜色字符串。 |
| `accessibilityLabel` | `string`                          | `加载中`  | 读屏器朗读的状态说明。                                                    |
| `style`              | `ActivityIndicatorProps['style']` | —         | 原生指示器容器的布局和样式。                                              |
