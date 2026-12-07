import { ControlField, type ControlFieldProps } from '../control-field/ControlField.tsx'
export type SwitchProps = Omit<ControlFieldProps, 'variant' | 'indicatorVariant'>
export function Switch(props: SwitchProps) {
  return <ControlField {...props} variant="switch" />
}
