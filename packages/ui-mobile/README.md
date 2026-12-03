# @lego/ui-mobile

H5 与微信小程序使用 Taro React 控件。组件实现位于 `src/components/<kebab-case>/`，每个目录包含 TSX 与组件自己的 SCSS。React Native 的同名控件从 `@lego/ui-native` 引入。

| 组件           | 使用方式                                                                                            |
| -------------- | --------------------------------------------------------------------------------------------------- |
| `MobileChoice` | 通过 `label` 设置文字，父级用 `selected` 控制选中状态，`onChoose` 接收点击。`disabled` 可禁用操作。 |
| `MobilePanel`  | 通过 `title` 和可选的 `label` 设置标题栏，用 `children` 传入面板内容。                              |

在 Taro 应用入口导入 `@lego/styles/mobile.css` 和 `@lego/ui-mobile/style.css`，页面从 `@lego/ui-mobile` 导入组件。工作区直接处理 TSX 和 SCSS。执行整库构建时，TypeScript 按模块输出 JS 和声明，Sass 编译公开样式。JS 保留 `@tarojs/components` 的具名导入，供小程序编译器收集模板。
