const path = require('node:path')
const { outputBase } = require('./output.cjs')

module.exports = async function () {
  const { default: UnoCSS } = await import('@unocss/webpack')
  const { presetLegoMobile } = await import('@lego/styles/uno')
  const webpackChain = chain => {
    chain.plugin('lego-unocss').use(UnoCSS, [{ presets: [presetLegoMobile()] }])
    chain.optimization.set('realContentHash', true)
    chain.resolve.modules.add('node_modules').add(path.resolve(__dirname, '../node_modules'))
  }
  const compile = { include: [path.resolve(__dirname, '../../../packages')] }
  return {
    projectName: 'lego-mobile',
    framework: 'react',
    compiler: { type: 'webpack5', prebundle: { enable: false } },
    designWidth: 750,
    deviceRatio: { 750: 1 },
    sourceRoot: 'src',
    outputRoot: outputBase({ watch: process.argv.includes('--watch') }) + '/' + process.env.TARO_ENV,
    mini: { webpackChain, compile },
    h5: {
      webpackChain,
      compile,
      publicPath: '/',
      staticDirectory: 'static',
      devServer: {
        host: '127.0.0.1',
        port: 4319,
        open: false,
        // 与 Taro React 的 Babel 预设同步开启 Fast Refresh，支持 TSX 源码调试。
        hot: true,
        liveReload: true,
        static: false,
        devMiddleware: { writeToDisk: true }
      }
    }
  }
}
