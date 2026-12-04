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
