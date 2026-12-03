# ConfirmDialog 确认框

用于同步确认操作。取消或按 Esc 只关闭窗口。

## 引入

首次使用请先[引入公共样式](../../guide)。

```tsx
import { ConfirmDialog } from '@lego/ui-web'
```

## 基本用法

确认后计数增加，取消不会改变数据。

<ReactDemo name="confirm-dialog" example="demo" key="confirm-dialog-demo">

<<< ./demo.tsx

</ReactDemo>

## 自定义操作文字

明确说明操作结果。

<ReactDemo name="confirm-dialog" example="advanced" key="confirm-dialog-advanced">

<<< ./advanced.tsx

</ReactDemo>

## API

常用参数如下，完整类型见 `ConfirmDialogProps`。默认值一栏的「—」表示可省略且未指定固定值。

| 属性           | 类型                      | 默认值   | 说明           |
| -------------- | ------------------------- | -------- | -------------- |
| `title`        | `string`                  | 必填     | 对话框标题     |
| `description`  | `string`                  | —        | 说明文本       |
| `triggerLabel` | `string`                  | 打开弹窗 | 触发按钮文字   |
| `open`         | `boolean`                 | —        | 受控打开状态   |
| `onOpenChange` | `(open: boolean) => void` | —        | 通知打开和关闭 |
| `onConfirm`    | `() => void`              | 必填     | 确认时执行     |
| `confirmLabel` | `string`                  | 确定     | 确认按钮       |
| `cancelLabel`  | `string`                  | 取消     | 取消按钮       |

## 使用注意

确认后立即关闭，不等待 Promise。需要等待异步结果时使用受控 Dialog 和 loading 按钮。
