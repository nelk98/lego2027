import { test } from 'vitest'
import assert from 'node:assert/strict'
import { wrapTaroStorage } from '../src/taro-storage.ts'

test('Taro handles its empty-string missing-key sentinel without losing stored empty strings', () => {
  const data = new Map<string, string>()
  const store = wrapTaroStorage({
    getStorageSync: (key: string) => data.get(key) ?? '',
    getStorageInfoSync: () => ({ keys: [...data.keys()] }),
    setStorageSync: (key: string, value: string) => {
      data.set(key, value)
    },
    removeStorageSync: (key: string) => {
      data.delete(key)
    }
  })
  assert.equal(store.get('key'), null)
  store.set('key', '')
  assert.equal(store.get('key'), '')
  store.set('key', 'theme')
  assert.equal(store.get('key'), 'theme')
  store.remove('key')
  assert.equal(store.get('key'), null)
})
