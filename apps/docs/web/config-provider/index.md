# ConfigProvider 配置

统一设置一组 Lego 控件的尺寸和禁用状态。嵌套配置逐层继承，控件自身的显式值优先。

## 引入

首次使用请先[引入公共样式](../../guide)。

```tsx
import { ConfigProvider } from '@lego/ui-web'
```

## 基本用法

切换禁用状态，观察显式设置 false 的按钮。

<ReactDemo name="config-provider" example="demo" key="config-provider-demo">

<<< ./demo.tsx

</ReactDemo>

## 嵌套配置

内层只覆盖尺寸，其他设置继续继承。

<ReactDemo name="config-provider" example="advanced" key="config-provider-advanced">

<<< ./advanced.tsx

</ReactDemo>

## API

常用参数如下，完整类型见 `ConfigProviderProps`。默认值一栏的「—」表示可省略且未指定固定值。

| 属性       | 类型                       | 默认值   | 说明                            |
| ---------- | -------------------------- | -------- | ------------------------------- |
| `disabled` | `boolean`                  | 继承配置 | 禁用交互，显式 false 可覆盖父级 |
| `size`     | `small \| medium \| large` | medium   | 可从 ConfigProvider 继承        |
| `children` | `ReactNode`                | —        | 展示内容                        |

## 使用注意

尺寸适用于 Button 和 Switch。禁用设置适用于 Button、Checkbox、Switch、Select、RadioGroup、TextField、NumberField、SearchField、Slider 和 Pagination。
