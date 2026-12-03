import { useState, type CSSProperties } from 'react'
import { createRoot } from 'react-dom/client'
import {
  Avatar,
  Button,
  Card,
  Checkbox,
  Chip,
  Dialog,
  Input,
  ProgressBar,
  Select,
  Slider,
  Surface,
  Switch,
  Table,
  Tabs,
  TextField
} from '@lego/ui-web'
import { accents, bases, buildTheme, defaults, fonts, type ThemeOptions } from './theme.ts'
import '@lego/ui-web/components.css'

function Samples() {
  const [saved, setSaved] = useState(false)
  const [name, setName] = useState('林夏')
  return (
    <div className="theme-samples">
      <Card title="个人资料" description="编辑公开显示的信息">
        <div className="sample-column">
          <div className="sample-row">
            <Avatar fallback={name.slice(0, 1) || '？'} />
            <strong>{name || '未命名'}</strong>
            <Chip color="accent" variant="soft">
              成员
            </Chip>
          </div>
          <TextField
            label="显示名称"
            value={name}
            onChange={v => {
              setName(v)
              setSaved(false)
            }}
          />
          <Switch label="接收通知" defaultChecked onChange={() => setSaved(false)} />
          <Button block disabled={!name.trim()} onClick={() => setSaved(true)}>
            {saved ? '已保存' : '保存资料'}
          </Button>
        </div>
      </Card>
      <div className="sample-column">
        <Card title="空间用量">
          <div className="sample-column">
            <strong className="theme-metric">6.5 GB</strong>
            <ProgressBar label="已使用" value={65} />
          </div>
        </Card>
        <Card title="分享设置">
          <div className="sample-column">
            <Checkbox label="允许编辑" defaultChecked />
            <Checkbox label="允许下载" />
          </div>
        </Card>
      </div>
      <div className="sample-row sample-actions">
        <Button>主按钮</Button>
        <Button variant="secondary">次要按钮</Button>
        <Button variant="outline">描边按钮</Button>
        <Button variant="danger-soft">危险操作</Button>
      </div>
    </div>
  )
}
function Records() {
  const [query, setQuery] = useState('')
  const rows = ['使用指南', '示例文件', '设计草稿'].filter(name => name.includes(query)).map(name => ({ name }))
  return (
    <div className="sample-column">
      <TextField label="筛选文件" placeholder="输入名称" value={query} onChange={setQuery} />
      <Table
        rowKey="name"
        dataSource={rows}
        columns={[
          { key: 'name', title: '名称', dataIndex: 'name' },
          {
            key: 'status',
            title: '状态',
            render: row => (
              <Chip color={row.name === '设计草稿' ? 'warning' : 'accent'} variant="soft">
                {row.name === '设计草稿' ? '草稿' : '已发布'}
              </Chip>
            )
          }
        ]}
      />
    </div>
  )
}
function Export({ css }: { css: string }) {
  const [message, setMessage] = useState('')
  async function copy() {
    try {
      await navigator.clipboard.writeText(css)
      setMessage('已复制')
    } catch {
      setMessage('复制失败，请手动选择代码或下载文件。')
    }
  }
  return (
    <Dialog
      triggerLabel="导出 CSS"
      title="主题 CSS"
      description="在 @lego/styles/web.css 之后加载此文件，浅色与深色规则会一起生效。"
      onOpenChange={() => setMessage('')}
    >
      {css ? (
        <div className="theme-export">
          <pre tabIndex={0}>{css}</pre>
          <div className="sample-row">
            <Button onClick={copy}>复制 CSS</Button>
            <a download="theme.css" href={'data:text/css;charset=utf-8,' + encodeURIComponent(css)}>
              下载 theme.css
            </a>
            <span role="status">{message}</span>
          </div>
        </div>
      ) : (
        <p>正在使用 HeroUI 默认主题，无需额外 CSS。</p>
      )}
    </Dialog>
  )
}
function Builder() {
  const [options, setOptions] = useState(defaults)
  const [mode, setMode] = useState<'light' | 'dark'>(() =>
    document.documentElement.classList.contains('dark') ? 'dark' : 'light'
  )
  const [hex, setHex] = useState('')
  const theme = buildTheme(options)
  function update<K extends keyof ThemeOptions>(key: K, value: ThemeOptions[K]) {
    setOptions(previous => ({ ...previous, [key]: value }))
  }
  function accent(text: string) {
    setHex(text)
    if (!text || /^#[0-9a-f]{6}$/i.test(text)) update('accent', text.toLowerCase())
  }
  const invalid = !!hex && !/^#[0-9a-f]{6}$/i.test(hex)
  const style = { ...theme.common, ...theme[mode], fontFamily: theme.font || undefined } as CSSProperties
  return (
    <main className="theme-builder vp-raw">
      <header>
        <div>
          <h1>主题构建器</h1>
          <p>调整 HeroUI 主题，在 Lego 组件上试用并导出 CSS。</p>
        </div>
        <div className="sample-row">
          <Button
            variant="secondary"
            disabled={!theme.css && !invalid}
            onClick={() => {
              setOptions(defaults)
              setHex('')
            }}
          >
            恢复默认
          </Button>
          <Export css={theme.css} />
        </div>
      </header>
      <div className="theme-workspace">
        <Surface className="theme-editor" aria-label="主题参数">
          <div>
            <h2>强调色</h2>
            <div className="theme-swatches">
              {Object.entries(accents).map(([label, color]) => (
                <button
                  key={label}
                  type="button"
                  title={label}
                  aria-label={label}
                  aria-pressed={options.accent === color}
                  style={{ background: color || 'var(--accent)' }}
                  onClick={() => accent(color)}
                />
              ))}
            </div>
            <div className="theme-hex">
              <input
                type="color"
                aria-label="自定义强调色"
                value={options.accent || '#0485f7'}
                onChange={e => accent(e.target.value)}
              />
              <Input
                aria-label="HEX 色值"
                placeholder="HeroUI 默认"
                value={hex}
                onValueChange={accent}
                aria-invalid={invalid}
              />
            </div>
            {invalid && <p role="alert">请输入 #RRGGBB，当前保留上一个有效颜色。</p>}
          </div>
          <div>
            <h2>基础色调</h2>
            <Select
              label="基础色调"
              value={options.base}
              onChange={v => update('base', v as ThemeOptions['base'])}
              options={Object.keys(bases).map(value => ({ label: value, value }))}
            />
          </div>
          <div>
            <h2>字体</h2>
            <Select
              label="字体"
              value={options.font}
              onChange={v => update('font', v as ThemeOptions['font'])}
              options={Object.keys(fonts).map(value => ({ label: value, value }))}
            />
          </div>
          {(['radius', 'field'] as const).map(key => (
            <Slider
              key={key}
              label={key === 'radius' ? '基础圆角 (px)' : '输入框圆角 (px)'}
              value={options[key]}
              minValue={0}
              maxValue={key === 'radius' ? 16 : 32}
              onChange={v => update(key, Number(v))}
            />
          ))}
        </Surface>
        <section className="theme-canvas" data-theme={mode} style={style} aria-label="实时预览">
          <div className="theme-mode">
            {(['light', 'dark'] as const).map(m => (
              <Button
                key={m}
                size="small"
                variant={m === mode ? 'secondary' : 'ghost'}
                aria-pressed={m === mode}
                aria-label={m === 'light' ? '浅色预览' : '深色预览'}
                onClick={() => setMode(m)}
              >
                {m === 'light' ? '浅色' : '深色'}
              </Button>
            ))}
          </div>
          <Tabs
            label="预览场景"
            items={[
              { key: 'controls', label: '组件', children: <Samples /> },
              { key: 'list', label: '数据列表', children: <Records /> }
            ]}
          />
        </section>
      </div>
      <p>
        仅影响本页预览。离开页面前请导出需要保留的主题。<a href="./theme.html">查看接入说明</a>
      </p>
    </main>
  )
}
export function mountBuilder(host: HTMLElement) {
  const root = createRoot(host)
  root.render(<Builder />)
  return () => root.unmount()
}
