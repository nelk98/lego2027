// Named imports let the Taro H5 compiler include each storage implementation.
import { getStorageSync, setStorageSync, removeStorageSync, getStorageInfoSync } from '@tarojs/taro'
import { wrapTaroStorage } from './taro-storage.ts'
import type { TextStorage } from './index.ts'

export function createTaroStorage(): TextStorage {
  return wrapTaroStorage({ getStorageSync, setStorageSync, removeStorageSync, getStorageInfoSync })
}
