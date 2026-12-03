# @lego/ui-web

[分类目录与可运行示例](../../apps/docs/web/index.md)覆盖表单、展示、导航和反馈。TextField、NumberField 和 SearchField 会继承禁用设置及默认 Surface 层级，显式属性优先。表格、分页和导航支持数据配置，卡片、提示和进度组件可直接传入内容。包根导出对应 Props 类型，并保留 HeroUI 子组件。

供 Web 和 Electron 渲染进程使用的 React 组件。Button、Checkbox、Switch、RadioGroup、Select 与 Dialog 使用 HeroUI React 3 的对应控件。Lego 的扩展包括加载状态、表单选项数组、带标题和操作区的受控弹窗，可直接使用的确认弹窗，以及 ConfigProvider 提供的禁用状态和按钮尺寸。

```tsx
import { useState } from 'react'
import { ConfigProvider, Select } from '@lego/ui-web'
import '@lego/styles/web.css'
import '@lego/ui-web/components.css'

const options = [
  { value: 'list', label: '列表' },
  { value: 'cards', label: '卡片' }
]

export function Preview() {
  const [view, setView] = useState('list')
  return (
    <ConfigProvider size="small">
      <Select label="显示方式" options={options} value={view} onChange={setView} />
    </ConfigProvider>
  )
}
```

- Button 的 `onPress` 同时支持键盘、触摸和鼠标。传入 `loading` 显示进度并屏蔽重复操作。
- Checkbox 和 Switch 使用 `checked / onChange` 或初始值 `defaultChecked`。Select 和 RadioGroup 使用 `value / onChange` 或 `defaultValue`。
- Dialog 接受 `title`、`description`、`children` 和触发按钮文字 `triggerLabel`。用 `open / onOpenChange` 管理外部状态，或用 `defaultOpen` 初始化内部状态。
- ConfirmDialog 组合 Dialog 与双按钮操作区，使用 `triggerLabel`、`title`、`description` 和 `onConfirm` 即可实现同步确认操作。
- ConfigProvider 的 `disabled` 可由控件显式覆盖。Button 和 Switch 支持通过 `size` 设置尺寸。

## 新增组件

实现放在 `src/components/<kebab-case>/<PascalCase>.tsx`。优先组合 `@heroui/react` 的公开子入口，在组件内组织无障碍标签、插槽和交互。扩展样式使用同目录的 SCSS 和 Lego 语义变量，由 `src/components.scss` 汇总。组件与公开类型集中从 `src/index.ts` 导出。用 Vitest 验证控件受控值和事件，用浏览器检查键盘、弹层、焦点及主题继承。

组件的 props 和选项类型与组件放在同一份 TSX 中。例如，`Select.tsx` 定义选项模型及 `SelectProps`，RadioGroup 通过类型导入复用同一套选项契约。Checkbox 和 Switch 同样共享勾选状态的契约。使用方可以直接从 `@lego/ui-web` 导入组件和对应的 props 类型。

仓内相对路径使用源文件自己的扩展名，如 `../config-provider/context.ts`。发布时构建工具生成 JavaScript 入口，外部项目仍通过包名访问。
