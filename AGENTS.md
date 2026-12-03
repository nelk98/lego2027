# Lego 仓库约定

- 公共包使用 `@lego` 作用域。不得加入部门业务模型、API 地址、品牌、权限码或流程。
- 组件与调试页面使用 TypeScript 和 React TSX。Web 和 Electron 渲染进程使用 HeroUI React，优先组合官方组件。扩展组件对外提供方便使用的 props、事件与可选上下文。
- H5 和微信小程序使用 Taro React 组件，iOS 和 Android 使用 React Native 自定义组件。两套渲染实现共享无 UI 逻辑、主题与适合共用的交互契约。原生组件使用 StyleSheet 和原生控件。
- 仓内通过包名和公开子路径访问源码，由消费端编译。不要跨包引用相对路径。调试服务只能使用源码。只有根目录的 `pnpm build` 整体构建才生成 dist，单端检查与监听产物放在 .cache。
- 通过 pnpm pack/publish 导出 dist。新增公开入口时同步更新本地 exports、publishConfig.exports 和独立消费验收。
- shared 和 core 保持无 UI、无框架、无平台全局。平台 API 放在对应的适配层，组件外观复用 styles 的语义颜色。前后台调试应用位于 apps，示例只使用通用场景。
- TS、TSX、脚本和样式遵循根目录 Prettier 配置。公开 API 用中文注释说明不直观的输入、返回值和边界行为，平台兼容处理注明原因。
- Web / 小程序自有样式优先用 SCSS，Web 使用 Tailwind v4 与 HeroUI 原生 CSS 入口。Taro 使用 UnoCSS。React Native 不导入 DOM 工具类和 SCSS。
- UI 源码按组件归档到各包的 `src/components/<kebab-case>/`，专属 TSX 和样式放在一起。包根只暴露稳定 API。源码逻辑和组件契约用 Vitest 测试，平台编译结果和交互分别验收。
- 组件的 props、选项类型与实现就近定义。另一组件复用相同契约时使用 `import type`，从包入口统一导出公开类型。仓内相对导入 TypeScript 源文件时写实际的 `.ts` / `.tsx` 后缀，包名、公开子路径和真实 JS 文件保留原写法。
- 文档站位于 apps/docs，VitePress 的 Vue 代码仅限站点适配。Web 示例使用 React TSX，通过包名消费源码。每个组件的 Markdown 与可运行示例放在同一目录，展示代码直接引用示例文件。
