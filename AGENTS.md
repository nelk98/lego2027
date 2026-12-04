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

## Web 组件封装与文档

- 参照 Semi Design、Ant Design 的使用体验。常用场景通过单个组件的 props、配置数组和事件完成，复杂结构保留可选插槽。由 Lego 处理底层子组件组合、样式、键盘交互和无障碍名称。公开组件及类型从 `@lego/ui-web` 导出，保持业务无关。
- 新增或改写组件时先核对官方文档与锁定版本。首个可运行示例保留官方主要场景、布局、操作与交互，通过 Lego API 实现，附官方链接并注明版本差异和适配。自选场景放在后续示例。
- 文档示例必须使用被介绍组件的 Lego 入口。验证配置、受控状态和事件的 Vitest 契约，并在浏览器核对首例与官方的交互和窄屏表现。
- 公共安装、样式和依赖说明集中在接入指南。组件页引用相关组件文档，避免重复定义其 API。示例按场景需要添加。
- HeroUI Pro 仅作为设计和交互参考。直接使用 HeroUI 和必要的基础库实现，不引入 Pro 包、类型或 CSS。
- 组件文档由 apps/docs/.vitepress/component-docs.ts 统一生成导入、官方链接、类型说明和关联组件。登记 Pro 来源用于菜单徽标。API 和配置项表使用属性、类型、默认值、说明四列，必填项标注「必填」。
