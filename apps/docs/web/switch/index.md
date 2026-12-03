# Switch 开关

切换布尔状态。适合即时生效的设置。

## 引入

首次使用请先[引入公共样式](../../guide)。

```tsx
import { Switch } from '@lego/ui-web'
```

## 基本用法

点击标签或按空格切换，状态由父组件保存。

<ReactDemo name="switch" example="demo" key="switch-demo">

<<< ./demo.tsx

</ReactDemo>

## 默认选中与禁用

无需同步状态时只设置初始值。

<ReactDemo name="switch" example="advanced" key="switch-advanced">

<<< ./advanced.tsx

</ReactDemo>

## API

常用参数如下，完整类型见 `SwitchProps`。默认值一栏的「—」表示可省略且未指定固定值。

| 属性             | 类型                         | 默认值   | 说明                            |
| ---------------- | ---------------------------- | -------- | ------------------------------- |
| `label`          | `string`                     | 必填     | 可点击的文字                    |
| `checked`        | `boolean`                    | —        | 受控状态                        |
| `defaultChecked` | `boolean`                    | false    | 初始状态                        |
| `onChange`       | `(checked: boolean) => void` | —        | 返回布尔值                      |
| `name`           | `string`                     | —        | 表单字段名                      |
| `disabled`       | `boolean`                    | 继承配置 | 禁用交互，显式 false 可覆盖父级 |
| `size`           | `small \| medium \| large`   | medium   | 可从 ConfigProvider 继承        |
