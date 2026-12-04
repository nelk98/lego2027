# Select 选择器

从一组选项中选择一个字符串值。选项较多时使用下拉列表。

## 基本用法

选中后展示对应的 value。

<ReactDemo name="select" example="demo" key="select-demo">

<<< ./demo.tsx

</ReactDemo>

## 禁用单项

不可用项保留在列表中，无法被选中。

<ReactDemo name="select" example="advanced" key="select-advanced">

<<< ./advanced.tsx

</ReactDemo>

## API

| 属性           | 类型                      | 默认值   | 说明                            |
| -------------- | ------------------------- | -------- | ------------------------------- |
| `label`        | `string`                  | 必填     | 控件的可访问名称                |
| `options`      | `readonly ChoiceOption[]` | 必填     | 选项数组                        |
| `value`        | `string`                  | —        | 受控值                          |
| `defaultValue` | `string`                  | —        | 非受控初始值                    |
| `onChange`     | `(value: string) => void` | —        | 返回新值                        |
| `name`         | `string`                  | —        | 表单字段名                      |
| `disabled`     | `boolean`                 | 继承配置 | 禁用交互，显式 false 可覆盖父级 |

## 使用注意

<!--@include: ../../.vitepress/notes/choice.md-->
