import { createRoot } from 'react-dom/client'
import '@lego/styles/web.css'
import '@lego/ui-web/components.css'
import { HashRouter } from 'react-router'
import { WorkspaceRoutes } from './workspace.tsx'
import './app.scss'

createRoot(document.getElementById('app')!).render(
  <HashRouter>
    <WorkspaceRoutes />
  </HashRouter>
)
