import { useState } from 'react'

/** 受控时仅通知调用方；非受控时组件保存初始值及后续交互结果。 */
export function useFieldValue<T>(value: T | undefined, defaultValue: T, onChange?: (next: T) => void) {
  const [local, setLocal] = useState(defaultValue)
  return [
    value ?? local,
    (next: T) => {
      if (value === undefined) setLocal(next)
      onChange?.(next)
    }
  ] as const
}
