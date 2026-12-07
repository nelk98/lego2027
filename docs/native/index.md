# React Native 组件

业务代码从 `@lego/ui-native` 导入组件与对应的 Props 类型。下列基础组件直接组合 `heroui-native@1.0.11` 的公开组件及其子组件，Lego 将常用布局、受控状态和事件封装为 props。精选 Pro 中的 Badge、ProgressBar 和 NumberStepper 由 Lego 根据固定镜像中的设计与交互自行实现。[Pro 参考源码](https://github.com/nelk98/hero-ui-native/tree/a330c321e59c6caba7238f5277afc0e31948cc92/packages/ui-native-pro/src/components)

在仓库根目录运行 `pnpm dev:docs`，打开「原生组件」。每页的手机预览通过 Expo、React Native Web 和 Uniwind 运行同一份 TSX 示例，点击「代码」可查看源码。运行 `pnpm -C apps/native ios` 或 `pnpm -C apps/native android`，进入调试应用的「原生组件目录」，可在设备上核对系统键盘、读屏、手势与模糊效果。宿主的 Metro、样式和 Provider 配置见[移动端接入](../mobile#ios-与-android)。

## 内容与布局

- [Text 文本](./text/)
- [Surface 表面层](./surface/)
- [ThemeBackground 主题背景](./theme-background/)
- [GlassView 玻璃背景](./glass-view/)
- [Card 卡片](./card/)
- [Avatar 头像](./avatar/)
- [Chip 标签](./chip/)
- [Separator 分隔线](./separator/)
- [ScrollShadow 滚动阴影](./scroll-shadow/)

## 操作与反馈

- [Button 按钮](./button/)
- [LinkButton 链接按钮](./link-button/)
- [CloseButton 关闭按钮](./close-button/)
- [PressableFeedback 按压反馈](./pressable-feedback/)
- [Alert 提示](./alert/)
- [Skeleton 骨架屏](./skeleton/)
- [SkeletonGroup 骨架屏组](./skeleton-group/)
- [Spinner 加载指示](./spinner/)

## 表单与输入

- [Input 单行输入](./input/)
- [InputGroup 带前后缀的输入框](./input-group/)
- [InputOTP 分格验证码](./input-otp/)
- [SearchField 搜索框](./search-field/)
- [TextArea 多行文本](./text-area/)
- [TextField 文本字段](./text-field/)
- [ControlField 选择字段](./control-field/)
- [Label 字段标签](./label/)
- [Description 填写说明](./description/)
- [FieldError 字段错误信息](./field-error/)
- [Checkbox 复选框](./checkbox/)
- [Radio 单选按钮](./radio/)
- [RadioGroup 单选组](./radio-group/)
- [Slider 滑块](./slider/)
- [Switch 开关](./switch/)

## 导航与弹层

- [Accordion 手风琴](./accordion/)
- [ListGroup 分组列表](./list-group/)
- [Tabs 标签页](./tabs/)
- [TagGroup 标签组](./tag-group/)
- [BottomSheet 底部面板](./bottom-sheet/)
- [Dialog 对话框](./dialog/)
- [Menu 菜单](./menu/)
- [Popover 气泡弹层](./popover/)
- [Select 选择器](./select/)
- [SubMenu 子菜单](./sub-menu/)
- [Toast 轻提示](./toast/)

## 精选 Pro

- [Badge 徽标](./badge/)
- [ProgressBar 进度条](./progress-bar/)
- [NumberStepper 数字步进器](./number-stepper/)
