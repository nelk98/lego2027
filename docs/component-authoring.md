# 组件文档编写

每个组件的说明、运行示例和 API 预览都放在同一目录。读者先运行示例，再在 API 表中展开感兴趣的属性，查看用法并操作各个变体。

## 建立组件页

Web 组件放在 `docs/web/<slug>/`，原生组件放在 `docs/native/<slug>/`。用 `index.md` 说明用途、场景与 API，首例写在 `demo.tsx`。Web 示例从 `@lego/ui-web` 导入，原生示例从 `@lego/ui-native` 导入。

新增组件页时，将目录名和标题登记到 `docs/.vitepress/catalog.ts` 或 `native-catalog.ts` 的对应分组。站点据此生成菜单、导入说明和官方参考链接。先核对锁定版本与官方示例，首例覆盖其主要操作，再补充其他场景。

## 放入运行示例

Web 页用 `ReactDemo` 挂载 React 组件。`name` 是目录名，`example` 是文件名去掉 `.tsx`，`key` 在示例间保持唯一。代码区直接引用同一个文件。下面是 Input 页的写法。

```md
## 基本用法

用 onValueChange 接收文本。

<ReactDemo name="input" example="demo" key="input-demo">

<<< ./demo.tsx

</ReactDemo>
```

原生页在场景说明后单独写一行 `<<< ./demo.tsx`，站点会添加 Expo 设备预览和代码视图。可以对照 [Web Input](./web/input/) 和 [原生 Chip](./native/chip/)。

## 编写 API 表

在 `## API` 下写 Markdown 表格。表头使用「属性」「说明」「类型」「默认值」，表格按这四列展示。字段名和类型使用行内代码，联合类型中的竖线写作 `\|`。必填项在默认值栏标注「必填」，无固定默认值使用「—」。

```md
| 属性   | 说明         | 类型     | 默认值 |
| ------ | ------------ | -------- | ------ |
| `type` | 原生输入类型 | `string` | text   |
```

## 为属性添加交互预览

在组件页顶部的 frontmatter 中，用 `apiPreviews` 把表内字段名映射到本页目录下的 TSX 示例。下面的配置使 Input 的 `type` 行可以展开。

```yaml
---
apiPreviews:
  type: api/type.tsx
---
```

Web 字段示例放在 `api/<文件名>.tsx`，默认导出 React 组件。站点按需加载文件并传入 `field`。多个字段可以指向同一个文件，例如 [Button](./web/button/#api) 的字段共用一个渲染入口。

### Web 变体卡片

从文档主题导入 `FieldExamples`。用 `usage` 提供固定的 TSX 用法，`examples` 列出各个变体，`renderControl` 接收当前变体并返回真实控件。每个变体的 `value` 应唯一，`note` 紧跟在取值下方。输入框和表单可以加 `wide` 获取较宽的预览区域。有状态的示例可在 React 组件里管理状态，并通过 `status` 展示操作结果。

下面是本站 Input 的字段示例源码。用法代码始终显示在卡片上方，用户可以直接聚焦输入框、输入文本或用 Tab 切换控件。

<<< ./web/input/api/type.tsx

### 原生字段预览

原生页用同样的 `apiPreviews` 映射。复用首例可填写 `demo.tsx`，独立示例写在 `api/<文件名>.tsx`，默认导出原生 React 组件。展开属性时，站点在上方展示该文件的源码，下方通过 Expo 运行同一文件。示例见 [Chip 的 size 属性](./native/chip/#api)。

## 自动生成演练场

每个已登记的 Web 和原生组件页都会在 API 小节之后生成「演练场」。桌面端左侧运行本页的 `demo.tsx`，右侧列出公开的组件属性；窄屏改为上下排列。新增组件时，按约定从包入口导出组件和同名的 `<组件名>Props`，首例从该入口导入组件，并在 JSX 中使用它，即可接入。

站点根据 TypeScript 类型推导枚举、开关选项、文本与数字输入。API 表中的说明和默认值会出现在对应字段旁。首例中设置的属性优先展示；可以搜索或展开「更多属性」查看继承的字段。函数、复杂对象和 JSX 沿用首例绑定。读者修改配置时，覆盖本例中第一处目标组件的对应属性，点击「重置配置」即可恢复示例绑定。字段预览的 `apiPreviews` 与演练场可以独立使用。

## 验收

运行 `pnpm dev:docs`，从左侧目录打开页面。检查首例、API 四列和展开内容，再用鼠标和键盘实际操作控件。输入框应能点击聚焦、连续输入并用 Tab 切换，弹窗关闭后焦点应回到触发按钮。用手机宽度复查长类型和预览卡片。

运行 `pnpm build:docs` 检查类型并生成站点，再运行 `pnpm test:docs` 验证浏览器交互。原生手势、系统键盘及读屏行为还需在对应模拟器或设备验收。
