# AppLayout 工作区布局

适用于 Web 和 Electron 的满高工作区。侧栏宽 224px，标题栏高 44px。父容器需提供高度；导航和正文各自使用 ScrollView。组件根据容器宽度响应，在小于 720px 时将导航放入抽屉。

## 路由布局与窄屏导航

示例使用 React Router 7 的布局路由，父页面通过 `Outlet` 呈现子页面。打开导航、选择「归档」后，标题和正文一起更新。窄屏抽屉组合 HeroUI 3.2.8 的 Drawer 触发器、遮罩、左侧面板与关闭按钮，支持 Escape 和焦点返回。

<ReactDemo name="app-layout" example="demo" key="app-layout-demo">

<<< ./demo.tsx

</ReactDemo>

文档使用 MemoryRouter 让示例拥有独立历史。Web 和 Electron 调试宿主使用 HashRouter，形如 `#/items/UI-148` 的地址支持刷新、前进和后退。使用 BrowserRouter 的宿主可沿用相同的 Link 和 Outlet，由服务器将页面请求回退至应用入口。

## API

| 属性          | 类型                                                          | 默认值       | 说明                                                            |
| ------------- | ------------------------------------------------------------- | ------------ | --------------------------------------------------------------- |
| brand         | ReactNode                                                     | 必填         | 侧栏顶端和抽屉标题                                              |
| items         | readonly AppLayoutItem[]                                      | 必填         | 按传入顺序展示导航                                              |
| children      | ReactNode                                                     | 必填         | 正文，支持布局路由的 Outlet                                     |
| activeKey     | string                                                        | —            | 受控菜单键；未知或缺省时无选中项                                |
| contentKey    | string                                                        | —            | 同一菜单内切换子页时传 pathname；变化时关闭抽屉并将正文回到顶部 |
| header        | ReactNode                                                     | 当前菜单名称 | 固定标题栏中的位置或面包屑                                      |
| actions       | ReactNode                                                     | —            | 标题栏右侧操作                                                  |
| toolbar       | ReactNode                                                     | —            | 正文上方固定的页面标题或工具栏                                  |
| sidebarFooter | ReactNode                                                     | —            | 侧栏底部固定内容                                                |
| renderLink    | (item: AppLayoutItem, props: AppLayoutLinkProps) => ReactNode | 原生链接     | 将 props 透传给路由 Link，保留名称、样式、当前页和点击行为      |

### AppLayoutItem

| 属性  | 类型      | 默认值 | 说明               |
| ----- | --------- | ------ | ------------------ |
| key   | string    | 必填   | 稳定且唯一的菜单键 |
| href  | string    | 必填   | 链接目的地         |
| label | string    | 必填   | 导航文字与默认标题 |
| icon  | ReactNode | —      | 装饰图标           |
| group | string    | —      | 相邻同名项共用标题 |
