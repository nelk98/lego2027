# Tooltip 提示气泡

悬停或键盘聚焦显示简短提示。重要信息应直接展示。

## 引入

首次使用请先[引入公共样式](../../guide)。

```tsx
import { Tooltip } from '@lego/ui-web'
```

## 基本用法

按钮作为触发器，内容通过 content 提供。

<ReactDemo name="tooltip" example="demo" key="tooltip-demo">

<<< ./demo.tsx

</ReactDemo>

## 提示方向

用 placement 指定首选方向。

<ReactDemo name="tooltip" example="advanced" key="tooltip-advanced">

<<< ./advanced.tsx

</ReactDemo>

## API

常用参数如下，完整类型见 `TooltipProps`。默认值一栏的「—」表示可省略且未指定固定值。

| 属性                   | 类型                        | 默认值 | 说明                         |
| ---------------------- | --------------------------- | ------ | ---------------------------- |
| `content`              | `ReactNode`                 | —      | 浮层内容                     |
| `placement`            | `TooltipProps["placement"]` | —      | 首选方向，空间不足时自动调整 |
| `children`             | `ReactElement`              | 必填   | 可聚焦的触发器               |
| `isOpen / defaultOpen` | `boolean`                   | false  | 受控或初始打开状态           |
| `onOpenChange`         | `(open: boolean) => void`   | —      | 通知打开和关闭               |
| `delay`                | `number`                    | 1500   | 悬停等待毫秒数               |
