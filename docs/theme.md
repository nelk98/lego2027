# 主题与样式

## Web 与 Electron

引入 `@lego/styles/web.css` 即可使用 HeroUI 的完整默认主题、基础样式和组件样式。入口包含 Tailwind Preflight，会重置宿主页面的标题和表单等元素。

默认使用浅色。在 html 上设置模式，页面和挂到 body 的弹层会同步变化。文档示例直接跟随站点的深浅模式。

```html
<html data-theme="dark"></html>
```

Web 已移除 Lego 主色类、颜色工具类和 `--lego-*` 变量。卡片使用 `--surface` 和 `--surface-foreground`，强调色使用 `--accent` 和 `--accent-foreground`。

Lego 的 Checkbox、RadioGroup、Select、TextField、NumberField 和 SearchField 在 HeroUI 默认的 Surface 或 Card 内自动使用 `secondary` 变体。普通容器只设置背景色不会提供 React 层级上下文。

## 自定义 Web 主题

在[主题编辑器](./theme-builder)中选择强调色、基础色、字体和圆角，切换深浅模式检查效果。可选用预设、锁定参数后随机生成，或撤销上一步。通过「查看代码」复制 CSS，通过「分享」保存可还原当前参数的链接。下载 CSS 后在应用入口按以下顺序引入。

```tsx
import '@lego/styles/web.css'
import '@lego/ui-web/components.css'
import './theme.css'
```

「组件」预览移植自 [HeroUI 中文官网](https://heroui.com/cn/themes)的公开示例。仪表盘保留 Lego 本地示例，官方整页模板通过 HeroUI Pro 预览入口查看。

导出的文件包含自定义主题所需的变量。字体使用设备已有字体。移除文件即可恢复 HeroUI 默认主题。

## 前台

Taro 将如 `lego-theme lego-dark lego-violet` 的主题类挂在页面容器上，UnoCSS 的 `presetLegoMobile()` 从 `@lego/styles/uno` 导入。React Native 通过 `@lego/styles/native` 的 `getNativeTheme(theme)` 获取十六进制语义色。
