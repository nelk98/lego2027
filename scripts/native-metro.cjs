const { mkdirSync } = require('node:fs')
const { createRequire } = require('node:module')
const { join } = require('node:path')

module.exports = function nativeMetro(projectRoot) {
  const host = createRequire(join(projectRoot, 'package.json'))
  const { getDefaultConfig } = host('expo/metro-config')
  const { withUniwindConfig } = host('uniwind/metro')
  mkdirSync(join(projectRoot, '.cache'), { recursive: true })
  const config = withUniwindConfig(getDefaultConfig(projectRoot), {
    cssEntryFile: './global.css',
    dtsFile: './.cache/uniwind.d.ts'
  })
  const resolve = config.resolver.resolveRequest
  config.resolver.resolveRequest = (context, name, platform) => {
    // Expo 与文档站使用不同的 React 版本；所有组件和渲染器必须共用宿主实例。
    if (/^react(?:\/|$)/.test(name) || (platform === 'web' && /^react-dom(?:\/|$)/.test(name))) {
      return { type: 'sourceFile', filePath: host.resolve(name) }
    }
    return resolve(context, name, platform)
  }
  return config
}
