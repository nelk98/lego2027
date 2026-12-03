import { createElement, type ComponentType } from 'react'
import { createRoot } from 'react-dom/client'
import '@lego/styles/web.css'
import '@lego/ui-web/components.css'

export function mount(host: HTMLElement, demo: ComponentType) {
  const root = createRoot(host)
  root.render(createElement(demo))
  return () => root.unmount()
}
