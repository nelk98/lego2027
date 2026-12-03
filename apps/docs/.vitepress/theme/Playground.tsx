import { useId, useState, type ComponentType } from 'react'
import { Button, Select, Switch, Tabs } from '@lego/ui-web'
import { controls, type Changes, type Value } from '../controls.ts'

export function Playground({
  Demo,
  name,
  onChange
}: {
  Demo: ComponentType
  name?: string
  onChange: (changes: Changes) => void
}) {
  const [changes, setChanges] = useState<Changes>({})
  const [open, setOpen] = useState(true)
  const id = useId()
  const fields = name && controls[name]
  function update(next: Changes) {
    setChanges(next)
    onChange(next)
  }
  return (
    <>
      <div className="lego-demo-stage">
        <Demo {...changes} />
      </div>
      {fields && (
        <>
          <div className="demo-settings">
            <Button
              size="small"
              variant="secondary"
              aria-label={open ? '收起参数' : '展开参数'}
              aria-controls={id}
              aria-expanded={open}
              onClick={() => setOpen(!open)}
              icon={
                <svg
                  width="16"
                  height="16"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  fill="none"
                  strokeWidth="2"
                  strokeLinecap="round"
                >
                  <path d="M3 7h3m6 0h9M3 17h9m6 0h3" />
                  <circle cx="9" cy="7" r="3" />
                  <circle cx="15" cy="17" r="3" />
                </svg>
              }
            />
          </div>
          <div id={id} className="demo-controls" hidden={!open}>
            <Button
              size="small"
              variant="ghost"
              disabled={!Object.keys(changes).length}
              onClick={() => update({})}
              icon="↺"
            >
              重置
            </Button>
            {Object.entries(fields).map(([key, field]) => {
              const initial = typeof field === 'boolean' ? field : field.initial
              const value = changes[key] ?? initial
              function set(v: Value) {
                const next = { ...changes, [key]: v }
                if (v === initial) delete next[key]
                update(next)
              }
              if (typeof field === 'boolean')
                return <Switch key={key} label={key} checked={Boolean(value)} onChange={set} />
              return (
                <div className="demo-choice" key={key}>
                  <span aria-hidden="true">{key}</span>
                  {key === 'size' ? (
                    <Tabs
                      label={key}
                      activeKey={String(value)}
                      onChange={set}
                      items={field.options.map(v => ({
                        key: String(v),
                        label: ({ small: '小', medium: '中', large: '大' } as Record<string, string>)[v] ?? String(v),
                        children: null
                      }))}
                    />
                  ) : (
                    <Select
                      label={key}
                      value={String(value)}
                      onChange={v => set(typeof initial === 'number' ? Number(v) : v)}
                      options={field.options.map(v => ({ label: String(v), value: String(v) }))}
                    />
                  )}
                </div>
              )
            })}
          </div>
        </>
      )}
    </>
  )
}
