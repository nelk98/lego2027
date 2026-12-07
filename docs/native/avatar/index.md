# Avatar 头像

为成员或联系人提供图片标识。图片缺失、正在加载或加载失败时显示备用内容。

## 头像尺寸

同一行按小、中、大顺序展示官方示例的蓝、紫、红三张头像。图片来自示例 CDN，加载中或失败时显示尺寸缩写。

<<< ./demo.tsx

## API

| 属性       | 类型                     | 默认值         | 说明                                                 |
| ---------- | ------------------------ | -------------- | ---------------------------------------------------- |
| `name`     | `string`                 | —              | 用于生成缩写和读屏名称。缺少姓名时读屏名称为“头像”。 |
| `source`   | `ImageProps['source']`   | —              | 原生图片资源，如本地资源编号或含 uri 的对象。        |
| `fallback` | `ReactNode`              | `姓名缩写或 ●` | 备用文本、图标或节点。                               |
| `size`     | `AvatarProps['size']`    | `md`           | sm、md、lg 的直径分别为 40、48、64。                 |
| `color`    | `AvatarProps['color']`   | `accent`       | 可选 accent、default、success、warning、danger。     |
| `variant`  | `AvatarProps['variant']` | `default`      | default 使用表面底色，soft 使用语义色浅底。          |
| `onError`  | `ImageProps['onError']`  | —              | 加载失败时接收原生 Image 错误事件。                  |
