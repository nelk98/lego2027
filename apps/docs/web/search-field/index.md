# SearchField 搜索框

内置搜索图标和清空按钮，支持即时过滤和回车提交。

## 引入

首次使用请先[引入公共样式](../../guide)。

```tsx
import { SearchField } from '@lego/ui-web'
```

## 基本用法

输入关键词后按回车查看已提交的内容。

<ReactDemo name="search-field" example="demo" key="search-field-demo">

<<< ./demo.tsx

</ReactDemo>

## 即时筛选

每次输入都更新列表，清空后恢复全部条目。

<ReactDemo name="search-field" example="advanced" key="search-field-advanced">

<<< ./advanced.tsx

</ReactDemo>

## API

常用参数如下，完整类型见 `SearchFieldProps`。默认值一栏的「—」表示可省略且未指定固定值。

| 属性           | 类型                      | 默认值   | 说明                                  |
| -------------- | ------------------------- | -------- | ------------------------------------- |
| `label`        | `string`                  | —        | 可见标签，省略时提供 aria-label       |
| `placeholder`  | `string`                  | —        | 空值提示                              |
| `description`  | `string`                  | —        | 辅助说明                              |
| `error`        | `string`                  | —        | 非空时标记无效并关联提示              |
| `disabled`     | `boolean`                 | 继承配置 | 禁用交互，显式 false 可覆盖父级       |
| `variant`      | `primary \| secondary`    | 随层级   | 默认 Surface 或 Card 内使用 secondary |
| `name`         | `string`                  | —        | 表单提交字段名                        |
| `value`        | `string`                  | —        | 受控值                                |
| `defaultValue` | `string`                  | —        | 非受控初始值                          |
| `onChange`     | `(value: string) => void` | —        | 返回新值                              |
| `onSubmit`     | `(value: string) => void` | —        | 按回车提交                            |
| `onClear`      | `() => void`              | —        | 用户清空时调用                        |

## 使用注意

受控时在 onChange 中更新 value。传入 children 会替换自动生成的字段内容，适合需要自定义布局的场景。
