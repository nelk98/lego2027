import { readFileSync } from 'node:fs'
import { expect, it } from 'vitest'
import catalog from '../docs/.vitepress/catalog.ts'
import { nativeCatalog } from '../docs/.vitepress/native-catalog.ts'
import { buildWorkbenchEnvironment } from '../docs/.vitepress/workbench-environment.ts'
import { createWorkbenchLanguage } from '../docs/.vitepress/theme/workbench-language.ts'

for (const platform of ['web', 'native'] as const) {
  it(
    platform + ' 发布声明仅包含沙箱依赖，所有首例可通过类型检查',
    () => {
      const environment = buildWorkbenchEnvironment(platform)
      expect(Object.keys(environment.files).every(file => /^\/types\/\d+\.d\.ts$/.test(file))).toBe(true)
      const bundle = JSON.stringify(environment)
      expect(bundle).not.toContain(process.cwd())
      expect(bundle).not.toContain('/.pnpm/')
      const service = createWorkbenchLanguage(environment)
      const groups = platform === 'web' ? catalog : nativeCatalog
      for (const group of Object.values(groups))
        for (const slug of Object.keys(group)) {
          const source = readFileSync(
            new URL('../docs/' + platform + '/' + slug + '/demo.tsx', import.meta.url),
            'utf8'
          )
          expect(service.diagnostics({ source }), slug).toEqual([])
        }
      const source = `import { Button } from '@lego/ui-${platform}'\nexport default () => <Button size="not-a-size">示例</Button>`
      expect(service.diagnostics({ source }).some(error => error.message.includes('TS2322'))).toBe(true)
      const props = source.slice(0, source.indexOf('size=')) + 'si />'
      expect(
        service.complete({ source: props, position: props.indexOf('si /') + 2 })?.options.map(item => item.label)
      ).toContain('size')
      if (platform === 'web') {
        const unsupported = "import { Check } from '@gravity-ui/icons'; export default () => <Check />"
        expect(service.diagnostics({ source: unsupported }).some(error => error.message.includes('TS2305'))).toBe(true)
      }
    },
    45000
  )
}
