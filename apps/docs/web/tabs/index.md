# Tabs 选项卡

用选项卡在同级内容之间切换，标题与面板共用稳定的 key。

## 引入

首次使用请先[引入公共样式](../../guide)。

```tsx
import { Tabs } from '@lego/ui-web'
```

## 基本用法

点击标题或用方向键切换。

<ReactDemo name="tabs" example="demo" key="tabs-demo">

<<< ./demo.tsx

</ReactDemo>

## 受控与禁用

父级保存当前 key，禁用项无法切换。

<ReactDemo name="tabs" example="advanced" key="tabs-advanced">

<<< ./advanced.tsx

</ReactDemo>

## API

常用参数如下，完整类型见 `TabsProps`。默认值一栏的「—」表示可省略且未指定固定值。

| 属性               | 类型                    | 默认值     | 说明                                            |
| ------------------ | ----------------------- | ---------- | ----------------------------------------------- |
| `items`            | `readonly TabsItem[]`   | 必填       | 每项包含 key、label、children 和可选的 disabled |
| `label`            | `string`                | 选项卡     | 列表的可访问名称                                |
| `activeKey`        | `string`                | —          | 受控选中项                                      |
| `defaultActiveKey` | `string`                | 首个可用项 | 初始选中项                                      |
| `onChange`         | `(key: string) => void` | —          | 返回选中项的 key                                |
