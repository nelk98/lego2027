import type { PropsWithChildren } from 'react'
import { ControlContext, type ControlConfig, useControlConfig } from './context.ts'

export function ConfigProvider({ children, ...overrides }: PropsWithChildren<ControlConfig>) {
  return <ControlContext.Provider value={useControlConfig(overrides)}>{children}</ControlContext.Provider>
}
