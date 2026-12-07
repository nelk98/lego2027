import { createElement, type ComponentType } from 'react'
import { createRoot } from 'react-dom/client'
import { Playground } from './Playground.tsx'
import type { Changes } from '../controls.ts'
import '@lego/ui-web/components.css'

export function mount(
  host: HTMLElement,
  Demo: ComponentType,
  name: string | undefined,
  onChange: (changes: Changes) => void
) {
  const root = createRoot(host)
  root.render(createElement(Playground, { Demo, name, onChange }))
  return () => root.unmount()
}
