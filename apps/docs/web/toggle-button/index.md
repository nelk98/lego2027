# ToggleButton 切换按钮

用于工具栏中可持续按下的选项。切换时保持按钮名称稳定。

## 引入

首次使用请先[引入公共样式](../../guide)。

```tsx
import { ToggleButton } from '@lego/ui-web'
```

## 基本用法

按钮初始为按下状态。

<ReactDemo name="toggle-button" example="demo" key="toggle-button-demo">

<<< ./demo.tsx

</ReactDemo>

## 受控切换

父组件根据布尔值调整预览文字。

<ReactDemo name="toggle-button" example="advanced" key="toggle-button-advanced">

<<< ./advanced.tsx

</ReactDemo>

## API

常用参数如下，完整类型见 `ToggleButtonProps`。默认值一栏的「—」表示可省略且未指定固定值。

| 属性                           | 类型                          | 默认值 | 说明               |
| ------------------------------ | ----------------------------- | ------ | ------------------ |
| `isSelected / defaultSelected` | `boolean`                     | false  | 受控或初始按下状态 |
| `onChange`                     | `(selected: boolean) => void` | —      | 返回新的状态       |
| `isDisabled`                   | `boolean`                     | false  | 禁用交互           |
| `children`                     | `ReactNode`                   | —      | 展示内容           |
