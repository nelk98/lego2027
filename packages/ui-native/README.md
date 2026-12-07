# @lego/ui-native

供 React Native iOS / Android 宿主使用。用 `NativeThemeProvider` 传入 `@lego/core/theme` 的 Theme。控件和 `useNativeColors()` 从最近的 Provider 获取适合原生 StyleSheet 的颜色。宿主决定主题偏好的存储位置。

| 组件           | 用法                                                             |
| -------------- | ---------------------------------------------------------------- |
| `MobileChoice` | 传入 label、selected、disabled 和 onChoose。父组件控制选中状态。 |
| `MobilePanel`  | 传入 title、可选说明 label，可组合任意原生 children。            |

两个控件的属性复用 `@lego/shared/mobile-controls`。实现放在 `src/components/<kebab-case>/`，通过 React Native 的 Pressable、Text 和 View 渲染。仓内 Metro 直接编译源码，发布包从相同包名加载编译后的 JS 及声明。

## 组件来源与预览

Native 参考仓库为 [nelk98/hero-ui-native](https://github.com/nelk98/hero-ui-native/tree/a330c321e59c6caba7238f5277afc0e31948cc92)。其 `yarn.lock` 将开源基础库锁定在 `heroui-native@1.0.11`；徽标、进度条和数字步进器的 Pro 源码位于 `packages/ui-native-pro/src/components`。

Lego 当前以 React Native 控件和本地 StyleSheet 实现，文档 H5 预览通过 React Native Web 渲染同一份组件。参考仓库的模板使用 Uniwind 和 `heroui-native/styles`。运行 `pnpm dev:docs` 可在[组件目录](../../docs/native/index.md)浏览示例，`pnpm dev:native` 用于模拟器或设备预览。
