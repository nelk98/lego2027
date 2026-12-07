/*! 改编自 HeroUI v3 1779d14 的中文官网示例。Copyright 2025 NextUI Inc.，Apache-2.0。 */
import redAvatar from './red.jpg'
import blueAvatar from './blue.jpg'
import { Avatar, Button, Card, CloseButton, Separator } from '@heroui/react'
import { Icon } from '../Icon.tsx'
import demoOne from './demo1.jpg'
import demoTwo from './demo2.jpg'
const copy = {
  alertDialog: {
    title: '未保存的更改',
    description: '您要保存还是放弃更改？',
    discard: '放弃',
    save: '保存更改'
  },
  login: {
    title: '创建账户',
    trialNote: '开始 7 天免费试用',
    paymentNote: '无需信用卡',
    getStarted: '立即开始',
    or: '或',
    continueWithGoogle: '使用 Google 继续',
    continueWithApple: '使用 Apple 继续'
  },
  subtleCards: {
    indieTitle: 'Indie Hackers',
    indieMembers: '148 位成员',
    indieBy: '由 John 创建',
    aiTitle: 'AI Builders',
    aiMembers: '362 位成员',
    aiBy: '由 Martha 创建'
  }
}
export function LoginDemo() {
  const t = copy.login

  return (
    <Card className="w-[320px] max-w-full items-start justify-center p-5">
      <Card.Header className="flex w-full items-center justify-center gap-2">
        <Avatar>
          <Avatar.Fallback>
            <Icon name="person" />
          </Avatar.Fallback>
        </Avatar>
        <Card.Title>{t.title}</Card.Title>
        <CloseButton className="absolute end-3 top-3" />
      </Card.Header>
      <Card.Content className="w-full gap-2">
        <p className="text-center text-sm font-medium text-balance text-muted">
          {t.trialNote}
          <br />
          {t.paymentNote}
        </p>
        <Button className="w-full">{t.getStarted}</Button>
        <div className="flex w-full items-center gap-2 py-2">
          <Separator className="flex-1" />
          <p className="text-center text-xs font-medium text-muted uppercase">{t.or}</p>
          <Separator className="flex-1" />
        </div>
        <Button className="w-full" variant="tertiary">
          <span className="google-mark" aria-hidden="true">
            G
          </span>
          {t.continueWithGoogle}
        </Button>
        <Button className="w-full" variant="tertiary">
          <Icon name="logo-apple" />
          {t.continueWithApple}
        </Button>
      </Card.Content>
    </Card>
  )
}

export function SubtleCardsDemo() {
  const t = copy.subtleCards

  return (
    <div className="flex w-full flex-row flex-wrap justify-between gap-4">
      <Card className="w-full flex-1">
        <Card.Header>
          <Avatar className="size-[56px] rounded-xl">
            <Avatar.Image alt={t.indieTitle} src={demoOne} />
            <Avatar.Fallback>JK</Avatar.Fallback>
          </Avatar>
        </Card.Header>
        <Card.Content className="items-start">
          <p className="text-sm font-medium">{t.indieTitle}</p>
          <p className="text-sm text-muted">{t.indieMembers}</p>
        </Card.Content>
        <Card.Footer className="items-center gap-2">
          <Avatar className="size-4">
            <Avatar.Image alt="John" src={redAvatar} />
            <Avatar.Fallback>JK</Avatar.Fallback>
          </Avatar>
          <p className="text-xs text-muted">{t.indieBy}</p>
        </Card.Footer>
      </Card>
      <Card className="w-full flex-1">
        <Card.Header>
          <Avatar className="size-[56px] rounded-xl">
            <Avatar.Image alt={t.aiTitle} src={demoTwo} />
            <Avatar.Fallback>J</Avatar.Fallback>
          </Avatar>
        </Card.Header>
        <Card.Content className="items-start">
          <p className="text-sm font-medium">{t.aiTitle}</p>
          <p className="text-sm text-muted">{t.aiMembers}</p>
        </Card.Content>
        <Card.Footer className="items-center gap-2">
          <Avatar className="size-4">
            <Avatar.Image alt="Martha" src={blueAvatar} />
            <Avatar.Fallback>M</Avatar.Fallback>
          </Avatar>
          <p className="text-xs text-muted">{t.aiBy}</p>
        </Card.Footer>
      </Card>
    </div>
  )
}

export function AlertDialogDemo() {
  const t = copy.alertDialog

  return (
    <Card className="h-[208px] w-full items-start justify-center p-5 @min-[1118px]:w-[340px]">
      <Card.Header className="flex w-full items-start justify-center gap-2 px-1">
        <Avatar color="warning" variant="soft">
          <Avatar.Fallback>
            <Icon className="text-lg" name="floppy-disk" />
          </Avatar.Fallback>
        </Avatar>
        <Card.Title>{t.title}</Card.Title>
        <Card.Description>{t.description}</Card.Description>
        <CloseButton className="absolute end-3 top-3" />
      </Card.Header>
      <Card.Footer className="flex w-full items-center gap-2 px-0.5 pt-3">
        <Button className="w-full" variant="tertiary">
          {t.discard}
        </Button>
        <Button className="w-full">{t.save}</Button>
      </Card.Footer>
    </Card>
  )
}
