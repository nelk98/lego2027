# 主题与样式

Web 组件页的主色菜单提供 16 种颜色。切换文档右上角的深浅模式，组件和弹层会同步变化。

## Web 与 Electron

把主题设置在 html 上，让挂到 body 的弹窗也能继承颜色。切换时移除旧模式和主色类，保留其他类。

```html
<html class="lego-theme lego-dark lego-violet" data-theme="dark"></html>
```

通过 `@lego/core/theme` 的 `accents`、`accentLabels`、`modes` 获取选项。默认蓝色浅色。自定义样式使用 `--lego-surface`、`--lego-text` 和 `--lego-accent`，主色填充上的文字使用 `--lego-on-accent`。

## 前台

Taro 将相同的类挂在页面容器上，UnoCSS 的 `presetLegoMobile()` 从 `@lego/styles/uno` 导入。React Native 通过 `@lego/styles/native` 的 `getNativeTheme(theme)` 获取十六进制语义色。
