// mobile.css 是跨端色板的源文件。生成可直接由 Metro 读取的静态值，原生运行时无需 CSS 解析器。
import { readFileSync, writeFileSync } from 'node:fs'
import { accents, modes } from '@lego/core/theme'

const css = readFileSync(new URL('../src/mobile.css', import.meta.url), 'utf8').replace(/\/\*[\s\S]*?\*\//g, '')
const rules = [...css.matchAll(/([^{}]+)\{([^{}]*)\}/g)].map(([, selector, body]) => ({
  selectors: selector
    .trim()
    .split(/,\s*/)
    .map(s => s.split('.').slice(1)),
  values: Object.fromEntries([...body.matchAll(/--lego-([\w-]+):\s*([^;]+);/g)].map(([, key, value]) => [key, value]))
}))
function readColors(mode, accent) {
  const classes = new Set(['lego-theme', 'lego-' + mode, 'lego-' + accent])
  const props = Object.assign(
    {},
    ...rules.filter(r => r.selectors.some(s => s.every(c => classes.has(c)))).map(r => r.values)
  )
  const hex = key => {
    const raw = props[key]
    const alias = /^var\(--lego-([\w-]+)\)$/.exec(raw)
    const value = alias ? props[alias[1]] : raw
    if (!/^#[\da-f]{6}$/i.test(value)) throw new Error('无法解析主题色 ' + [mode, accent, key].join('/'))
    return value
  }
  return {
    base: ['bg', 'surface', 'text', 'muted', 'border'].map(hex),
    highlight: ['accent', 'accent-ink', 'accent-hover', 'on-accent'].map(hex)
  }
}
const tuple = values => '[' + values.map(v => "'" + v + "'").join(', ') + ']'
let out = '// 此文件由 pnpm --filter @lego/styles tokens:native 从 mobile.css 生成。\n'
out +=
  'export const base = {\n' +
  modes.map(mode => '  ' + mode + ': ' + tuple(readColors(mode, 'blue').base)).join(',\n') +
  '\n} as const\n'
out +=
  'export const highlight = {\n' +
  modes
    .map(
      mode =>
        '  ' +
        mode +
        ': {\n' +
        accents
          .map(accent => {
            const key = accent.includes('-') ? "'" + accent + "'" : accent
            return '    ' + key + ': ' + tuple(readColors(mode, accent).highlight)
          })
          .join(',\n') +
        '\n  }'
    )
    .join(',\n') +
  '\n} as const\n'
writeFileSync(new URL('../src/native-tokens.ts', import.meta.url), out)
