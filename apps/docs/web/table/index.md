# Table 表格

用列配置和记录数组展示数据。第一列作为行标题，窄屏可以水平滚动。

## 引入

首次使用请先[引入公共样式](../../guide)。

```tsx
import { Table } from '@lego/ui-web'
```

## 基本用法

dataIndex 从每条记录读取字段，类型随 dataSource 推导。

<ReactDemo name="table" example="demo" key="table-demo">

<<< ./demo.tsx

</ReactDemo>

## 自定义单元格

render 接收整条记录，可直接渲染操作按钮。

<ReactDemo name="table" example="advanced" key="table-advanced">

<<< ./advanced.tsx

</ReactDemo>

## 加载与空数据

切换加载状态预览两种反馈。

<ReactDemo name="table" example="empty" key="table-empty">

<<< ./empty.tsx

</ReactDemo>

## 筛选与分页

先过滤完整记录，再按当前页切片。搜索词变化时回到第 1 页，避免筛选后当前页超出范围。服务端分页时直接传入响应中的当前页记录，并将记录总数传给 Pagination。

<ReactDemo name="table" example="paged" key="table-paged">

<<< ./paged.tsx

</ReactDemo>

## API

常用参数如下，完整类型见 `TableProps<T>`。默认值一栏的「—」表示可省略且未指定固定值。

| 属性         | 类型                                     | 默认值   | 说明                       |
| ------------ | ---------------------------------------- | -------- | -------------------------- |
| `columns`    | `readonly TableColumn<T>[]`              | 必填     | 列定义                     |
| `dataSource` | `readonly T[]`                           | 必填     | 当前页记录                 |
| `rowKey`     | `字段名 \| (row: T) => string \| number` | 必填     | 唯一行标识                 |
| `loading`    | `boolean`                                | false    | 暂时隐藏数据并显示加载提示 |
| `emptyText`  | `ReactNode`                              | 暂无数据 | 空列表提示                 |
| `aria-label` | `string`                                 | 数据表格 | 表格名称                   |

## 使用注意

每列必须提供唯一的 key 和标题 title。dataIndex 和 render 至少提供一个，render(row, index) 优先，index 从 0 开始。字段为空时显示空字符串。分页和请求由页面管理。
