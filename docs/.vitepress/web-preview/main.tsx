import * as React from 'react'
import * as jsx from 'react/jsx-runtime'
import { createRoot } from 'react-dom/client'
import * as Lego from '@lego/ui-web'
import * as Router from 'react-router'
import { Archive, ArrowDownToLine, File, Folder, Pencil, TrashBin } from '@gravity-ui/icons'
import '@lego/styles/web.css'
import '@lego/ui-web/components.css'
import './preview.scss'
import { LivePreview } from '../theme/LivePreview.tsx'

const modules = {
  react: React,
  'react/jsx-runtime': jsx,
  '@lego/ui-web': Lego,
  'react-router': Router,
  '@gravity-ui/icons': { Archive, ArrowDownToLine, File, Folder, Pencil, TrashBin }
}

function setTheme(dark: boolean) {
  document.documentElement.classList.toggle('dark', dark)
}
createRoot(document.getElementById('root')!).render(<LivePreview modules={modules} onTheme={setTheme} />)
