# React Native 调试应用

在仓库根目录安装依赖后，运行 `pnpm -C apps/native ios` 或 `pnpm -C apps/native android`。使用匹配 Expo SDK 54 的 Expo Go 和模拟器，也可运行 `pnpm -C apps/native dev` 后用同网段设备访问 Metro。

应用在 `global.css` 中导入 `@lego/ui-native/styles.css`，用 `withUniwindConfig` 包装 Expo Metro 配置。应用根通过 `GestureHandlerRootView`、`SafeAreaProvider` 和 `NativeThemeProvider` 配置手势、安全区和 HeroUI Native 主题。[新宿主配置示例](../../docs/mobile.md#ios-与-android)

页面展示 16 种主题色与深浅模式。选择会通过 AsyncStorage 保存在当前应用中。应用和包通过 Metro 的工作区解析直接编译 TSX 源码。

运行 `pnpm -C apps/native bundle` 可在 `.cache/bundle` 中生成 Android 与 iOS 各自的 Hermes 字节码及资源清单。此命令用于验证原生端 JavaScript 资源。安装用的 IPA 和 APK 需通过 Expo 的原生构建流程生成。

「原生组件目录」内可切换展示与反馈、表单输入、选择与弹层、Pro 组件。Pro 示例中调节已完成项目数量会同时改变徽标和进度。完整清单见[移动端组件文档](../../docs/mobile.md)。
