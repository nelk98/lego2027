import type { PropsWithChildren } from 'react'
import 'uno.css'
import '@lego/styles/mobile.css'
import '@lego/ui-mobile/style.css'
import './app.scss'

export default function App({ children }: PropsWithChildren) {
  return <>{children}</>
}
