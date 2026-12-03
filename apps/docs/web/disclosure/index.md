# Disclosure 折叠面板

单个内容区域的展开和收起。多个关联区域可使用 Accordion。

## 引入

首次使用请先[引入公共样式](../../guide)。

```tsx
import { Disclosure } from '@lego/ui-web'
```

## 基本用法

用 title 生成触发按钮。

<ReactDemo name="disclosure" example="demo" key="disclosure-demo">

<<< ./demo.tsx

</ReactDemo>

## 受控展开

外部控件和面板共用一个布尔状态。

<ReactDemo name="disclosure" example="advanced" key="disclosure-advanced">

<<< ./advanced.tsx

</ReactDemo>

## API

常用参数如下，完整类型见 `DisclosureProps`。默认值一栏的「—」表示可省略且未指定固定值。

| 属性                           | 类型                      | 默认值 | 说明               |
| ------------------------------ | ------------------------- | ------ | ------------------ |
| `title`                        | `string`                  | —      | 触发按钮文字       |
| `isExpanded / defaultExpanded` | `boolean`                 | false  | 当前或初始展开状态 |
| `onExpandedChange`             | `(open: boolean) => void` | —      | 展开状态变化       |
| `children`                     | `ReactNode`               | —      | 展示内容           |
