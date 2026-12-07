import { ControlField, type ControlFieldProps } from '../control-field/ControlField.tsx'
export type RadioProps = Omit<ControlFieldProps, 'variant'>
export function Radio(props: RadioProps) {
  return <ControlField {...props} variant="radio" />
}
