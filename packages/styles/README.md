# @lego/styles

Web、Electron、Taro、React Native 共用 16 套主色与浅深模式。各端只加载对应入口。

| 入口                       | 用途                    | 工作区                                              | npm 包                             |
| -------------------------- | ----------------------- | --------------------------------------------------- | ---------------------------------- |
| `@lego/styles/web.css`     | Web / Electron          | Tailwind CSS v4 源码，可由 `@tailwindcss/vite` 处理 | 已编译的 CSS，宿主无需再次编译样式 |
| `@lego/styles/mobile.css`  | Taro H5 / 微信小程序    | 纯 CSS                                              | 同一份 CSS                         |
| `@lego/styles/tokens.scss` | Sass 组件可选入口       | `@use` 模块                                         | 同一份 Sass 模块                   |
| `@lego/styles/uno`         | Taro 的 UnoCSS 构建配置 | TS 预设源码                                         | 编译好的 ESM 和类型声明            |
| `@lego/styles/native`      | React Native            | 纯 TS 语义色                                        | ESM 和类型声明                     |

原生端可调用 `getNativeTheme({ accent: 'teal', mode: 'dark' })`，将返回的 `background`、`text`、`accent` 等十六进制颜色传给原生控件。修改 `src/mobile.css` 的色板后运行 `pnpm --filter @lego/styles tokens:native` 同步原生色值。Vitest 会逐项比较 32 套配色。

## 移动端 UnoCSS 预设

在 H5 和微信小程序共用的 Taro Webpack 配置中注册预设。下面的代码放在异步配置函数内，应用入口引入 `uno.css` 与 `@lego/styles/mobile.css`。

```js
const { default: UnoCSS } = await import('@unocss/webpack')
const { presetLegoMobile } = await import('@lego/styles/uno')
const webpackChain = chain => {
  chain.plugin('lego-unocss').use(UnoCSS, [{ presets: [presetLegoMobile()] }])
}
```

预设包含三个布局类 `flex`、`items-center`、`justify-between`，以及与 Web 入口同名的八个语义颜色工具类。只生成源码中实际使用的类，类名应静态写在 TSX 中。预设没有 reset，也未启用完整的 Wind 工具集。组件包导出的 CSS 可以独立使用。

## 应用主题

在页面最外层元素同时设置三个类，例如 `lego-theme lego-dark lego-green`。在 Web 上将主题挂在 `html` 上可覆盖传送到 `body` 的 Dialog。在使用 HeroUI 自带的次级表面、输入状态等样式时，在同一元素同步设置 `data-theme="dark"` 或 `data-theme="light"`。

| 类       | 取值                                                     |
| -------- | -------------------------------------------------------- |
| 主题容器 | `lego-theme`                                             |
| 模式     | `lego-light`、`lego-dark`                                |
| 主色     | `lego-` 加色名，例如 `lego-light-blue`。可选色名见下文。 |

支持的 16 个色名为 `amber`、`blue`、`cyan`、`green`、`grey`、`indigo`、`light-blue`、`light-green`、`lime`、`orange`、`pink`、`red`、`teal`、`violet`、`purple`、`yellow`。省略色名时使用蓝色。

容器内可以使用 `--lego-bg`、`--lego-surface`、`--lego-text`、`--lego-muted`、`--lego-border`。主题色的用法见下表。

| 变量                                      | 用途                                                                      |
| ----------------------------------------- | ------------------------------------------------------------------------- |
| `--lego-accent`                           | 色卡和按钮填充，与本模式的原版 500 色阶一致。                             |
| `--lego-accent-50` 至 `--lego-accent-950` | 50、100、200、300、400、500、600、700、800、900 和 950 共 11 个旧库色阶。 |
| `--lego-accent-ink`                       | 背景或表面上的主色文字和焦点环。使用满足对比度的同系列色阶。              |
| `--lego-on-accent`                        | 放在主色填充上的文字。                                                    |
| `--lego-accent-hover`                     | 按钮悬停填充，与相同的 `--lego-on-accent` 配对。                          |

Web 入口同时映射 HeroUI 的 `--accent`、`--accent-foreground`、`--background`、`--foreground` 等变量。

Web 发布产物包含 Web 组件使用的 HeroUI v3 样式（Button、Modal、Select、ListBox、Radio、Switch 和 Checkbox） 和八个常用工具类，例如 `bg-lego-surface`、`text-lego-muted`。宿主自定义的其他 Tailwind 类需要通过宿主的样式入口构建。移动入口只包含类选择器和主题变量，避免将 Tailwind 的浏览器重置和 HeroUI 的 DOM 选择器带入 WXSS。

Sass 使用示例（支持包子路径的 Sass 构建器）：

```scss
@use '@lego/styles/tokens.scss' as lego;

.checkout-footer {
  color: lego.$color-text-base;
  background: lego.$color-surface;
  @include lego.safe-area-inset-bottom(padding-bottom, 12px);
}
```

## 从旧库迁入的内容

对照 [lego-1 的样式目录](https://github.com/nelk98/lego-1/tree/f3f3dba61e258d69d81e591ddfd0716dc4a07a47/shared/src/style) 的八个文件。

| 原文件                             | 处理和原因                                                                                                                                    |
| ---------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------- |
| `theme.scss`、`color.scss`         | 保留亮暗语义、深色背景以及全部 16 种主色。每个主色都保留旧库两种模式下各自的 11 个色阶和默认填充色。改用普通类管理主题，供 Web 和 Taro 使用。 |
| `functions.scss`、`variables.scss` | 保留 Sass 函数读取 CSS 变量和语义别名的做法。新模块使用 `--lego-` 命名且不会产生全局规则。旧包的未定义依赖不对外承诺。                        |
| `web.scss`、`mobile.scss`          | 保留双入口。Web 使用 HeroUI 的 Tailwind v4 构建链；移动端把背景和文字样式限定在页面主题容器，不覆盖每个原生控件。                             |
| `preflight.css`                    | 移除旧版本快照。两个入口均不加载 preflight，以免重置宿主的标题、链接和表单。                                                                  |
| `a.scss`                           | 跳过直播、促销、渐变等业务 token。当前基础组件未消费这些值。                                                                                  |

## 验证

在工作区根目录运行 `pnpm --filter @lego/styles test` 对照原版快照校验 352 个色值，并检查 32 组模式和主色组合的文字、按钮和边框对比度。日常开发和测试直接使用源码，无需生成发布文件。
