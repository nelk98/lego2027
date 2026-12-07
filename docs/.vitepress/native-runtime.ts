import { spawn, execFileSync } from 'node:child_process'
import { copyFileSync } from 'node:fs'
import { createRequire } from 'node:module'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'
import type { Plugin } from 'vite'

const root = fileURLToPath(new URL('../native/', import.meta.url))
const require = createRequire(join(root, 'package.json'))
const cli = join(dirname(require.resolve('expo/package.json')), 'bin/cli')
const port = Number(process.env.LEGO_NATIVE_PREVIEW_PORT || 4322)
const target = 'http://127.0.0.1:' + port

// Native 示例单独使用 Expo 的编译器和 React 渲染器，让样式、手势和动效与 App 共用宿主配置。
export function nativeRuntime(): Plugin {
  return {
    name: 'lego-native-examples',
    config() {
      return {
        server: {
          proxy: {
            '^(?:/[^?]*)?/native-preview\\.html(?:\\?|$)': {
              target,
              rewrite: path => '/' + (path.split('?')[1] ? '?' + path.split('?')[1] : '')
            },
            '^/.*\\.(bundle|map)(?:\\?|$)': target,
            '^/assets/.*[?].*platform=web': target,
            '/hot': { target, ws: true },
            '/symbolicate': target
          }
        }
      }
    },
    configureServer(server) {
      const child = spawn(
        process.execPath,
        [cli, 'start', '--localhost', '--port', String(port), '--max-workers', '2'],
        {
          cwd: root,
          stdio: 'inherit',
          env: { ...process.env, EXPO_OFFLINE: '1' }
        }
      )
      const stop = () => child.kill()
      process.once('exit', stop)
      server.httpServer?.once('close', () => {
        process.off('exit', stop)
        stop()
      })
    }
  }
}

export function exportNativeRuntime(outDir: string) {
  const dest = join(outDir, 'native-runtime')
  execFileSync(process.execPath, [cli, 'export', '--platform', 'web', '--output-dir', dest, '--max-workers', '2'], {
    cwd: root,
    stdio: 'inherit',
    env: { ...process.env, EXPO_OFFLINE: '1' }
  })
  copyFileSync(join(dest, 'index.html'), join(outDir, 'native-preview.html'))
}
