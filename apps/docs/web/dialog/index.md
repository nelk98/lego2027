# Dialog 对话框

展示需要集中处理的内容。关闭后焦点返回触发按钮。

## 引入

首次使用请先[引入公共样式](../../guide)。

```tsx
import { Dialog } from '@lego/ui-web'
```

## 基本用法

父组件同步弹窗状态。

<ReactDemo name="dialog" example="demo" key="dialog-demo">

<<< ./demo.tsx

</ReactDemo>

## 编辑表单

自定义 footer 后用 slot="close" 关闭弹窗。

<ReactDemo name="dialog" example="advanced" key="dialog-advanced">

<<< ./advanced.tsx

</ReactDemo>

## API

常用参数如下，完整类型见 `DialogProps`。默认值一栏的「—」表示可省略且未指定固定值。

| 属性             | 类型                      | 默认值   | 说明             |
| ---------------- | ------------------------- | -------- | ---------------- |
| `title`          | `string`                  | 必填     | 对话框标题       |
| `description`    | `string`                  | —        | 说明文本         |
| `triggerLabel`   | `string`                  | 打开弹窗 | 触发按钮文字     |
| `open`           | `boolean`                 | —        | 受控打开状态     |
| `onOpenChange`   | `(open: boolean) => void` | —        | 通知打开和关闭   |
| `defaultOpen`    | `boolean`                 | false    | 初始打开状态     |
| `closeLabel`     | `string`                  | 关闭     | 默认关闭按钮文字 |
| `triggerVariant` | `ButtonProps["variant"]`  | primary  | 触发按钮样式     |
| `footer`         | `ReactNode`               | 关闭按钮 | 替换操作区       |
| `children`       | `ReactNode`               | —        | 展示内容         |
