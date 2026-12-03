# Pagination 分页

根据记录总数计算页数，自动提供前后翻页、首尾页和省略号。

## 引入

首次使用请先[引入公共样式](../../guide)。

```tsx
import { Pagination } from '@lego/ui-web'
```

## 基本用法

只传 total 即可在组件内维护页码。

<ReactDemo name="pagination" example="demo" key="pagination-demo">

<<< ./demo.tsx

</ReactDemo>

## 受控分页

页码从 1 起算，可据此计算数据偏移量。

<ReactDemo name="pagination" example="advanced" key="pagination-advanced">

<<< ./advanced.tsx

</ReactDemo>

## API

常用参数如下，完整类型见 `PaginationProps`。默认值一栏的「—」表示可省略且未指定固定值。

| 属性             | 类型                     | 默认值   | 说明                            |
| ---------------- | ------------------------ | -------- | ------------------------------- |
| `total`          | `number`                 | 必填     | 记录总数                        |
| `pageSize`       | `number`                 | 10       | 每页记录数，须为正整数          |
| `current`        | `number`                 | —        | 受控页码                        |
| `defaultCurrent` | `number`                 | 1        | 初始页码                        |
| `onChange`       | `(page: number) => void` | —        | 用户切换页码                    |
| `disabled`       | `boolean`                | 继承配置 | 禁用交互，显式 false 可覆盖父级 |

## 使用注意

当前页超出范围时显示最近的有效页。总数为 0 时显示第 1 页。总数变化不会触发 onChange，受控页面需要同步校正查询参数。
