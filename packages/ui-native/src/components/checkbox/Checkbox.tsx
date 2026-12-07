import { ControlField, type ControlFieldProps } from '../control-field/ControlField.tsx'
export type CheckboxProps = Omit<ControlFieldProps, 'variant'>
export function Checkbox(props: CheckboxProps) {
  return <ControlField {...props} variant="checkbox" />
}
