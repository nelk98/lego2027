import { Button } from '@lego/ui-web'

export default function Demo() {
  return (
    <>
      <Button icon="＋">新建</Button>
      <Button icon="→" iconPosition="end">
        下一步
      </Button>
      <Button icon="＋" aria-label="新增条目" />
      <Button block variant="secondary">
        占满整行
      </Button>
    </>
  )
}
