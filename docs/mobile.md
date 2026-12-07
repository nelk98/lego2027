# Taro 与 React Native

两个组件包共享 `@lego/shared/mobile-controls` 的属性契约。MobilePanel 接受 `title`、可选的 `label` 和子内容。MobileChoice 由父组件控制 `selected`，通过 `onChoose` 通知选择，支持 `disabled`。

## Taro H5 预览

本机先运行 `pnpm dev:h5`，再加载下方预览。这里运行的是 H5 页面，主题选择独立保存。

<ClientOnly><H5Preview /></ClientOnly>

```tsx
import { useState } from 'react'
import { MobileChoice, MobilePanel } from '@lego/ui-mobile'
import '@lego/styles/mobile.css'
import '@lego/ui-mobile/style.css'

export function Example() {
  const [checked, setChecked] = useState(false)
  return (
    <MobilePanel title="选项">
      <MobileChoice label="紧凑布局" selected={checked} onChoose={() => setChecked(!checked)} />
    </MobilePanel>
  )
}
```

## 微信小程序

运行 `pnpm dev:weapp`，在微信开发者工具中导入 `apps/mobile`。项目指向 `.cache/dev/weapp`。在工具或手机中检查原生按钮、布局和存储。

## iOS 与 Android

当前调试宿主使用 Expo SDK 54、React Native 0.81.5 和 React 19.1。安装 `@lego/ui-native` 时，按其 `peerDependencies` 配齐与宿主匹配的原生依赖。仓内完整版本组合记录在 `apps/native/package.json`。

使用 pnpm 隔离安装时，在宿主的 `pnpm-workspace.yaml` 补上这段依赖声明。`heroui-native@1.0.11` 的运行时代码导入了 Uniwind，但该版本的包清单只把它列在开发依赖中。仓库和独立发布包验收均使用此配置。

```yaml
packageExtensions:
  heroui-native@1.0.11:
    peerDependencies:
      uniwind: ^1.13.1
```

在宿主根目录创建 `global.css`。Lego 的样式入口已经包含 Tailwind、Uniwind 和 HeroUI Native 基础样式。

```css
@import '@lego/ui-native/styles.css';
```

Expo 的 `metro.config.js` 用 Uniwind 包装现有 Metro 配置，把同一个 CSS 文件传给编译器。

```js
const { getDefaultConfig } = require('expo/metro-config')
const { withUniwindConfig } = require('uniwind/metro')

module.exports = withUniwindConfig(getDefaultConfig(__dirname), { cssEntryFile: './global.css' })
```

在应用入口加载一次样式，按下面的顺序挂载手势根、安全区与主题。此例的入口文件与 `global.css` 位于同一目录。`NativeThemeProvider` 内部挂载官方 Provider，向组件及浮层同步 Lego 主题。

```tsx
import './global.css'
import { GestureHandlerRootView } from 'react-native-gesture-handler'
import { SafeAreaProvider, useSafeAreaInsets } from 'react-native-safe-area-context'
import { MobilePanel, NativeThemeProvider } from '@lego/ui-native'

function Content() {
  const insets = useSafeAreaInsets()
  return (
    <NativeThemeProvider theme={{ accent: 'teal', mode: 'dark' }} toastInsets={insets}>
      <MobilePanel title="外观" label="深色" />
    </NativeThemeProvider>
  )
}

export function App() {
  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
      <SafeAreaProvider>
        <Content />
      </SafeAreaProvider>
    </GestureHandlerRootView>
  )
}
```

### 原生组件目录

[浏览原生组件的 API、使用示例与平台说明](./native/)。在调试应用的「外观」切换主题色或深浅模式后，可回到相应分组查看效果。

系统开启「减少动态效果」时，选择、展开和数值变更会直接显示结果。H5 预览通过浏览器的 `prefers-reduced-motion` 跟随同一偏好。

### 数量与进度

NumberStepper 支持受控值、上下限、小数步长和长按连调。ProgressBar 根据同一数值计算百分比，Badge 可以独立显示数量或叠在锚点上。调试应用中的「Pro 组件」可直接操作此示例。[Badge](https://heroui.pro/docs/native/components/badge) · [ProgressBar](https://heroui.pro/docs/native/components/progress-bar) · [NumberStepper](https://heroui.pro/docs/native/components/number-stepper)

<<< ../apps/native/src/ProDemo.tsx
