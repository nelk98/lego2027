# Kbd 快捷键

展示快捷键提示。键盘监听和平台差异由应用处理。

## 引入

首次使用请先[引入公共样式](../../guide)。

```tsx
import { Kbd } from '@lego/ui-web'
```

## 基本用法

展示一个组合键。

<ReactDemo name="kbd" example="demo" key="kbd-demo">

<<< ./demo.tsx

</ReactDemo>

## 操作提示

把键位放在操作说明旁。

<ReactDemo name="kbd" example="advanced" key="kbd-advanced">

<<< ./advanced.tsx

</ReactDemo>

## API

常用参数如下，完整类型见 `KbdProps`。默认值一栏的「—」表示可省略且未指定固定值。

| 属性        | 类型        | 默认值 | 说明     |
| ----------- | ----------- | ------ | -------- |
| `children`  | `ReactNode` | —      | 展示内容 |
| `className` | `string`    | —      | 布局样式 |
