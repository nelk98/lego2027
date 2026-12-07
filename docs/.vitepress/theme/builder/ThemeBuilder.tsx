import { useEffect, useRef, useState, type CSSProperties } from 'react'
import { createRoot } from 'react-dom/client'
import { Button, Card, Tabs } from '@lego/ui-web'
import {
  buildTheme,
  defaults,
  fonts,
  optionKeys,
  presets,
  readTheme,
  sameTheme,
  shareUrl,
  type ThemeOptions
} from './theme.ts'
import { ThemeEditor } from './ThemeEditor.tsx'
import { Activity, Records } from './Samples.tsx'
import { Gallery } from './gallery/Gallery.tsx'
import { Icon } from './Icon.tsx'
import { HeroUILogo } from './HeroLogo.tsx'
import { Welcome } from './Welcome.tsx'
import './gallery/utilities.css'
import '@lego/ui-web/components.css'

function CodePanel({ css, close }: { css: string; close: () => void }) {
  const [status, setStatus] = useState('')
  return (
    <aside className="theme-code" aria-label="主题代码">
      <div className="sample-row">
        <strong>主题 CSS</strong>
        <Button size="small" variant="ghost" onPress={close}>
          关闭代码
        </Button>
      </div>
      {css ? (
        <>
          <pre tabIndex={0}>{css}</pre>
          <div className="sample-row">
            <Button
              onPress={async () => {
                try {
                  await navigator.clipboard.writeText(css)
                  setStatus('已复制')
                } catch {
                  setStatus('请手动复制或下载文件')
                }
              }}
            >
              复制 CSS
            </Button>
            <a download="theme.css" href={'data:text/css;charset=utf-8,' + encodeURIComponent(css)}>
              下载 theme.css
            </a>
          </div>
          <small role="status">{status}</small>
        </>
      ) : (
        <p>当前使用默认主题，无需额外 CSS。</p>
      )}
    </aside>
  )
}
const proTemplates = {
  mail: { label: '邮件', path: 'email' },
  chat: { label: '聊天', path: 'chat' },
  finances: { label: '财务', path: 'finances' },
  crm: { label: 'CRM', path: 'crm' }
}
function Builder() {
  const [history, setHistory] = useState(() => ({ entries: [readTheme(location.href)], index: 0 }))
  const options = history.entries[history.index]
  const [locks, setLocks] = useState<Set<keyof ThemeOptions>>(() => new Set())
  const [mode, setMode] = useState<'light' | 'dark'>(() =>
    document.documentElement.classList.contains('dark') ? 'dark' : 'light'
  )
  const [scene, setScene] = useState('components')
  const [code, setCode] = useState(false)
  const [share, setShare] = useState('')
  const sheet = useRef<HTMLDialogElement>(null)
  const [mobile, setMobile] = useState(() => matchMedia('(max-width: 639px)').matches)
  // HeroUI 的浮层默认挂在 body，离开编辑器时恢复文档站主题。
  useEffect(() => {
    const { dataset } = document.body
    const previous = dataset.theme
    dataset.theme = mode
    return () => {
      if (previous === undefined) delete dataset.theme
      else dataset.theme = previous
    }
  }, [mode])

  useEffect(() => {
    const query = matchMedia('(max-width: 639px)')
    const resize = () => setMobile(query.matches)
    query.addEventListener('change', resize)
    return () => query.removeEventListener('change', resize)
  }, [])
  const theme = buildTheme(options)
  function apply(next: ThemeOptions) {
    setShare('')
    setHistory(prev => {
      if (sameTheme(prev.entries[prev.index], next)) return prev
      const entries = [...prev.entries.slice(Math.max(0, prev.index - 99), prev.index + 1), next]
      return { entries, index: entries.length - 1 }
    })
  }
  function step(delta: number) {
    setShare('')
    setHistory(prev => ({ ...prev, index: Math.max(0, Math.min(prev.entries.length - 1, prev.index + delta)) }))
  }
  function shuffle() {
    const pick = <T,>(values: T[]) => values[Math.floor(Math.random() * values.length)]
    const next: ThemeOptions = {
      accent: {
        hue: Math.round(Math.random() * 360),
        lightness: pick([0.58, 0.65, 0.72, 0.8]),
        chroma: pick([0.12, 0.16, 0.2])
      },
      base: pick([0, 0.0015, 0.005, 0.01, 0.02]),
      font: pick(Object.keys(fonts) as (keyof typeof fonts)[]),
      radius: pick([0, 2, 4, 8, 12]),
      field: pick([0, 2, 4, 8, 12, 16]),
      vibrant: Math.random() > 0.5
    }
    for (const key of locks) Object.assign(next, { [key]: options[key] })
    apply(next)
  }
  const editor = (
    <ThemeEditor
      options={options}
      apply={apply}
      locks={locks}
      toggle={key =>
        setLocks(prev => {
          const next = new Set(prev)
          if (next.has(key)) next.delete(key)
          else next.add(key)
          return next
        })
      }
      mobile={mobile}
    />
  )
  const style = {
    ...theme.common,
    ...theme[mode],
    ...theme.radiusDerivedVariables,
    fontFamily: theme.font || undefined
  } as CSSProperties
  return (
    <main className="vp-raw builder-page" data-theme={mode}>
      <Welcome />
      <Tabs className="theme-builder" selectedKey={scene} onSelectionChange={key => setScene(String(key))}>
        <header className="builder-header">
          <div className="sample-row">
            <a href="./" aria-label="返回 Lego 文档">
              <HeroUILogo />
            </a>
            <h1 className="builder-sr">主题编辑器</h1>
          </div>
          <div className="sample-row theme-history">
            <Button aria-label="撤销上一步" variant="ghost" disabled={!history.index} onPress={() => step(-1)}>
              <Icon name="arrow-uturn-ccw-left" />
            </Button>
            <Button
              aria-label="重做上一步"
              variant="ghost"
              disabled={history.index === history.entries.length - 1}
              onPress={() => step(1)}
            >
              <Icon name="arrow-uturn-cw-right" />
            </Button>
            <Button
              aria-label="恢复默认"
              variant="ghost"
              disabled={sameTheme(options, defaults)}
              onPress={() => apply(defaults)}
            >
              <Icon name="arrow-rotate-left" />
            </Button>
            <Button aria-label="随机生成" variant="ghost" disabled={locks.size === optionKeys.length} onPress={shuffle}>
              <Icon name="shuffle" />
            </Button>
          </div>
          <Tabs.ListContainer className="theme-scenes">
            <Tabs.List aria-label="预览场景">
              {[
                ['components', '组件'],
                ['dashboard', '仪表盘'],
                ['mail', '邮件'],
                ['chat', '聊天'],
                ['finances', '财务'],
                ['crm', 'CRM']
              ].map(([key, label]) => (
                <Tabs.Tab key={key} id={key}>
                  {label}
                  <Tabs.Indicator />
                </Tabs.Tab>
              ))}
            </Tabs.List>
          </Tabs.ListContainer>
          <div className="sample-row theme-tools">
            <Button
              size="small"
              variant="ghost"
              aria-label="切换模式"
              onPress={() => setMode(mode === 'light' ? 'dark' : 'light')}
            >
              <span className={mode === 'light' ? 'active' : ''}>
                <Icon name="sun" />
              </span>
              <span className={mode === 'dark' ? 'active' : ''}>
                <Icon name="moon" />
              </span>
            </Button>
            <Button
              size="small"
              variant="ghost"
              aria-label="分享主题链接"
              onPress={async () => {
                const url = shareUrl(options, location.href)
                try {
                  await navigator.clipboard.writeText(url)
                  setShare('链接已复制')
                } catch {
                  setShare(url)
                }
              }}
            >
              <Icon name="nodes-right" />
            </Button>
            <Button
              size="small"
              aria-label="查看代码"
              variant={code ? 'primary' : 'secondary'}
              aria-pressed={code}
              onPress={() => setCode(!code)}
            >
              <Icon name="code" />
            </Button>
          </div>
        </header>
        {share && (
          <div role="status" className="theme-share">
            {share}
          </div>
        )}
        <div className="theme-workspace">
          <section className="theme-canvas" aria-label="实时预览" data-theme={mode} style={style}>
            <Tabs.Panel id="components" className="gallery-panel">
              <Gallery />
            </Tabs.Panel>
            <Tabs.Panel id="dashboard">
              <p className="template-origin">
                Lego 本地示例 ·{' '}
                <a href="https://heroui.pro/templates/dashboard" target="_blank" rel="noreferrer">
                  查看官方仪表盘 ↗
                </a>
              </p>
              <div className="theme-dashboard">
                <Activity />
                <Card title="最近文件">
                  <Records />
                </Card>
              </div>
            </Tabs.Panel>
            {Object.entries(proTemplates).map(([id, template]) => (
              <Tabs.Panel key={id} id={id}>
                <div className="theme-template">
                  <Card title={template.label + '模板'} description="官方 Pro 模板在 HeroUI 网站预览。">
                    <a href={'https://heroui.pro/templates/' + template.path} target="_blank" rel="noreferrer">
                      打开{template.label}预览 ↗
                    </a>
                  </Card>
                </div>
              </Tabs.Panel>
            ))}
          </section>
          {code && <CodePanel css={theme.css} close={() => setCode(false)} />}
        </div>
        <footer className="theme-toolbar" aria-label="主题参数">
          {mobile ? (
            <>
              <Button aria-label="编辑主题" variant="secondary" onPress={() => sheet.current?.showModal()}>
                <span
                  className="theme-dot"
                  style={{ background: (style['--accent' as keyof CSSProperties] as string) || 'var(--accent)' }}
                />{' '}
                {Object.keys(presets).find(key => sameTheme(options, presets[key])) || '自定义'}{' '}
                <Icon name="chevrons-expand-vertical" />
              </Button>
              <dialog aria-label="编辑主题" ref={sheet} className="theme-sheet">
                <div className="sheet-header">
                  <h2>编辑主题</h2>
                  <Button size="small" variant="secondary" onPress={() => sheet.current?.close()}>
                    完成
                  </Button>
                </div>
                {editor}
                <Button variant="secondary" disabled={sameTheme(options, defaults)} onPress={() => apply(defaults)}>
                  恢复默认
                </Button>
              </dialog>
            </>
          ) : (
            editor
          )}
          {mobile && (
            <Button
              aria-label="随机生成"
              variant="secondary"
              disabled={locks.size === optionKeys.length}
              onPress={shuffle}
            >
              <Icon name="shuffle" />
            </Button>
          )}
        </footer>
      </Tabs>
    </main>
  )
}
export function mountBuilder(host: HTMLElement) {
  const root = createRoot(host)
  root.render(<Builder />)
  return () => root.unmount()
}
