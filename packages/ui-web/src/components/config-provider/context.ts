import { createContext, useContext } from 'react'

export type ControlSize = 'small' | 'medium' | 'large'
export interface ControlConfig {
  disabled?: boolean
  size?: ControlSize
}
export const ControlContext = createContext<ControlConfig>({})

/** 显式传入 false 可覆盖父级禁用状态，多层 Provider 遵循同一优先级。 */
export function useControlConfig(props: ControlConfig) {
  const parent = useContext(ControlContext)
  return { disabled: props.disabled ?? parent.disabled ?? false, size: props.size ?? parent.size ?? 'medium' }
}

export const heroSize = { small: 'sm', medium: 'md', large: 'lg' } as const
