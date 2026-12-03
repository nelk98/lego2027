import { test } from 'vitest'
import assert from 'node:assert/strict'
import { defaultTheme, parseTheme } from '@lego/core/theme'
import { paginate } from '@lego/core/pagination'
import { createWebStorage } from '@lego/platform/web'
import { validateFields } from '@lego/schema-form'
import { isRecord } from '@lego/shared'

test('theme preferences round trip, reject malformed, unknown or inherited keys', () => {
  for (const mode of ['light', 'dark'])
    for (const accent of [
      'amber',
      'blue',
      'cyan',
      'green',
      'grey',
      'indigo',
      'light-blue',
      'light-green',
      'lime',
      'orange',
      'pink',
      'purple',
      'red',
      'teal',
      'violet',
      'yellow'
    ])
      assert.deepEqual(parseTheme(JSON.stringify({ mode, accent })), { mode, accent })
  for (const raw of [null, '{', 'null', '[]', '{}', '{"accent":"constructor","mode":"dark"}'])
    assert.deepEqual(parseTheme(raw), defaultTheme)
})
test('record guard rejects arrays and null', () => {
  assert.equal(isRecord({}), true)
  for (const v of [null, [], 'text']) assert.equal(isRecord(v), false)
})
test('pagination handles empty lists and clamps pages', () => {
  assert.deepEqual(paginate(0, 5, 2), { page: 1, pages: 0, offset: 0 })
  assert.deepEqual(paginate(11, 5, 6), { page: 3, pages: 3, offset: 10 })
  assert.throws(() => paginate(10, 0, 1), RangeError)
})
test('text storage preserves empty string and propagates provider errors', () => {
  const map = new Map<string, string>()
  const storage = createWebStorage({
    getItem: key => map.get(key) ?? null,
    setItem: (key, value) => {
      map.set(key, value)
    },
    removeItem: key => {
      map.delete(key)
    }
  })
  assert.equal(storage.get('a'), null)
  storage.set('a', '')
  assert.equal(storage.get('a'), '')
  storage.remove('a')
  assert.equal(storage.get('a'), null)
  const denied = createWebStorage({
    getItem() {
      throw Error('denied')
    },
    setItem() {},
    removeItem() {}
  })
  assert.throws(() => denied.get('a'), /denied/)
})
test('schema uses field-supplied validators, retains false and zero', () => {
  const fields = [
    { key: 'qty', required: true },
    { key: 'ok', required: true },
    { key: 'name', validate: (v: unknown) => (v === 'x' ? 'short' : undefined) }
  ]
  assert.deepEqual({ ...validateFields(fields, { qty: 0, ok: false, name: 'x' }) }, { name: 'short' })
  assert.deepEqual({ ...validateFields(fields, { qty: '', ok: true }) }, { qty: 'required' })
})

test('shared theme preferences hydrate without writing and tolerate blocked storage', async () => {
  const { createThemePreferences } = await import('@lego/core/theme')
  const saved = new Map<string, string>()
  const prefs = createThemePreferences(
    () => ({
      get: (key: string) => saved.get(key) ?? null,
      set: (key: string, value: string) => {
        saved.set(key, value)
      }
    }),
    'theme'
  )
  assert.deepEqual(prefs.read(), defaultTheme)
  assert.equal(saved.size, 0)
  assert.equal(prefs.write({ accent: 'green', mode: 'dark' }), true)
  assert.deepEqual(prefs.read(), { accent: 'green', mode: 'dark' })
  const denied = createThemePreferences(() => {
    throw new Error('unavailable')
  }, 'theme')
  assert.deepEqual(denied.read(), defaultTheme)
  assert.equal(denied.write(defaultTheme), false)
})

test('async theme storage serializes writes, keeps the latest selection and recovers after failure', async () => {
  const { createAsyncThemePreferences } = await import('@lego/core/theme')
  let stored: string | null = null
  let unblock!: () => void
  const wait = new Promise<void>(done => {
    unblock = done
  })
  const seen: string[] = []
  const preferences = createAsyncThemePreferences(
    {
      async getItem() {
        return stored
      },
      async setItem(_key, value) {
        seen.push(parseTheme(value).accent)
        if (seen.length === 1) {
          await wait
          throw Error('write denied')
        }
        stored = value
      }
    },
    'theme'
  )
  assert.deepEqual(await preferences.read(), defaultTheme)
  const first = preferences.write({ mode: 'dark', accent: 'green' })
  const second = preferences.write({ mode: 'light', accent: 'orange' })
  const latest = preferences.read()
  await Promise.resolve()
  assert.deepEqual(seen, ['green'])
  unblock()
  assert.deepEqual(await Promise.all([first, second, latest]), [false, true, { mode: 'light', accent: 'orange' }])
  assert.deepEqual(seen, ['green', 'orange'])
})
