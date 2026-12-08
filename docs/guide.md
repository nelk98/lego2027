# 安装与接入

仓内使用 Node 22.18 和 pnpm 10.15。在根目录执行 `pnpm install --frozen-lockfile` 后可以直接启动调试，无需先构建公共包。

| 目标          | 命令                               | 组件包            |
| ------------- | ---------------------------------- | ----------------- |
| Web、Electron | `pnpm dev:web`、`pnpm dev:desktop` | `@lego/ui-web`    |
| H5、微信      | `pnpm dev:h5`、`pnpm dev:weapp`    | `@lego/ui-mobile` |
| iOS、Android  | `pnpm dev:native`                  | `@lego/ui-native` |

## Web 应用

菜单中的 Pro 标记表示组件参考 HeroUI Pro 的设计，由 Lego 实现。示例中的 `@gravity-ui/icons` 可替换为项目自己的图标。

外部 React 19 项目应从公司配置的包源安装已发布版本。在应用入口加载样式一次。Electron 渲染进程采用相同接法。

```sh
pnpm add @lego/ui-web @lego/styles
```

```tsx
import '@lego/styles/web.css'
import '@lego/ui-web/components.css'
import { Button } from '@lego/ui-web'

export function Example() {
  return <Button onPress={() => console.log('pressed')}>试用</Button>
}
```

继续[设置主题](./theme)或[试用按钮](./web/button/)。仓内依赖使用 workspace 协议和包名，由宿主编译 TSX 和 SCSS。只有根目录 `pnpm build` 整体构建才生成 dist。

### LaunchView 启动画面

仓内 Web 应用和 Electron 渲染进程共用同一个 HTML 入口。页面打开时，LaunchView 在视口中央显示「应用加载中」。React 首次渲染到挂载点时会自动替换这段内容。

在 `apps/web/index.html` 的 React 挂载点保留以下标记：

```html
<div id="app"><!-- LaunchView --></div>
```

`apps/web/vite.config.ts` 在开发和构建时将标记替换为原生 HTML、样式和主题初始化脚本。修改启动文案或布局时，编辑 `apps/web/src/components/launch-view/index.html` 即可同时更新两端。

首次打开默认跟随系统配色。在工作区选择浅色或深色后，应用将偏好保存在当前宿主的 `localStorage`（键为 `lego.theme`）。下次打开时，启动画面会先应用该偏好。选择「跟随系统」、没有保存偏好或存储不可用时，启动画面均使用系统配色。
