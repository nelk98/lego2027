import type { TextStorage } from './index.ts'

interface StorageAPI {
  getStorageSync(key: string): unknown
  getStorageInfoSync(): { keys: string[] }
  setStorageSync(key: string, value: string): void
  removeStorageSync(key: string): void
}

export function wrapTaroStorage(api: StorageAPI): TextStorage {
  return {
    get(key) {
      const value: unknown = api.getStorageSync(key)
      // Taro 用空字符串表示键不存在。仅遇到空值时再查键名，以保留显式写入的空字符串。
      if (value === '' && !api.getStorageInfoSync().keys.includes(key)) return null
      return typeof value === 'string' ? value : null
    },
    set(key, value) {
      api.setStorageSync(key, value)
    },
    remove(key) {
      api.removeStorageSync(key)
    }
  }
}
