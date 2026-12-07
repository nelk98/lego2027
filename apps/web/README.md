# Web 与 Electron 调试

在仓库根目录运行 `pnpm dev:web`，浏览器打开 [本地调试台](http://localhost:4318)。Vite 直接编译工作区源码，端口固定为 4318。若其他服务占用该端口，启动会报错。

运行 `pnpm -C apps/web electron` 打开 Electron 调试窗口。它会复用同一个源码服务。若服务尚未启动，命令会为当前窗口启动 Vite 并在退出时关闭它。开发不需要预构建。首次运行会通过 pnpm 下载固定版本的 Electron，也可以设置环境变量 `ELECTRON_EXECUTABLE` 指向已有的 Electron 可执行文件。

单独运行 `pnpm -C apps/web build` 做本地构建检查，输出在本应用的 `.cache/build/`。只有仓库整体发版构建会用 `LEGO_RELEASE=1` 输出本地资源到 `dist/`。整体构建完成后，可用 `pnpm -C apps/web electron:release` 检查 Electron 的离线加载。

工作区通过 `@lego/ui-web` 的 AppLayout 渲染导航和正文。宿主以 React Router 的 HashRouter 驱动菜单、嵌套详情和浏览记录，例如 `#/items/UI-148`。组件用法见[工作区布局](../../docs/web/app-layout/index.md)。
