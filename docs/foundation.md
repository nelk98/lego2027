# 共享逻辑与存储

这些工具不依赖 React。按公开子路径导入所需能力。

```ts
import { isRecord } from '@lego/shared'
import { paginate } from '@lego/core/pagination'
import { validateFields } from '@lego/schema-form'

isRecord([]) // false
paginate(42, 10, 9) // { page: 5, pages: 5, offset: 40 }
validateFields([{ key: 'name', required: true }], {}) // { name: 'required' }
```

页码从 1 开始，空列表的页数为 0。必填校验接受数字 0 和布尔值 false，错误文案由宿主翻译。

## 主题偏好

```ts
import { createThemePreferences } from '@lego/core/theme'
import { createWebStorage } from '@lego/platform/web'

const preferences = createThemePreferences(createWebStorage, 'app.theme')
const current = preferences.read()
const saved = preferences.write({ ...current, mode: 'dark' })
```

Taro 使用 `@lego/platform/taro` 的 `createTaroStorage`。原生端使用 `createAsyncThemePreferences(AsyncStorage, key)` 并等待异步结果。原生读取失败时需要捕获异常，写入失败返回 false。
