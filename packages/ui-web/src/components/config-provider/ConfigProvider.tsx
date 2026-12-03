import type { PropsWithChildren } from 'react'
import { ControlContext, type ControlConfig, useControlConfig } from './context.ts'

export type ConfigProviderProps = PropsWithChildren<ControlConfig>

export function ConfigProvider({ children, ...overrides }: ConfigProviderProps) {
  return <ControlContext.Provider value={useControlConfig(overrides)}>{children}</ControlContext.Provider>
}
