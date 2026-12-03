import { isRecord } from '@lego/shared'

// Identifiers match the legacy data-primary values, including grey and light-blue.
export const accentLabels = {
  amber: '琥珀',
  blue: '蓝色',
  cyan: '青色',
  green: '绿色',
  grey: '灰色',
  indigo: '靛蓝',
  'light-blue': '浅蓝',
  'light-green': '浅绿',
  lime: '青柠',
  orange: '橙色',
  pink: '粉色',
  purple: '紫色',
  red: '红色',
  teal: '青绿',
  violet: '紫罗兰',
  yellow: '黄色'
} as const
export const accents = Object.freeze(Object.keys(accentLabels) as (keyof typeof accentLabels)[])
export const modes = ['light', 'dark'] as const
export interface Theme {
  accent: (typeof accents)[number]
  mode: (typeof modes)[number]
}
export const defaultTheme: Readonly<Theme> = Object.freeze({ accent: 'blue', mode: 'light' })

/** 旧缓存可能含有已移除的主题。只有色名和模式都有效才恢复，否则返回新的默认值副本。 */
export function parseTheme(raw: string | null): Theme {
  if (raw !== null) {
    try {
      const value: unknown = JSON.parse(raw)
      if (isRecord(value)) {
        const accent = accents.find(a => a === value.accent)
        const mode = modes.find(m => m === value.mode)
        if (accent && mode) return { accent, mode }
      }
    } catch {
      /* Corrupt preferences fall back to the shipped theme. */
    }
  }
  return { ...defaultTheme }
}

interface PreferenceStorage {
  get(key: string): string | null
  set(key: string, value: string): void
}

/** 由宿主决定存储位置和键名。初始化只读取偏好，不用默认值覆盖已有数据。写入失败时返回 false。 */
export function createThemePreferences(getStorage: () => PreferenceStorage, key: string) {
  return {
    read(): Theme {
      try {
        return parseTheme(getStorage().get(key))
      } catch {
        return { ...defaultTheme }
      }
    },
    write(theme: Theme): boolean {
      try {
        getStorage().set(key, JSON.stringify(theme))
        return true
      } catch {
        return false
      }
    }
  }
}

interface AsyncPreferenceStorage {
  getItem(key: string): Promise<string | null>
  setItem(key: string, value: string): Promise<void>
}

/**
 * 供 AsyncStorage 等异步宿主复用。写入按调用顺序执行，失败返回 false，
 * 不会阻止后续写入。读取等待本实例之前安排的写入，读取失败由宿主决定提示或降级。
 */
export function createAsyncThemePreferences(storage: AsyncPreferenceStorage, key: string) {
  let pending: Promise<void> = Promise.resolve()
  return {
    async read(): Promise<Theme> {
      await pending
      return parseTheme(await storage.getItem(key))
    },
    write(theme: Theme): Promise<boolean> {
      const snapshot = JSON.stringify(theme)
      const write = pending.then(() => storage.setItem(key, snapshot))
      pending = write.catch(() => {})
      return write.then(
        () => true,
        () => false
      )
    }
  }
}
