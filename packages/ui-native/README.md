# @lego/ui-native

供 React Native iOS / Android 宿主使用。用 `NativeThemeProvider` 传入 `@lego/core/theme` 的 Theme。控件和 `useNativeColors()` 从最近的 Provider 获取适合原生 StyleSheet 的颜色。宿主决定主题偏好的存储位置。

| 组件           | 用法                                                             |
| -------------- | ---------------------------------------------------------------- |
| `MobileChoice` | 传入 label、selected、disabled 和 onChoose。父组件控制选中状态。 |
| `MobilePanel`  | 传入 title、可选说明 label，可组合任意原生 children。            |

两个控件的属性复用 `@lego/shared/mobile-controls`。实现放在 `src/components/<kebab-case>/`，通过 React Native 的 Pressable、Text 和 View 渲染。仓内 Metro 直接编译源码，发布包从相同包名加载编译后的 JS 及声明。
