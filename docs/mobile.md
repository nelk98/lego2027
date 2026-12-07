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

运行 `pnpm dev:native`，使用与 Expo SDK 54 匹配的 Expo Go 或模拟器打开。组件从 `@lego/ui-native` 导入，外层用 `NativeThemeProvider` 传入主题。原生样式由 StyleSheet 实现，无需加载 CSS。

```tsx
import { MobilePanel, NativeThemeProvider } from '@lego/ui-native'

export function Example() {
  return (
    <NativeThemeProvider theme={{ accent: 'teal', mode: 'dark' }}>
      <MobilePanel title="外观" label="深色" />
    </NativeThemeProvider>
  )
}
```

### 原生组件目录

[浏览 46 个原生组件的 API、使用示例与平台说明](./native/)。在调试应用的「外观」切换主题色或深浅模式后，可回到相应分组查看效果。

系统开启「减少动态效果」时，选择、展开和数值变更会直接显示结果。H5 预览通过浏览器的 `prefers-reduced-motion` 跟随同一偏好。

### 数量与进度

NumberStepper 支持受控值、上下限、小数步长和长按连调。ProgressBar 根据同一数值计算百分比，Badge 可以独立显示数量或叠在锚点上。调试应用中的「Pro 组件」可直接操作此示例。[Badge](https://heroui.pro/docs/native/components/badge) · [ProgressBar](https://heroui.pro/docs/native/components/progress-bar) · [NumberStepper](https://heroui.pro/docs/native/components/number-stepper)

<<< ../apps/native/src/ProDemo.tsx
