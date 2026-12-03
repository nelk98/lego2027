type Utility = [selector: string, declarations: Record<string, string>]

/**
 * H5 和微信小程序共用的 UnoCSS 预设。类名只用普通标识符，避免 WXSS 转义差异；
 * 颜色始终读取当前主题容器上的变量，不在构建时固化主题色。
 */
export function presetLegoMobile() {
  const rules: Utility[] = [
    ['flex', { display: 'flex' }],
    ['items-center', { 'align-items': 'center' }],
    ['justify-between', { 'justify-content': 'space-between' }],
    ['bg-lego-bg', { 'background-color': 'var(--lego-bg)' }],
    ['bg-lego-surface', { 'background-color': 'var(--lego-surface)' }],
    ['bg-lego-accent', { 'background-color': 'var(--lego-accent)' }],
    ['text-lego-text', { color: 'var(--lego-text)' }],
    ['text-lego-muted', { color: 'var(--lego-muted)' }],
    ['text-lego-accent-ink', { color: 'var(--lego-accent-ink)' }],
    ['text-lego-on-accent', { color: 'var(--lego-on-accent)' }],
    ['border-lego-border', { 'border-color': 'var(--lego-border)' }]
  ]
  return { name: '@lego/styles/uno', rules }
}
