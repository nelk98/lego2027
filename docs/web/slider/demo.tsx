import { Slider } from '@lego/ui-web'

export default function Demo() {
  return <Slider label="音量" defaultValue={40} step={5} style={{ width: '100%' }} />
}
