import type { TextStorage } from './index.ts'

/** 默认使用当前窗口的 localStorage。可传入兼容的后端，用于测试或隔离不同宿主的数据。 */
export function createWebStorage(
  storage: Pick<Storage, 'getItem' | 'setItem' | 'removeItem'> = window.localStorage
): TextStorage {
  return {
    get: key => storage.getItem(key),
    set: (key, value) => storage.setItem(key, value),
    remove: key => storage.removeItem(key)
  }
}
