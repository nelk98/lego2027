import { ChevronDown, Magnifier } from '@gravity-ui/icons'
import { Tabs } from '@lego/ui-web'
import { useId, useMemo, useState, type ReactNode } from 'react'
import type { Documented } from './ComponentWorkbench.ts'
import type { Inspection } from './use-workbench-draft.ts'
import type { Settings, WorkbenchField } from './workbench-types.ts'
import './workbench-fields.scss'

interface WorkbenchFieldsProps {
  fields: WorkbenchField[]
  documented: Documented
  bindings: Inspection['bindings']
  settings: Settings
  onChange: (name: string, value?: Settings[string]) => void
}

function Field({
  field,
  doc,
  binding,
  override,
  onChange
}: {
  field: WorkbenchField
  doc?: Documented[string]
  binding?: Inspection['bindings'][string]
  override?: Settings[string]
  onChange: WorkbenchFieldsProps['onChange']
}) {
  const id = useId()
  const { name, kind, options = [] } = field
  const initial = binding?.text ?? doc?.initial
  const fallback = !initial || initial === '—' ? '未设置' : initial
  const dynamic = binding?.dynamic && override === undefined
  const value = override ?? binding?.value
  const describedBy = doc?.note ? id + '-note' : undefined
  let control: ReactNode
  if (kind === 'boolean' || kind === 'enum') {
    const choices: Settings[string][] = kind === 'boolean' ? [true, false] : options
    control = (
      <div className="bench-select-wrap">
        <select
          className="bench-property-control"
          id={id}
          aria-describedby={describedBy}
          title={dynamic ? binding.text : undefined}
          value={value === undefined ? '' : String(choices.indexOf(value))}
          onChange={event =>
            onChange(name, event.target.value === '' ? undefined : choices[Number(event.target.value)])
          }
        >
          <option value="">示例 · {dynamic ? '由代码控制' : fallback}</option>
          {choices.map((choice, i) => (
            <option key={i} value={i}>
              {String(choice)}
            </option>
          ))}
        </select>
        <ChevronDown width={14} height={14} aria-hidden="true" />
      </div>
    )
  } else if (kind !== 'source') {
    control = (
      <div className="bench-property-input">
        <input
          className="bench-property-control"
          id={id}
          aria-describedby={describedBy}
          title={dynamic ? binding.text : undefined}
          type={kind === 'number' ? 'number' : 'text'}
          step={kind === 'number' ? 'any' : undefined}
          list={options.length ? id + '-options' : undefined}
          placeholder={dynamic ? '由代码控制' : fallback}
          value={value === undefined ? '' : String(value)}
          onChange={event => {
            const { value, valueAsNumber } = event.target
            if (kind === 'number') onChange(name, Number.isFinite(valueAsNumber) ? valueAsNumber : undefined)
            else onChange(name, value)
          }}
        />
        {options.length > 0 && (
          <datalist id={id + '-options'}>
            {options.map(v => (
              <option key={v} value={v} />
            ))}
          </datalist>
        )}
      </div>
    )
  }
  return (
    <div className="bench-property" data-kind={kind}>
      <div className="bench-property-name">
        {control ? <label htmlFor={id}>{name}</label> : <span>{name}</span>}
        <code title={field.type}>{field.type}</code>
      </div>
      {control ?? (
        <code className="bench-property-expression" title={binding?.text} tabIndex={binding ? 0 : undefined}>
          {binding?.text.trim() || '未设置'}
        </code>
      )}
      {doc?.note && (
        <p id={describedBy} className="bench-property-note">
          {doc.note}
        </p>
      )}
    </div>
  )
}

const categories = [
  { key: 'props', label: 'Props' },
  { key: 'attrs', label: 'Attrs' },
  { key: 'events', label: 'Events' }
] as const

export function WorkbenchFields({ fields, documented, bindings, settings, onChange }: WorkbenchFieldsProps) {
  const [search, setSearch] = useState('')
  const [activeTab, setActiveTab] = useState('props')
  const query = search.trim().toLowerCase()
  // 仅根据组件的静态契约排序，正在编辑的 JSX 绑定不会挪动行或切换标签。
  const groups = useMemo(() => {
    const byName = new Map(fields.map(field => [field.name, field]))
    const ordered = [
      ...Object.keys(documented).flatMap(name => byName.get(name) ?? []),
      ...fields.filter(field => !Object.hasOwn(documented, field.name))
    ]
    return categories
      .map(category => ({ ...category, fields: ordered.filter(field => field.category === category.key) }))
      .filter(group => group.fields.length > 0)
  }, [fields, documented])
  const active = groups.find(group => group.key === activeTab) ?? groups[0]
  const results = query
    ? groups
        .map(group => ({
          ...group,
          fields: group.fields.filter(field =>
            (field.name + ' ' + (documented[field.name]?.note ?? '')).toLowerCase().includes(query)
          )
        }))
        .filter(group => group.fields.length > 0)
    : []
  function render(field: WorkbenchField) {
    return (
      <Field
        key={field.name}
        field={field}
        doc={documented[field.name]}
        binding={bindings[field.name]}
        override={settings[field.name]}
        onChange={onChange}
      />
    )
  }
  return (
    <div className="bench-inspector">
      <div className="bench-filter">
        <Magnifier width={16} height={16} aria-hidden="true" />
        <input
          type="search"
          aria-label="筛选配置属性"
          placeholder="按属性名或说明筛选"
          value={search}
          onChange={event => setSearch(event.target.value)}
        />
      </div>
      {query ? (
        <div className="bench-property-list" aria-label="筛选结果">
          {results.map(group => (
            <section key={group.key} className="bench-property-group" aria-label={group.label}>
              <div className="bench-group-name" aria-hidden="true">
                {group.label}
              </div>
              {group.fields.map(render)}
            </section>
          ))}
          {!results.length && (
            <p className="bench-no-properties" role="status">
              没有匹配的属性
            </p>
          )}
        </div>
      ) : (
        active && (
          <Tabs
            className="bench-property-tabs"
            label="属性分类"
            activeKey={active.key}
            onChange={setActiveTab}
            items={groups.map(group => ({
              key: group.key,
              label: group.label,
              children: active.key === group.key && (
                <div className="bench-property-list">{group.fields.map(render)}</div>
              )
            }))}
          />
        )
      )}
    </div>
  )
}
