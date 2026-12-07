import { Meter } from '@lego/ui-web'

export default function Demo() {
  return <Meter label="已用名额" value={6} maxValue={12} style={{ width: '100%' }} />
}
