# Tooltip 提示气泡

悬停或键盘聚焦显示简短提示。重要信息应直接展示。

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

| 属性                   | 类型                        | 默认值 | 说明                         |
| ---------------------- | --------------------------- | ------ | ---------------------------- |
| `content`              | `ReactNode`                 | —      | 浮层内容                     |
| `placement`            | `TooltipProps["placement"]` | —      | 首选方向，空间不足时自动调整 |
| `children`             | `ReactElement`              | 必填   | 可聚焦的触发器               |
| `isOpen / defaultOpen` | `boolean`                   | false  | 受控或初始打开状态           |
| `onOpenChange`         | `(open: boolean) => void`   | —      | 通知打开和关闭               |
| `delay`                | `number`                    | 1500   | 悬停等待毫秒数               |
