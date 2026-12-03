export interface Field {
  key: string
  required?: boolean
  validate?: (value: unknown, values: Readonly<Record<string, unknown>>) => string | undefined
}

/** Errors are keys or messages supplied to the host renderer, never localized UI. */
export function validateFields(fields: readonly Field[], values: Readonly<Record<string, unknown>>) {
  const errors: Record<string, string> = Object.create(null)
  for (const field of fields) {
    const value = Object.hasOwn(values, field.key) ? values[field.key] : undefined
    // 数字 0 和布尔值 false 都是有效输入。必填错误优先于字段自己的校验。
    const empty = value === '' || value === undefined || value === null
    const error = field.required && empty ? 'required' : field.validate?.(value, values)
    if (error !== undefined) errors[field.key] = error
  }
  return errors
}
