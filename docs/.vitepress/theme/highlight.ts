import { createHighlighterCore } from 'shiki/core'
import { createJavaScriptRegexEngine } from 'shiki/engine/javascript'
import tsx from 'shiki/langs/tsx.mjs'
import light from 'shiki/themes/github-light.mjs'
import dark from 'shiki/themes/github-dark.mjs'

const highlighter = createHighlighterCore({
  langs: [tsx],
  themes: [light, dark],
  engine: createJavaScriptRegexEngine()
})
export async function highlight(text: string) {
  return (await highlighter).codeToHtml(text.trimEnd(), {
    lang: 'tsx',
    themes: { light: 'github-light', dark: 'github-dark' },
    defaultColor: false
  })
}
