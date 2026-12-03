import { useEffect, useState, type ReactNode } from 'react'
import { Button, Input, Popover, Slider, Switch } from '@lego/ui-web'
import { fonts, fromHex, optionKeys, presets, sameTheme, toHex, type ThemeOptions } from './theme.ts'
import { Icon } from './Icon.tsx'
type Key = keyof ThemeOptions
export const labels: Record<Key, string> = {
  accent: '强调色',
  base: '基础色',
  font: '字体',
  radius: '圆角',
  field: '表单圆角',
  vibrant: '鲜艳调色板'
}
const colors = {
  紫罗兰: '#7c3aed',
  玫红: '#db2777',
  橙色: '#ea580c',
  琥珀: '#fbbf24',
  翠绿: '#059669',
  青色: '#0891b2'
}
interface Props {
  options: ThemeOptions
  apply: (options: ThemeOptions) => void
  locks: ReadonlySet<Key>
  toggle: (key: Key) => void
  mobile: boolean
}
function HexInput({ value, onApply }: { value: string; onApply: (hex: string) => void }) {
  const [draft, setDraft] = useState(value)
  useEffect(() => setDraft(value), [value])
  return (
    <div className="theme-hex">
      <input type="color" aria-label="自定义强调色" value={value} onChange={e => onApply(e.target.value)} />
      <Input
        aria-label="HEX 色值"
        value={draft}
        onValueChange={v => {
          setDraft(v)
          if (fromHex(v)) onApply(v)
        }}
        aria-invalid={!fromHex(draft)}
      />
      {!fromHex(draft) && <small role="alert">请输入六位十六进制色值</small>}
    </div>
  )
}
export function ThemeEditor({ options, apply, locks, toggle, mobile }: Props) {
  const name = Object.keys(presets).find(key => sameTheme(options, presets[key])) ?? '自定义'
  const hex = toHex(options.accent)
  function update<K extends Key>(key: K, value: ThemeOptions[K]) {
    apply({ ...options, [key]: value })
  }
  const editHex = (v: string) => {
    const color = fromHex(v)
    if (color) update('accent', color)
  }
  const choices = (items: readonly string[], selected: string, pick: (v: string) => void) => (
    <div className="theme-choices">
      {items.map(item => (
        <Button
          key={item}
          size="small"
          variant={item === selected ? 'primary' : 'secondary'}
          aria-pressed={item === selected}
          onPress={() => pick(item)}
        >
          {item}
        </Button>
      ))}
    </div>
  )
  const controls: Partial<Record<Key, ReactNode>> = {
    accent: (
      <>
        <div className="theme-swatches">
          {Object.entries(colors).map(([label, color]) => (
            <button
              type="button"
              key={label}
              title={label}
              aria-label={label}
              aria-pressed={hex === color}
              style={{ background: color }}
              onClick={() => editHex(color)}
            />
          ))}
        </div>
        <HexInput value={hex} onApply={editHex} />
        {(['hue', 'chroma', 'lightness'] as const).map((key, i) => (
          <Slider
            key={key}
            label={['色相', '色度', '明度'][i]}
            value={options.accent[key]}
            minValue={0}
            maxValue={[360, 0.4, 1][i]}
            step={[1, 0.001, 0.01][i]}
            onChange={v => update('accent', { ...options.accent, [key]: Number(v) })}
          />
        ))}
      </>
    ),
    base: (
      <Slider
        label="基础色"
        minValue={0}
        maxValue={0.02}
        step={0.0005}
        value={options.base}
        onChange={v => update('base', Number(v))}
      />
    ),
    font: choices(Object.keys(fonts), options.font, v => update('font', v as ThemeOptions['font'])),
    radius: (
      <Slider
        label="圆角 (px)"
        minValue={0}
        maxValue={16}
        value={options.radius}
        onChange={v => update('radius', Number(v))}
      />
    ),
    field: (
      <Slider
        label="表单圆角 (px)"
        minValue={0}
        maxValue={32}
        value={options.field}
        onChange={v => update('field', Number(v))}
      />
    )
  }
  function control(title: string, value: ReactNode, content: ReactNode) {
    const body = <div className="theme-control-body">{content}</div>
    if (mobile)
      return (
        <section key={title}>
          <h3>{title}</h3>
          {body}
        </section>
      )
    const key = title === '基础色' ? 'base' : 'accent'
    const range = title === '强调色' || title === '基础色'
    return (
      <div className="toolbar-field" key={title}>
        <span className="toolbar-label">
          {title}
          {range && <Icon name="circle-info" />}
        </span>
        <div className="toolbar-input">
          {range && (
            <input
              type="range"
              aria-label={title + '滑杆'}
              className="color-range"
              min={0}
              max={key === 'accent' ? 360 : 0.02}
              step={key === 'accent' ? 1 : 0.0005}
              value={key === 'accent' ? options.accent.hue : options.base}
              style={{
                background:
                  key === 'accent'
                    ? 'linear-gradient(to right,' +
                      Array.from(
                        { length: 16 },
                        (_, i) =>
                          'oklch(' +
                          options.accent.lightness +
                          ' ' +
                          options.accent.chroma +
                          ' ' +
                          (((i + 1) * 24) % 360) +
                          ')'
                      ).join(',') +
                      ')'
                    : 'linear-gradient(90deg,#aaa,oklch(70% 0.06 ' + options.accent.hue + '))'
              }}
              onChange={e =>
                key === 'accent'
                  ? update('accent', { ...options.accent, hue: e.target.valueAsNumber })
                  : update('base', e.target.valueAsNumber)
              }
            />
          )}
          <Popover title={title} placement="top" content={body}>
            <Button
              className={range ? 'color-picker-trigger' : 'toolbar-select'}
              variant="secondary"
              aria-label={title}
            >
              {range ? (
                <span className={key === 'accent' ? 'color-wheel' : 'base-menu'}>{key === 'base' ? '⌄' : ''}</span>
              ) : (
                <>
                  {value}
                  <Icon name="chevrons-expand-vertical" />
                </>
              )}
            </Button>
          </Popover>
        </div>
      </div>
    )
  }
  const radiusValue = (n: number) =>
    ({ 0: '—　无', 2: 'XS　超小', 4: 'S　小', 8: 'M　中', 12: 'L　大', 16: 'XL　超大' })[n] || n + ' px'
  const values = {
    accent: <i className="theme-dot" style={{ background: hex }} />,
    base: options.base.toFixed(4),
    font: (
      <>
        <Icon name="font-case" />
        {options.font === '默认' ? 'Inter' : options.font}
      </>
    ),
    radius: radiusValue(options.radius),
    field: radiusValue(options.field),
    vibrant: ''
  }
  const lock = (key: Key) => (
    <Button
      size="small"
      variant="ghost"
      aria-label={labels[key] + (locks.has(key) ? '：解锁数值' : '：锁定数值')}
      aria-pressed={locks.has(key)}
      onPress={() => toggle(key)}
    >
      {locks.has(key) ? '解锁数值' : '锁定数值'}
    </Button>
  )
  return (
    <>
      {optionKeys
        .filter(k => k !== 'vibrant')
        .map(k =>
          control(
            labels[k],
            values[k],
            <>
              {controls[k]}
              {lock(k)}
            </>
          )
        )}
      {control(
        '主题',
        <>
          <i className="theme-dot" style={{ background: hex }} />
          {name === '默认' ? 'Default' : name}
        </>,
        <>
          {choices(Object.keys(presets), name, v => apply(presets[v]))}
          <Switch label="鲜艳调色板" checked={options.vibrant} onChange={v => update('vibrant', v)} />
          {lock('vibrant')}
        </>
      )}
    </>
  )
}
