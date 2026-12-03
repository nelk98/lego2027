export const fonts = {
  默认: '',
  系统: 'system-ui, sans-serif',
  衬线: 'Georgia, "Songti SC", serif',
  等宽: 'ui-monospace, "SFMono-Regular", monospace'
}
export const bases = { 默认: 0, 冷灰: 255, 暖灰: 65, 紫灰: 305 }
export const accents = {
  默认: '',
  紫罗兰: '#7c3aed',
  玫红: '#db2777',
  橙色: '#ea580c',
  琥珀: '#fbbf24',
  翠绿: '#059669',
  青色: '#0891b2'
}
export interface ThemeOptions {
  accent: string
  base: keyof typeof bases
  font: keyof typeof fonts
  radius: number
  field: number
}
export const defaults: ThemeOptions = { accent: '', base: '默认', font: '默认', radius: 8, field: 12 }
type Tokens = Record<string, string>

/** 使用 sRGB 相对亮度选择对比度较高的黑色或白色文字。 */
function foreground(hex: string) {
  const [r, g, b] = [1, 3, 5].map(i => {
    const v = parseInt(hex.slice(i, i + 2), 16) / 255
    return v <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4
  })
  const l = r * 0.2126 + g * 0.7152 + b * 0.0722
  return (l + 0.05) / 0.05 >= 1.05 / (l + 0.05) ? '#000000' : '#ffffff'
}
function neutral(hue: number, dark: boolean): Tokens {
  if (!hue) return {}
  const shade = (l: number, c = 0.012) => 'oklch(' + l + '% ' + c + ' ' + hue + ')'
  return {
    '--background': shade(dark ? 13 : 97, 0.008),
    '--surface': shade(dark ? 21 : 99, 0.005),
    '--surface-secondary': shade(dark ? 25 : 95),
    '--surface-tertiary': shade(dark ? 29 : 93),
    '--field-background': 'var(--surface)',
    '--overlay': 'var(--surface)',
    '--default': shade(dark ? 28 : 93),
    '--separator': shade(dark ? 26 : 92),
    '--border': shade(dark ? 32 : 88),
    '--muted': shade(dark ? 71 : 49, 0.02)
  }
}
export function buildTheme(options: ThemeOptions) {
  const common: Tokens = {}
  if (/^#[0-9a-f]{6}$/i.test(options.accent)) {
    common['--accent'] = options.accent
    common['--accent-foreground'] = foreground(options.accent)
  }
  if (options.radius !== 8) common['--radius'] = options.radius / 16 + 'rem'
  if (options.field !== 12 || options.radius !== 8) common['--field-radius'] = options.field / 16 + 'rem'
  const font = fonts[options.font]
  if (font) common['--font-sans'] = font
  const light = neutral(bases[options.base], false)
  const dark = neutral(bases[options.base], true)
  function block(selector: string, tokens: Tokens) {
    const entries = Object.entries(tokens)
    return entries.length
      ? selector + ' {\n' + entries.map(([name, value]) => '  ' + name + ': ' + value + ';').join('\n') + '\n}'
      : ''
  }
  const css = [
    block(':root', common),
    block(':root, .light, [data-theme="light"]', light),
    block('.dark, [data-theme="dark"]', dark),
    font ? 'body {\n  font-family: var(--font-sans);\n}' : ''
  ]
    .filter(Boolean)
    .join('\n\n')
  return { common, light, dark, font, css }
}
