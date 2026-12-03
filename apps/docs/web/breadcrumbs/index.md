# Breadcrumbs 面包屑

展示当前位置及上级入口。

## 引入

首次使用请先[引入公共样式](../../guide)。

```tsx
import { Breadcrumbs } from '@lego/ui-web'
```

## 基本用法

最后一项表示当前页。

<ReactDemo name="breadcrumbs" example="demo" key="breadcrumbs-demo">

<<< ./demo.tsx

</ReactDemo>

## 多级路径

使用相对链接可保留站点部署前缀。

<ReactDemo name="breadcrumbs" example="advanced" key="breadcrumbs-advanced">

<<< ./advanced.tsx

</ReactDemo>

## API

常用参数如下，完整类型见 `BreadcrumbsProps`。默认值一栏的「—」表示可省略且未指定固定值。

| 属性         | 类型                         | 默认值 | 说明                           |
| ------------ | ---------------------------- | ------ | ------------------------------ |
| `items`      | `readonly BreadcrumbsItem[]` | 必填   | 每项包含 key、label、可选 href |
| `aria-label` | `string`                     | —      | 导航区域名称                   |
