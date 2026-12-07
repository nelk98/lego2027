# @lego/ui-native

iOS、Android 和文档预览通过 `@lego/ui-native` 导入组件及其 Props 类型。宿主配置手势、安全区和样式入口后，用 `NativeThemeProvider` 传入 `@lego/core/theme` 的 Theme。主题偏好由宿主保存。[宿主配置与示例](../../docs/mobile.md#ios-与-android)

## 组件来源

| 类别                   | 实现与入口                                                                                                                                                                                         |
| ---------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| HeroUI Native 基础组件 | 锁定 `heroui-native@1.0.11`。从官方组件的公开子路径导入，并组合其 slots。例如 Lego 的 InputGroup 使用 `heroui-native/input-group` 的 Prefix、Input 和 Suffix，由官方测量两侧内容并为输入预留空间。 |
| 精选 Pro               | Badge、ProgressBar 和 NumberStepper 按固定镜像中的示例、状态和交互，自行组合官方基础组件、Lego 组件与原生控件。                                                                                    |
| 移动端共用契约         | MobileChoice 与 MobilePanel 使用 `@lego/shared/mobile-controls`。父组件通过 `selected` 和 `onChoose` 控制选择，通过 `title`、`label` 和子内容组合面板。                                            |

新增组件先查已锁版本的公开出口，再确定归类。官方基础组件及共享 Lego 包装均可作为组合入口。Pro 镜像用于核对设计与行为。运行时依赖与发布内容中不包含 Pro 包。新增公开组件和类型需登记到包入口、组件目录及对应示例。[Pro 参考镜像](https://github.com/nelk98/hero-ui-native/tree/a330c321e59c6caba7238f5277afc0e31948cc92/packages/ui-native-pro/src/components) · [原生组件目录](../../docs/native/index.md)

## 样式与验证

`@lego/ui-native/styles.css` 是 Metro 宿主唯一需要导入的 Lego 样式入口，已包含 Tailwind、Uniwind 和 `heroui-native/styles`。原生库从源码参与仓内编译。发布包通过相同的包名、样式子路径提供 JS、声明和 CSS。

在仓库根目录运行 `pnpm test` 验证组件契约和来源，运行 `pnpm -C docs/native typecheck` 验证示例。通过 `pnpm build:native` 检查 iOS 与 Android bundle，使用 `pnpm dev:native` 在设备上操作。文档示例通过 `pnpm dev:docs` 预览。运行 `pnpm build:docs` 后用 `pnpm test:docs` 验收。发布前先运行 `pnpm build`，再运行 `pnpm check:pack` 与 `pnpm test:consumers` 检查打包文件和独立消费。
