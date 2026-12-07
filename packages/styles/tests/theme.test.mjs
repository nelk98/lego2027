import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { test } from 'vitest'
import { getNativeTheme } from '@lego/styles/native'

const css = readFileSync(new URL('../src/mobile.css', import.meta.url), 'utf8').replace(/\/\*[\s\S]*?\*\//g, '')
const legacy = JSON.parse(readFileSync(new URL('./legacy-palettes.json', import.meta.url), 'utf8'))
function variables(classes) {
  const tokens = {}
  for (const [, selectors, body] of css.matchAll(/([^{}]+)\{([^{}]*)\}/g)) {
    if (
      !selectors.split(',').some(s =>
        s
          .trim()
          .split('.')
          .slice(1)
          .every(c => classes.includes(c))
      )
    )
      continue
    for (const [, key, value] of body.matchAll(/--lego-([\w-]+):\s*(#[a-f0-9]{6}|var\(--lego-[\w-]+\));/g))
      tokens[key] = value
  }
  return Object.fromEntries(
    Object.entries(tokens).map(([key, value]) => {
      const alias = /^var\(--lego-([\w-]+)\)$/.exec(value)
      return [key, alias ? tokens[alias[1]] : value]
    })
  )
}
function luminance(hex) {
  const rgb = hex
    .slice(1)
    .match(/../g)
    .map(v => parseInt(v, 16) / 255)
    .map(v => (v <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4))
  return rgb[0] * 0.2126 + rgb[1] * 0.7152 + rgb[2] * 0.0722
}
function contrast(a, b) {
  const [low, high] = [luminance(a), luminance(b)].sort((x, y) => x - y)
  return (high + 0.05) / (low + 0.05)
}
for (const mode of ['light', 'dark']) {
  for (const accent of Object.keys(legacy.palettes)) {
    test(mode + ' ' + accent + ' cross-platform colors and semantic contrast', () => {
      const tokens = variables(['lego-theme', 'lego-' + mode, 'lego-' + accent])
      assert.deepEqual(getNativeTheme({ mode, accent }), {
        success: variables(['lego-theme', 'lego-' + mode, 'lego-green'])['accent-ink'],
        warning: variables(['lego-theme', 'lego-' + mode, 'lego-amber'])['accent-ink'],
        danger: variables(['lego-theme', 'lego-' + mode, 'lego-red'])['accent-ink'],
        dangerFill: variables(['lego-theme', 'lego-' + mode, 'lego-red']).accent,
        onDanger: variables(['lego-theme', 'lego-' + mode, 'lego-red'])['on-accent'],
        background: tokens.bg,
        surface: tokens.surface,
        text: tokens.text,
        muted: tokens.muted,
        border: tokens.border,
        accent: tokens.accent,
        accentInk: tokens['accent-ink'],
        accentHover: tokens['accent-hover'],
        onAccent: tokens['on-accent']
      })
      const expected = legacy.palettes[accent][mode].split(' ')
      assert.deepEqual(
        legacy.shades.map(shade => tokens['accent-' + shade]),
        expected
      )
      assert.equal(tokens.accent, tokens['accent-500'])
      assert.ok(expected.includes(tokens['accent-ink']))
      assert.ok(expected.includes(tokens['accent-hover']))
      assert.notEqual(tokens.accent, tokens['accent-hover'])
      assert.ok(contrast(tokens['on-accent'], tokens['accent-hover']) >= 4.5, 'hovered button label')
      for (const bg of ['bg', 'surface']) {
        for (const fg of ['text', 'muted', 'accent-ink'])
          assert.ok(contrast(tokens[fg], tokens[bg]) >= 4.5, fg + ' on ' + bg)
        assert.ok(contrast(tokens.border, tokens[bg]) >= 3, 'border on ' + bg)
      }
      assert.ok(contrast(tokens['on-accent'], tokens.accent) >= 4.5, 'accent button label')
    })
  }
}
test('mobile entry stays independent of browser tooling', () => {
  assert.doesNotMatch(css, /@|:root|color-mix\(|oklch\(/)
})
test('missing accent uses blue in either mode', () => {
  for (const mode of ['light', 'dark']) {
    assert.deepEqual(variables(['lego-theme', 'lego-' + mode]), variables(['lego-theme', 'lego-' + mode, 'lego-blue']))
  }
})

test('Web 使用 HeroUI 完整入口，不覆盖主题变量', () => {
  const web = readFileSync(new URL('../src/web.css', import.meta.url), 'utf8')
  assert.match(web, /@import ['"]@heroui\/styles['"]/)
  assert.doesNotMatch(web, /mobile\.css|--[\w-]+\s*:/)
})
