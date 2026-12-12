import { writeFileSync } from 'node:fs'
import { join } from 'node:path'
import { fileURLToPath } from 'node:url'
import { build, type Plugin } from 'vite'
import tailwind from '@tailwindcss/vite'

const root = fileURLToPath(new URL('../', import.meta.url))
const entry = join(root, '.vitepress/web-preview/main.tsx')

// opaque iframe 加载常规脚本即可工作，静态站点无需为 ES 模块配置跨域响应头。
async function renderPage() {
  const result = await build({
    configFile: false,
    root,
    publicDir: false,
    plugins: [tailwind()],
    resolve: { dedupe: ['react', 'react-dom'] },
    // VitePress 开发进程仍会生成这个独立的生产 bundle，JSX 必须选择同一套 React runtime。
    esbuild: { jsx: 'automatic', jsxDev: false },
    define: { 'process.env.NODE_ENV': '"production"' },
    build: {
      write: false,
      lib: { entry, name: 'LegoWebPreview', formats: ['iife'] },
      rollupOptions: {
        onwarn(warning, warn) {
          if (warning.code !== 'MODULE_LEVEL_DIRECTIVE') warn(warning)
        }
      }
    }
  })
  const bundle = Array.isArray(result) ? result[0] : result
  if (!('output' in bundle)) throw new Error('Web 预览打包失败')
  const code = bundle.output.find(item => item.type === 'chunk')
  const css = bundle.output.find(item => item.type === 'asset' && item.fileName.endsWith('.css'))
  if (!code || !css || css.type !== 'asset') throw new Error('Web 预览缺少脚本或样式')
  return `<!doctype html><html lang="zh-CN"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Lego Web 演练场</title><style>${String(css.source).replace(/<\/style/gi, '<\\/style')}</style></head><body><div id="root"></div><script>${code.code.replace(/<\/script/gi, '<\\/script')}</script></body></html>`
}

export function webRuntime(): Plugin {
  return {
    name: 'lego-web-live-preview',
    configureServer(server) {
      let page: Promise<string> | undefined
      server.watcher.on('all', (_event, file) => {
        if (
          file.includes('/packages/') ||
          file.includes('/.vitepress/web-preview/') ||
          file.endsWith('/LivePreview.tsx')
        )
          page = undefined
      })
      server.middlewares.use(async (req, res, next) => {
        if (!req.url?.split('?')[0].endsWith('/web-preview.html')) return next()
        try {
          page ??= renderPage()
          const html = await page
          res.setHeader('Content-Type', 'text/html; charset=utf-8')
          res.end(html)
        } catch (error) {
          page = undefined
          next(error)
        }
      })
    }
  }
}

export async function exportWebRuntime(outDir: string) {
  writeFileSync(join(outDir, 'web-preview.html'), await renderPage())
}
