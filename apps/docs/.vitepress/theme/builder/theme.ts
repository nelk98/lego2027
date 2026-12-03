import { sRGB_to_XYZ_D50, XYZ_D50_to_OKLCH, OKLCH_to_XYZ_D50, XYZ_D50_to_sRGB } from '@csstools/color-helpers'
import {
  DEFAULT_ACCENT,
  generateThemeColors,
  getColorVariablesForElement,
  getDerivedColorFormulas,
  radiusDerivedVariables
} from './hero-colors.ts'

export const fonts = {
  默认: '',
  系统: 'system-ui, sans-serif',
  衬线: 'Georgia, "Songti SC", serif',
  等宽: 'ui-monospace, "SFMono-Regular", monospace'
}
type Accent = typeof DEFAULT_ACCENT
export interface ThemeOptions {
  accent: Accent
  base: number
  font: keyof typeof fonts
  radius: number
  field: number
  vibrant: boolean
}
export const defaults: ThemeOptions = {
  accent: DEFAULT_ACCENT,
  base: 0.0015,
  font: '默认',
  radius: 8,
  field: 12,
  vibrant: false
}
export const presets: Record<string, ThemeOptions> = {
  默认: defaults,
  天空: { ...defaults, accent: { hue: 225, lightness: 0.78, chroma: 0.16 } },
  薰衣草: { ...defaults, accent: { hue: 305, lightness: 0.77, chroma: 0.13 } },
  薄荷: { ...defaults, accent: { hue: 155, lightness: 0.82, chroma: 0.12 } }
}
export const optionKeys = ['accent', 'base', 'font', 'radius', 'field', 'vibrant'] as const
export function sameTheme(a: ThemeOptions, b: ThemeOptions) {
  return optionKeys.every(key =>
    key === 'accent'
      ? a.accent.hue === b.accent.hue &&
        a.accent.lightness === b.accent.lightness &&
        a.accent.chroma === b.accent.chroma
      : a[key] === b[key]
  )
}
export function fromHex(hex: string): Accent | undefined {
  if (!/^#[0-9a-f]{6}$/i.test(hex)) return
  const channel = (i: number) => parseInt(hex.slice(i, i + 2), 16) / 255
  const [lightness, chroma, hue] = XYZ_D50_to_OKLCH(sRGB_to_XYZ_D50([channel(1), channel(3), channel(5)]))
  return { lightness, chroma, hue: Number.isFinite(hue) ? hue : 0 }
}
export function toHex({ lightness, chroma, hue }: Accent) {
  return (
    '#' +
    XYZ_D50_to_sRGB(OKLCH_to_XYZ_D50([lightness, chroma, hue]))
      .map(channel =>
        Math.round(Math.min(1, Math.max(0, channel)) * 255)
          .toString(16)
          .padStart(2, '0')
      )
      .join('')
  )
}
export function buildTheme(options: ThemeOptions) {
  const common: Record<string, string> = {}
  if (options.radius !== defaults.radius) common['--radius'] = options.radius / 16 + 'rem'
  if (options.field !== defaults.field || options.radius !== defaults.radius)
    common['--field-radius'] = options.field / 16 + 'rem'
  const font = fonts[options.font]
  if (font) common['--font-sans'] = font
  const colors = generateThemeColors({ ...options.accent, grayChroma: options.base })
  const changed = !sameTheme(
    { ...defaults, accent: options.accent, base: options.base, vibrant: options.vibrant },
    defaults
  )
  function tokens(mode: 'light' | 'dark') {
    return changed
      ? { ...getColorVariablesForElement(colors, mode), ...getDerivedColorFormulas(mode, { vibrant: options.vibrant }) }
      : {}
  }
  const light = tokens('light'),
    dark = tokens('dark')
  function block(selector: string, values: Record<string, string>) {
    const entries = Object.entries(values)
    return entries.length
      ? selector + ' {\n' + entries.map(([name, value]) => '  ' + name + ': ' + value + ';').join('\n') + '\n}'
      : ''
  }
  const css = [
    block(':root', common),
    block(':root, .light, [data-theme="light"]', light),
    block('.dark, [data-theme="dark"]', dark),
    font && 'body {\n  font-family: var(--font-sans);\n}'
  ]
    .filter(Boolean)
    .join('\n\n')
  return { common, light, dark, css, font, radiusDerivedVariables }
}
export function shareUrl(options: ThemeOptions, href: string) {
  const url = new URL(href)
  url.searchParams.set('theme', JSON.stringify(options))
  return url.href
}
export function readTheme(href: string): ThemeOptions {
  try {
    const t = JSON.parse(new URL(href).searchParams.get('theme') || 'null')
    const range = (v: unknown, min: number, max: number) =>
      typeof v === 'number' && Number.isFinite(v) && v >= min && v <= max
    if (
      t &&
      range(t.accent?.lightness, 0, 1) &&
      range(t.accent.chroma, 0, 0.4) &&
      range(t.accent.hue, 0, 360) &&
      range(t.base, 0, 0.02) &&
      range(t.radius, 0, 16) &&
      range(t.field, 0, 32) &&
      typeof t.font === 'string' &&
      Object.hasOwn(fonts, t.font) &&
      typeof t.vibrant === 'boolean'
    ) {
      return {
        accent: { lightness: t.accent.lightness, hue: t.accent.hue, chroma: t.accent.chroma },
        base: t.base,
        radius: t.radius,
        field: t.field,
        font: t.font,
        vibrant: t.vibrant
      }
    }
  } catch {
    /* 无效分享链接使用默认主题。 */
  }
  return defaults
}
