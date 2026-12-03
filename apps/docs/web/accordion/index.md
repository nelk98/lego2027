# Accordion 手风琴

组织一组可折叠的信息，适合常见问题或分组设置。

## 引入

首次使用请先[引入公共样式](../../guide)。

```tsx
import { Accordion } from '@lego/ui-web'
```

## 基本用法

点击标题展开内容，再次点击收起。

<ReactDemo name="accordion" example="demo" key="accordion-demo">

<<< ./demo.tsx

</ReactDemo>

## 同时展开多项

defaultExpandedKeys 指定初始展开项。

<ReactDemo name="accordion" example="advanced" key="accordion-advanced">

<<< ./advanced.tsx

</ReactDemo>

## API

常用参数如下，完整类型见 `AccordionProps`。默认值一栏的「—」表示可省略且未指定固定值。

| 属性                                 | 类型                       | 默认值 | 说明                                            |
| ------------------------------------ | -------------------------- | ------ | ----------------------------------------------- |
| `items`                              | `readonly AccordionItem[]` | 必填   | 每项包含 key、label、children 和可选的 disabled |
| `allowsMultipleExpanded`             | `boolean`                  | false  | 允许展开多项                                    |
| `expandedKeys / defaultExpandedKeys` | `Iterable<Key>`            | —      | 受控或初始展开集合                              |
| `onExpandedChange`                   | `(keys: Set<Key>) => void` | —      | 返回展开集合                                    |
