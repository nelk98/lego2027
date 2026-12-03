import assert from 'node:assert/strict'
import { realpathSync } from 'node:fs'
import { createRequire } from 'node:module'
import { join } from 'node:path'

/** 三个宿主可使用不同的 React。每个宿主的渲染器、组件库必须解析到自己的同一份 React。 */
export function checkReactResolution(root) {
  for (const [app, ui, renderer] of [
    ['web', '@lego/ui-web', 'react-dom'],
    ['mobile', '@lego/ui-mobile', 'react-dom'],
    ['native', '@lego/ui-native', 'react-native']
  ]) {
    const host = createRequire(join(root, 'apps', app, 'package.json'))
    const expected = realpathSync(host.resolve('react'))
    const peers = [createRequire(host.resolve(renderer))]
    // UI 包发布入口为 ESM。从真实包目录解析对等依赖，不依赖 CommonJS 入口。
    const pkgRoot = realpathSync(join(root, 'apps', app, 'node_modules', ui))
    peers.push(createRequire(join(pkgRoot, 'package.json')))
    for (const peer of peers) assert.equal(realpathSync(peer.resolve('react')), expected, app + ' React resolved twice')
  }
}
