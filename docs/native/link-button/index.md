# LinkButton 链接按钮

在说明文字附近放置跳转到下一页或查看详情的入口。

## 条款与隐私链接

在同意条款的复选框旁嵌入两个文本链接。点击可查看相应条目，勾选后启用注册按钮。

<<< ./demo.tsx

## API

| 属性              | 类型                             | 默认值  | 说明                                       |
| ----------------- | -------------------------------- | ------- | ------------------------------------------ |
| `children`        | `ReactNode`                      | —       | 链接文字或自定义内容。                     |
| `size`            | `ButtonProps['size']`            | `md`    | 可选 sm、md、lg。                          |
| `isIconOnly`      | `boolean`                        | `false` | 纯图标布局，搭配 accessibilityLabel 使用。 |
| `isLoading`       | `boolean`                        | `false` | 显示加载状态并禁用触按。                   |
| `isDisabled`      | `boolean`                        | `false` | 禁用链接操作。                             |
| `feedbackVariant` | `ButtonProps['feedbackVariant']` | `scale` | 设置按压反馈。                             |
| `onPress`         | `PressableProps['onPress']`      | —       | 触发导航、打开资源或显示详情。             |
