# Popover 浮层

点击触发按钮打开可交互的浮层，按 Esc 或点击外部关闭。

## 引入

首次使用请先[引入公共样式](../../guide)。

```tsx
import { Popover } from '@lego/ui-web'
```

## 基本用法

按钮作为触发器，内容通过 content 提供。

<ReactDemo name="popover" example="demo" key="popover-demo">

<<< ./demo.tsx

</ReactDemo>

## 受控关闭

操作完成后主动关闭浮层。

<ReactDemo name="popover" example="advanced" key="popover-advanced">

<<< ./advanced.tsx

</ReactDemo>

## API

常用参数如下，完整类型见 `PopoverProps`。默认值一栏的「—」表示可省略且未指定固定值。

| 属性                   | 类型                        | 默认值 | 说明                         |
| ---------------------- | --------------------------- | ------ | ---------------------------- |
| `content`              | `ReactNode`                 | —      | 浮层内容                     |
| `placement`            | `PopoverProps["placement"]` | —      | 首选方向，空间不足时自动调整 |
| `children`             | `ReactElement`              | 必填   | 可聚焦的触发器               |
| `isOpen / defaultOpen` | `boolean`                   | false  | 受控或初始打开状态           |
| `onOpenChange`         | `(open: boolean) => void`   | —      | 通知打开和关闭               |
| `title`                | `string`                    | —      | 浮层标题                     |
