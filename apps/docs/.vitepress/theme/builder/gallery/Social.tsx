/*! 改编自 HeroUI v3 1779d14 的中文官网示例。Copyright 2025 NextUI Inc.，Apache-2.0。 */
import { Alert, Avatar, AvatarGroup, Button, Card, Description, InputOTP, Label, Link, Switch } from '@heroui/react'
import { Icon } from '../Icon.tsx'
import { useState } from 'react'
const copy = {
  alert: {
    title: '您还剩 2 次额度',
    description: '升级到付费计划获取更多额度',
    action: '升级'
  },
  allowNotifications: {
    label: '允许通知',
    description: '接收来自 HeroUI 的推送通知'
  },
  buttons: {
    clickMe: '点击我'
  },
  inputOtp: {
    label: '验证账户',
    description: '我们已向 a****@gmail.com 发送验证码',
    didntReceive: '没有收到验证码？',
    resend: '重新发送'
  },
  xProfile: {
    bio: '构建网页与移动端 UI 的未来。',
    bioSuffix: '(YC S24)',
    confettiLabel: '彩带',
    following: '正在关注',
    followers: '关注者'
  }
}
const avatars = [
  {
    image: 'https://heroui-assets.nyc3.cdn.digitaloceanspaces.com/avatars/blue.jpg',
    name: 'Blue'
  },
  {
    image: 'https://heroui-assets.nyc3.cdn.digitaloceanspaces.com/avatars/green.jpg',
    name: 'Green'
  },
  {
    image: 'https://heroui-assets.nyc3.cdn.digitaloceanspaces.com/avatars/purple.jpg',
    name: 'Purple'
  },
  {
    image: 'https://heroui-assets.nyc3.cdn.digitaloceanspaces.com/avatars/orange.jpg',
    name: 'Orange'
  },
  {
    image: 'https://heroui-assets.nyc3.cdn.digitaloceanspaces.com/avatars/red.jpg',
    name: 'red'
  },
  {
    image: 'https://heroui-assets.nyc3.cdn.digitaloceanspaces.com/avatars/blue.jpg',
    name: 'Blue'
  },
  {
    image: 'https://heroui-assets.nyc3.cdn.digitaloceanspaces.com/avatars/black.jpg',
    name: 'Black'
  }
]

export function AvatarGroupDemo() {
  return (
    <div className="flex w-full justify-center">
      <AvatarGroup max={5}>
        {avatars.map((item, index) => (
          <Avatar key={`${item.name}-${index}`}>
            <Avatar.Image alt={item.name} src={item.image} />
            <Avatar.Fallback>
              {item.name
                .split(' ')
                .map(n => n[0])
                .join('')}
            </Avatar.Fallback>
          </Avatar>
        ))}
      </AvatarGroup>
    </div>
  )
}

export function InputOTPDemo() {
  const t = copy.inputOtp
  // HERO - 4320 - easter egg
  const [value, setValue] = useState('4320')

  return (
    <div className="flex w-full justify-center">
      <div className="flex w-[280px] flex-col items-start justify-center gap-2">
        <div className="flex flex-col items-start gap-1">
          <Label>{t.label}</Label>
          <p className="text-sm text-muted">{t.description}</p>
        </div>
        <InputOTP maxLength={6} value={value} onChange={setValue}>
          <InputOTP.Group>
            <InputOTP.Slot index={0} />
            <InputOTP.Slot index={1} />
            <InputOTP.Slot index={2} />
          </InputOTP.Group>
          <InputOTP.Separator />
          <InputOTP.Group>
            <InputOTP.Slot index={3} />
            <InputOTP.Slot index={4} />
            <InputOTP.Slot index={5} />
          </InputOTP.Group>
        </InputOTP>
        <div className="flex items-center gap-[5px] px-1 pt-1">
          <p className="text-sm text-muted">{t.didntReceive}</p>
          <Link className="text-foreground">{t.resend}</Link>
        </div>
      </div>
    </div>
  )
}

export const ButtonsDemo = () => {
  const label = copy.buttons.clickMe

  return (
    <div className="grid grid-cols-3 gap-x-3 gap-y-2">
      <Button size="sm">{label}</Button>
      <Button size="sm" variant="secondary">
        {label}
      </Button>
      <Button size="sm" variant="tertiary">
        {label}
      </Button>
      <Button size="sm" variant="danger">
        {label}
      </Button>
      <Button size="sm" variant="danger-soft">
        {label}
      </Button>
      <Button size="sm" variant="ghost">
        {label}
      </Button>
    </div>
  )
}

export function XProfileDemo() {
  const t = copy.xProfile

  return (
    <Card className="w-full items-start justify-center xl:w-[400px]">
      <Card.Header className="items-top w-full flex-row justify-between">
        <div className="flex items-center gap-3">
          <Avatar size="sm">
            <Avatar.Image
              alt="HeroUI"
              src="https://heroui-assets.nyc3.cdn.digitaloceanspaces.com/docs/heroui_isotipo.png"
            />
            <Avatar.Fallback>H</Avatar.Fallback>
          </Avatar>
          <div className="flex h-full flex-col items-start justify-center">
            <div className="flex items-center gap-0.5">
              <span className="text-sm leading-4 font-semibold">HeroUI</span>
              <Icon name="seal-check" className="size-[18px] text-warning" />
            </div>
            <span className="text-sm tracking-tight text-muted">@hero_ui</span>
          </div>
        </div>
      </Card.Header>
      <Card.Content className="flex-row text-start">
        <p className="ps-px text-sm font-medium">
          {t.bio}&nbsp;
          <br />
          <span aria-label={t.confettiLabel} role="img">
            🚀
          </span>
          &nbsp;{t.bioSuffix}&nbsp;
        </p>
      </Card.Content>
      <Card.Footer className="gap-2">
        <div className="flex gap-1">
          <p className="text-sm font-semibold">4</p>
          <p className="text-sm text-muted">{t.following}</p>
        </div>
        <div className="flex gap-1">
          <p className="text-sm font-semibold">97.1K</p>
          <p className="text-sm text-muted">{t.followers}</p>
        </div>
      </Card.Footer>
    </Card>
  )
}

export function AlertDemo() {
  const t = copy.alert

  return (
    <Alert className="w-full items-center xl:w-[400px]">
      <Alert.Indicator />
      <Alert.Content className="text-start">
        <Alert.Title className="leading-5">{t.title}</Alert.Title>
        <Alert.Description className="text-xs">{t.description}</Alert.Description>
      </Alert.Content>
      <Button variant="tertiary">{t.action}</Button>
    </Alert>
  )
}

export function AllowNotificationsDemo() {
  const t = copy.allowNotifications

  return (
    <div className="flex w-full justify-center">
      <Switch defaultSelected>
        <div className="flex gap-8 p-4">
          <div className="-mt-0.5 flex flex-col justify-start gap-1">
            <Label className="w-fit text-sm font-medium">{t.label}</Label>
            <Description>{t.description}</Description>
          </div>
          <Switch.Control>
            <Switch.Thumb />
          </Switch.Control>
        </div>
      </Switch>
    </div>
  )
}
