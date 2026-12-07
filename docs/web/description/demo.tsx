import { Description, Input, Label, TextField } from '@lego/ui-web'

export default function Demo() {
  return (
    <TextField>
      <Label>简介</Label>
      <Input maxLength={40} />
      <Description>最多 40 个字符</Description>
    </TextField>
  )
}
