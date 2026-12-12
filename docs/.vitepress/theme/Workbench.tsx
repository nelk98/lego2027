import { PreviewBoundary } from './PreviewBoundary.tsx'
import { useEffect, useId, useRef, useState, type ComponentType, type Context, type ReactNode } from 'react'
import type { Documented } from './ComponentWorkbench.ts'
import type { Settings, WorkbenchField } from './workbench-types.ts'

function NativeStage({ slug, settings }: { slug: string; settings: Settings }) {
  const frame = useRef<HTMLIFrameElement>(null)
  useEffect(() => {
    const send = () =>
      frame.current?.contentWindow?.postMessage({ type: 'lego-workbench-settings', settings }, location.origin)
    const ready = (event: MessageEvent) => {
      if (
        event.source === frame.current?.contentWindow &&
        event.origin === location.origin &&
        event.data?.type === 'lego-workbench-ready'
      )
        send()
    }
    window.addEventListener('message', ready)
    send()
    return () => window.removeEventListener('message', ready)
  }, [settings])
  return (
    <iframe
      ref={frame}
      title={slug + ' 原生演练场'}
      src={import.meta.env.BASE_URL + 'native-preview.html?workbench=1&component=' + slug}
    />
  )
}

function Field({
  field,
  doc,
  value,
  set
}: {
  field: WorkbenchField
  doc?: Documented[string]
  value?: Settings[string]
  set: (value?: Settings[string]) => void
}) {
  const id = useId()
  const { name, kind, binding, options = [] } = field
  const hint = binding ?? doc?.initial
  const initial = !hint || hint === '—' ? '未设置' : hint
  let control: ReactNode
  if (kind === 'boolean' || kind === 'enum') {
    const choices: (string | boolean | number)[] = kind === 'boolean' ? [true, false] : options
    control = (
      <select
        id={id}
        value={value === undefined ? '' : String(choices.indexOf(value))}
        onChange={e => set(e.target.value === '' ? undefined : choices[Number(e.target.value)])}
      >
        <option value="">示例 · {initial}</option>
        {choices.map((choice, i) => (
          <option key={i} value={i}>
            {String(choice)}
          </option>
        ))}
      </select>
    )
  } else if (kind === 'source') {
    control = <code className="bench-binding">{binding ?? field.type}</code>
  } else {
    control = (
      <>
        <input
          id={id}
          type={kind === 'number' ? 'number' : 'text'}
          step={kind === 'number' ? 'any' : undefined}
          list={options.length ? id + '-options' : undefined}
          placeholder={initial}
          value={value === undefined ? '' : String(value)}
          onChange={e => {
            if (kind !== 'number') set(e.target.value)
            else set(Number.isFinite(e.target.valueAsNumber) ? e.target.valueAsNumber : undefined)
          }}
        />
        {options.length > 0 && (
          <datalist id={id + '-options'}>
            {options.map(v => (
              <option key={v} value={v} />
            ))}
          </datalist>
        )}
      </>
    )
  }
  return (
    <div className="bench-field">
      <label htmlFor={id}>{name}</label>
      {doc?.note && <small>{doc.note}</small>}
      {control}
    </div>
  )
}

export function Workbench({
  fields,
  documented,
  slug,
  demo
}: {
  fields: WorkbenchField[]
  documented: Documented
  slug: string
  demo?: { default: ComponentType; Settings: Context<Settings> }
}) {
  const [settings, setSettings] = useState<Settings>({})
  const [search, setSearch] = useState('')
  const query = search.trim().toLowerCase()
  const byName = new Map(fields.map(f => [f.name, f]))
  const common = Object.keys(documented).flatMap(name => byName.get(name) ?? [])
  common.push(...fields.filter(f => !Object.hasOwn(documented, f.name) && f.binding !== undefined))
  const extra = fields.filter(f => !common.includes(f))
  function render(field: WorkbenchField) {
    return (
      <Field
        key={field.name}
        field={field}
        doc={documented[field.name]}
        value={settings[field.name]}
        set={value =>
          setSettings(previous => {
            const next = { ...previous }
            if (value === undefined) delete next[field.name]
            else next[field.name] = value
            return next
          })
        }
      />
    )
  }
  const matches = query
    ? fields.filter(f => (f.name + ' ' + (documented[f.name]?.note ?? '')).toLowerCase().includes(query))
    : common
  return (
    <div className="bench-layout">
      <div className="bench-preview">
        <strong>组件预览</strong>
        <div className="bench-stage">
          {demo ? (
            <PreviewBoundary settings={settings}>
              <demo.Settings.Provider value={settings}>
                <demo.default />
              </demo.Settings.Provider>
            </PreviewBoundary>
          ) : (
            <NativeStage slug={slug} settings={settings} />
          )}
        </div>
      </div>
      <div className="bench-config">
        <header>
          <strong>完整配置</strong>
          <button type="button" disabled={!Object.keys(settings).length} onClick={() => setSettings({})}>
            重置配置
          </button>
        </header>
        <input
          type="search"
          aria-label="筛选配置属性"
          placeholder="按属性名或说明筛选"
          value={search}
          onChange={e => setSearch(e.target.value)}
        />
        <div className="bench-fields">
          {matches.map(render)}
          {query && !matches.length && <p>没有匹配的属性</p>}
          {!query && extra.length > 0 && <ExtraFields fields={extra} render={render} />}
        </div>
      </div>
    </div>
  )
}

function ExtraFields({ fields, render }: { fields: WorkbenchField[]; render: (field: WorkbenchField) => ReactNode }) {
  const [open, setOpen] = useState(false)
  return (
    <details onToggle={e => setOpen(e.currentTarget.open)}>
      <summary>更多属性（{fields.length}）</summary>
      {open && fields.map(render)}
    </details>
  )
}
