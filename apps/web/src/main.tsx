import { useLayoutEffect, useState } from 'react'
import { createRoot } from 'react-dom/client'
import { accents, accentLabels, defaultTheme, modes, createThemePreferences, type Theme } from '@lego/core/theme'
import { createWebStorage } from '@lego/platform/web'
import { Button, ConfirmDialog, Dialog } from '@lego/ui-web'
import '@lego/styles/web.css'
import '@lego/ui-web/components.css'
import './screen.scss'
import { ControlLab } from './control-lab.tsx'

const modeLabels = { light: '浅色', dark: '深色' }
const key = 'lego.theme'
const tokens = ['bg', 'surface', 'text', 'muted', 'accent', 'border'] as const

function StackDrawing() {
  return (
    <svg className="stack-drawing" viewBox="0 0 270 180" aria-hidden="true">
      <defs>
        <pattern id="dots" width="12" height="12" patternUnits="userSpaceOnUse">
          <circle cx="2" cy="2" r="1" fill="currentColor" opacity=".2" />
        </pattern>
      </defs>
      <rect width="270" height="180" fill="url(#dots)" />
      {[95, 68, 41].map((y, i) => (
        <g key={y} transform={`translate(59 ${y})`} stroke="currentColor" strokeWidth="1.4" strokeLinejoin="round">
          <path d="M0 28 72 -7 146 28 74 64Z" fill={i === 2 ? 'var(--lego-accent)' : 'var(--lego-surface)'} />
          <path d="M0 28 74 64 74 72 0 36Z M74 64 146 28 146 36 74 72Z" fill="var(--lego-surface)" />
          {i === 2 && <path d="m48 27 16 8 31 -15" fill="none" stroke="var(--lego-on-accent)" strokeWidth="3" />}
        </g>
      ))}
    </svg>
  )
}

const preferences = createThemePreferences(createWebStorage, key)

function App() {
  const [theme, setTheme] = useState<Theme>(() => preferences.read())
  const [saveStatus, setSaveStatus] = useState('更改后自动保存')
  const [previewOpen, setPreviewOpen] = useState(false)

  // 弹层由 HeroUI 挂到 body，主题挂在文档根元素才能同时覆盖弹层与页面。
  useLayoutEffect(() => {
    const root = document.documentElement
    root.classList.remove(...modes.map(m => 'lego-' + m), ...accents.map(a => 'lego-' + a))
    root.classList.add('lego-theme', 'lego-' + theme.mode, 'lego-' + theme.accent)
    root.dataset.theme = theme.mode
    root.style.colorScheme = theme.mode
  }, [theme])

  function updateTheme(next: Theme) {
    setTheme(next)
    setSaveStatus(preferences.write(next) ? '已保存到本机' : '仅在本次会话生效')
  }

  return (
    <div className="studio">
      <header className="mast">
        <div className="mast-inner">
          <div className="brand">
            <span className="brand-mark" aria-hidden="true">
              L
            </span>
            LEGO <span className="divider">/</span> <span className="mast-title">组件工作台</span>
          </div>
          <span className="runtime">
            <i /> React · HeroUI
          </span>
        </div>
      </header>
      <main>
        <section className="hero">
          <div>
            <p className="kicker">
              <i /> DESIGN SYSTEM LAB
            </p>
            <h1>
              主题调试台<span>.</span>
            </h1>
            <p className="intro text-lego-muted">在同一处调整配色、切换模式，检查组件的实际表现。</p>
          </div>
          <StackDrawing />
        </section>
        <div className="desk">
          <section className="panel controls">
            <div className="panel-no">01 / CONTROLS</div>
            <h2>主题设置</h2>
            <fieldset>
              <legend>外观模式</legend>
              <div className="switcher">
                {modes.map(m => (
                  <button
                    key={m}
                    type="button"
                    aria-pressed={theme.mode === m}
                    onClick={() => updateTheme({ ...theme, mode: m })}
                  >
                    <span aria-hidden="true">{m === 'light' ? '☼' : '☾'}</span> {modeLabels[m]}
                  </button>
                ))}
              </div>
            </fieldset>
            <fieldset>
              <legend>强调色</legend>
              <div className="swatches">
                {accents.map(a => (
                  <button
                    key={a}
                    type="button"
                    aria-pressed={theme.accent === a}
                    onClick={() => updateTheme({ ...theme, accent: a })}
                  >
                    <i aria-hidden="true" className={`lego-theme lego-${theme.mode} lego-${a}`} />
                    {accentLabels[a]}
                  </button>
                ))}
              </div>
            </fieldset>
            <div className="save-line">
              <span role="status">{saveStatus}</span>
              <ConfirmDialog
                triggerLabel="恢复默认"
                title="恢复默认主题？"
                description="将恢复为浅色模式和蓝色主题。"
                onConfirm={() => updateTheme(defaultTheme)}
              />
            </div>
          </section>
          <section className="panel preview">
            <div className="panel-no">02 / PREVIEW</div>
            <h2>组件预览</h2>
            <div className="preview-stage">
              <div className="sample">
                <div className="sample-meta">
                  <span className="sample-dot" /> COMPONENT SAMPLE
                </div>
                <h3>对话框</h3>
                <p>打开弹窗，检查遮罩、焦点与主题色。</p>

                <Dialog
                  triggerLabel="打开对话框"
                  open={previewOpen}
                  onOpenChange={setPreviewOpen}
                  title="主题预览"
                  description={
                    '当前使用' +
                    modeLabels[theme.mode] +
                    '模式，强调色为' +
                    accentLabels[theme.accent] +
                    '。可按 Esc 关闭。'
                  }
                  closeLabel="关闭预览"
                />
              </div>
            </div>
            <div className="state-row">
              <span>按钮状态</span>
              <div className="state-buttons">
                <Button variant="secondary" loading>
                  加载中
                </Button>
                <Button variant="secondary" disabled>
                  不可用
                </Button>
              </div>
            </div>
          </section>
        </div>
        <section className="panel palette">
          <div>
            <div className="panel-no">03 / TOKENS</div>
            <h2>语义色板</h2>
          </div>
          <div className="token-grid">
            {tokens.map(token => (
              <div key={token} className="token">
                <i style={{ backgroundColor: 'var(--lego-' + token + ')' }} />
                <code>{token}</code>
              </div>
            ))}
          </div>
        </section>
        <ControlLab />
      </main>
      <footer>
        <b>LEGO</b>
        <span>Design system playground</span>
      </footer>
    </div>
  )
}
createRoot(document.getElementById('app')!).render(<App />)
