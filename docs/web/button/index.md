---
apiPreviews:
  variant: api/fields.tsx
  size: api/fields.tsx
  disabled: api/fields.tsx
  loading: api/fields.tsx
  icon: api/fields.tsx
  iconPosition: api/fields.tsx
  block: api/fields.tsx
  type: api/fields.tsx
  onClick: api/fields.tsx
  onPress: api/fields.tsx
  aria-label: api/fields.tsx
  children: api/fields.tsx
---

# Button 按钮

用于提交、保存或触发操作。一个操作区通常只保留一个主按钮，删除等高风险操作使用危险样式，并在必要时增加确认。

## 基本用法

按下按钮更新计数。调整右侧参数可同步查看效果和源码，重置参数会保留计数。

<ReactDemo name="button" example="demo" key="button-demo">

<<< ./demo.tsx

</ReactDemo>

## 操作层级

主要操作、辅助操作和危险操作分别使用不同的 variant。

<ReactDemo name="button" example="variants" key="button-variants">

<<< ./variants.tsx

</ReactDemo>

## 尺寸与禁用

工具栏使用小尺寸，页面主操作可使用大尺寸。

<ReactDemo name="button" example="sizes" key="button-sizes">

<<< ./sizes.tsx

</ReactDemo>

## 图标与宽度

icon 接受任意图标节点。仅显示图标时用 aria-label 说明操作。

<ReactDemo name="button" example="icons" key="button-icons">

<<< ./icons.tsx

</ReactDemo>

## 异步提交

表单统一处理提交。示例用短暂延迟模拟保存，在 finally 中恢复按钮。

<ReactDemo name="button" example="submit" key="button-submit">

<<< ./submit.tsx

</ReactDemo>

## API

| 属性           | 类型                                                                            | 默认值   | 说明                            |
| -------------- | ------------------------------------------------------------------------------- | -------- | ------------------------------- |
| `variant`      | `primary \| secondary \| tertiary \| outline \| ghost \| danger \| danger-soft` | primary  | 视觉强调程度                    |
| `size`         | `small \| medium \| large`                                                      | medium   | 可从 ConfigProvider 继承        |
| `disabled`     | `boolean`                                                                       | 继承配置 | 禁用交互，显式 false 可覆盖父级 |
| `loading`      | `boolean`                                                                       | false    | 替换图标并阻止重复触发          |
| `icon`         | `ReactNode`                                                                     | —        | 图标节点                        |
| `iconPosition` | `start \| end`                                                                  | start    | 图标或加载指示的位置            |
| `block`        | `boolean`                                                                       | false    | 占满可用宽度                    |
| `type`         | `button \| submit \| reset`                                                     | button   | 原生表单行为                    |
| `onClick`      | `(event) => void`                                                               | —        | 点击回调                        |
| `onPress`      | `(event) => void`                                                               | —        | HeroUI 统一按压事件             |
| `aria-label`   | `string`                                                                        | —        | 纯图标按钮必须提供名称          |
| `children`     | `ReactNode`                                                                     | —        | 展示内容                        |

## 使用注意

同一操作选择 onClick 或 onPress 之一。提交按钮把业务逻辑放在表单的 onSubmit 中，避免重复执行。页面跳转使用 Link。
