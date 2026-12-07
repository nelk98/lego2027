# Alert 提示

在当前页面解释同步结果、权限变化或需要处理的异常。用标题概括状态，用描述给出下一步。

## 默认与强调提示

比较默认与 accent 两种语义在标题和图标上的区别。两条提示纵向排列，分别说明新功能和可用更新。

<<< ./demo.tsx

## API

| 属性          | 类型                   | 默认值       | 说明                                             |
| ------------- | ---------------------- | ------------ | ------------------------------------------------ |
| `status`      | `AlertProps['status']` | `default`    | 可选 default、accent、success、warning、danger。 |
| `title`       | `string`               | —            | 提示标题。                                       |
| `description` | `string`               | —            | 标题下的说明。                                   |
| `indicator`   | `ReactNode`            | `按状态生成` | 自定义提示图标。传入 null 可隐藏。               |
| `children`    | `ReactNode`            | —            | 放在描述之后的补充内容或操作。                   |
