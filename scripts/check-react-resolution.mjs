import assert from 'node:assert/strict'
import { realpathSync } from 'node:fs'
import { createRequire } from 'node:module'
import { join } from 'node:path'

function assertSameModule(host, consumer, name, label) {
  assert.equal(
    realpathSync(consumer.resolve(name)),
    realpathSync(host.resolve(name)),
    label + ' resolved a second ' + name
  )
}

/** 三个宿主可使用不同的 React。每个宿主的渲染器、组件库必须解析到自己的同一份 React。 */
export function checkReactResolution(root) {
  for (const [app, ui, renderer] of [
    ['web', '@lego/ui-web', 'react-dom'],
    ['mobile', '@lego/ui-mobile', 'react-dom'],
    ['native', '@lego/ui-native', 'react-native']
  ]) {
    const host = createRequire(join(root, 'apps', app, 'package.json'))
    // UI 包发布入口为 ESM。从真实包目录解析对等依赖，不依赖 CommonJS 入口。
    const pkgRoot = realpathSync(join(root, 'apps', app, 'node_modules', ui))
    const library = createRequire(join(pkgRoot, 'package.json'))
    assertSameModule(host, createRequire(host.resolve(renderer)), 'react', app + ' renderer')
    assertSameModule(host, library, 'react', ui)
    if (app === 'native') {
      const upstream = createRequire(library.resolve('heroui-native/package.json'))
      for (const name of [
        'react',
        'react-native',
        'uniwind',
        'react-native-gesture-handler',
        'react-native-reanimated',
        'react-native-worklets',
        'react-native-safe-area-context',
        'react-native-screens',
        'react-native-svg',
        '@gorhom/bottom-sheet',
        'expo-blur'
      ]) {
        assertSameModule(host, library, name, ui)
        assertSameModule(host, upstream, name, 'heroui-native')
      }
      assertSameModule(host, library, 'expo-linear-gradient', ui)
      // 底层组件使用自身安装位置解析 Hook 与手势上下文。
      for (const [consumer, dependencies] of [
        ['uniwind', ['react', 'react-native']],
        ['react-native-gesture-handler', ['react', 'react-native']],
        ['react-native-reanimated', ['react', 'react-native', 'react-native-worklets']],
        ['@gorhom/bottom-sheet', ['react', 'react-native', 'react-native-gesture-handler', 'react-native-reanimated']]
      ]) {
        const from = createRequire(host.resolve(consumer))
        for (const name of dependencies) assertSameModule(host, from, name, consumer)
      }
    }
  }
}
