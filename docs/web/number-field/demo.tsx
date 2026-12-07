import { NumberField } from '@lego/ui-web'

export default function Demo() {
  return <NumberField label="数量" defaultValue={2} minValue={0} maxValue={10} />
}
