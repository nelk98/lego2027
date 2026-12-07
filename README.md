# Lego

供多个业务仓库使用的 React 前端基础库。共享包不含部门模型、接口地址、权限码或业务流程。

| 目标                | 调试应用                       | UI 包                                           | 渲染与样式                                                                          |
| ------------------- | ------------------------------ | ----------------------------------------------- | ----------------------------------------------------------------------------------- |
| 后台 Web、Electron  | [apps/web](apps/web/README.md) | [@lego/ui-web](packages/ui-web/README.md)       | React TSX、HeroUI React、Tailwind CSS v4、自定义组件 SCSS。Electron 复用 Web 页面。 |
| 前台 H5、微信小程序 | [apps/mobile](apps/mobile)     | [@lego/ui-mobile](packages/ui-mobile/README.md) | Taro React、自定义 Taro 组件、UnoCSS、SCSS。H5 和小程序使用同一份页面。             |
| 原生 iOS、Android   | [apps/native](apps/native)     | [@lego/ui-native](packages/ui-native)           | Expo、React Native、HeroUI Native 与 Uniwind。                                      |

## 启动调试

使用 `.nvmrc` 指定的 Node 22.18.0 和 pnpm 10.15.0。首次运行 `pnpm install --frozen-lockfile`。

| 命令                           | 用途                                                                               |
| ------------------------------ | ---------------------------------------------------------------------------------- |
| `pnpm dev:web`                 | 打开后台开发服务，默认地址为 <http://127.0.0.1:4318>                               |
| `pnpm dev:desktop`             | 在 Electron 壳中打开同一份后台源码                                                 |
| `pnpm dev:h5`                  | 打开前台 H5 开发服务，默认地址为 <http://127.0.0.1:4319>                           |
| `pnpm dev:weapp`               | 监听小程序。在微信开发者工具中导入 `apps/mobile`，默认使用游客 AppID               |
| `pnpm dev:native`              | 启动 Metro，可选择 iOS 或 Android。也可运行 `pnpm -C apps/native ios` 或 `android` |
| `pnpm test`、`pnpm test:watch` | 使用 Vitest 运行源码和组件契约测试                                                 |

应用各自声明与渲染器匹配的 React 版本。Taro 4.1 使用 React 18，HeroUI 和原生宿主使用 React 19。各 UI 包把 React 列为 peer dependency，同一页面只使用宿主的 React 实例。跨端复用的逻辑避免引入 React。

## 包边界

- `@lego/shared` 提供纯 TS 工具。`@lego/shared/mobile-controls` 统一前台面板、选择控件的公共属性，children 的类型由当前渲染器提供。
- `@lego/core/theme` 提供主题模型、校验及偏好逻辑。`@lego/core/pagination` 提供分页计算。`@lego/schema-form` 提供独立于渲染器的字段和校验契约。
- `@lego/platform/web` 与 `@lego/platform/taro` 适配同步文本存储。原生宿主将 AsyncStorage 传入 core 的 `createAsyncThemePreferences`，即可按用户选择的先后顺序保存主题。
- [@lego/styles](packages/styles/README.md) 保留旧库全部 16 个主题色及其浅深两种模式。Web 与 Taro 使用 CSS 变量，原生端通过 `@lego/styles/native` 取得对应的十六进制色值。不同应用各自保存用户选择。
- 三个 UI 包均按 `src/components/<组件名>/` 组织 TSX 与专属样式。后台优先使用官方 HeroUI，Lego 负责常用组合的 props、事件和上下文。Taro 与 React Native 可共用组件契约，分别实现平台原生交互。

## 仓内源码和对外发布

仓内通过包名或公开子路径导入，开发及独立构建均由宿主直接编译源码。公开路径在 package.json 的 `exports` 内指向 `src`，pnpm pack/publish 使用 `publishConfig.exports` 切换到 `dist`。

- `pnpm build:web`、`pnpm build:h5`、`pnpm build:weapp` 和 `pnpm build:native` 生成各应用自己的 `.cache`。原生命令导出两端的 Metro bundle，不生成 IPA、APK 或 AAB。
- 在干净工作区运行 `pnpm check:source` 可检查所有源码入口和意外生成的 `dist`。
- 仅根目录 `pnpm build` 生成发布产物。随后运行 `pnpm check:pack` 验证 tarball 的所有入口，`pnpm test:consumers` 会创建临时外部工作区，安装真实 tarball 并编译 Web、Taro 两端与原生两端。以上命令不会发布到 registry。
- 编译 Web、H5 后，运行 `pnpm exec playwright-core install chromium`、`pnpm test:browser` 可验证主题和后台控件交互。使用系统 Chrome 时可设 `LEGO_BROWSER_CHANNEL=chrome`。在外部消费验收中设置 `LEGO_TEST_BROWSER=1` 可对外部安装包执行相同检查。

## 代码风格

使用 `pnpm format` 格式化，`pnpm format:check` 仅检查。采用两空格缩进、120 列、JS/TS 单引号、无分号、无尾逗号与 LF。组件和兼容处理按 [仓库约定](AGENTS.md) 编写注释。

## 文档站

运行 `pnpm dev:docs`，访问 <http://127.0.0.1:4320/>。本机嵌入 H5 前先运行 `pnpm dev:h5`。部署时可设置 `LEGO_DOCS_H5_URL` 为允许嵌入的 H5 地址，`LEGO_DOCS_BASE` 为站点子路径（如 `/lego/`）。

`pnpm build:docs` 直接编译仓内源码，输出到 `docs/.cache/site`。运行 `pnpm preview:docs` 浏览静态文件，`pnpm test:docs` 验证默认根路径下的组件交互。使用系统 Chrome 时设置 `LEGO_BROWSER_CHANNEL=chrome`。整仓 `pnpm build` 将静态站点输出到 `docs/dist`。文档应用不发布到包源。

新增 Web 示例时，在 `docs/web/<组件名>/` 同时维护 `index.md` 和默认导出 React 组件的 `demo.tsx`。参考 [Button](docs/web/button/index.md) 绑定预览和源码，在 `.vitepress/config.mts` 添加侧栏链接。Vue 仅用于文档站的主题和示例挂载。

原生组件的用法和 API 见[原生组件目录](docs/native/index.md)。原生示例与组件页并排放在 `docs/native/<组件名>/`，手机预览由 Expo Metro 编译，使用与原生调试应用相同版本的 React、HeroUI Native 和 Uniwind。新增基础组件与 Pro 组件时遵循[原生封装规则](AGENTS.md#react-native-组件封装与文档)。
