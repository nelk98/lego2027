/*! 改编自 HeroUI v3 1779d14 的中文官网示例。Copyright 2025 NextUI Inc.，Apache-2.0。 */
import {
  TextfieldDemo,
  SelectDemo,
  UIComponentsDemo,
  SliderDemo,
  TabsDemo1,
  TabsDemo2,
  ListBoxDemo
} from './Fields.tsx'
import {
  AvatarGroupDemo,
  InputOTPDemo,
  ButtonsDemo,
  XProfileDemo,
  AlertDemo,
  AllowNotificationsDemo
} from './Social.tsx'
import { LoginDemo, SubtleCardsDemo, AlertDialogDemo } from './Cards.tsx'
export function Gallery() {
  return (
    <div className="mx-auto grid w-fit grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-[auto_auto_auto]">
      {/* Left */}
      <div className="order-2 flex max-w-[360px] flex-col items-center gap-10 md:order-1">
        <TextfieldDemo />
        <SelectDemo />
        <UIComponentsDemo />
        <SliderDemo />
        <TabsDemo1 />
        <TabsDemo2 />
        <ListBoxDemo />
      </div>
      {/* Center */}
      <div className="order-1 flex max-w-[360px] flex-col items-center gap-10 md:order-2">
        <AvatarGroupDemo />
        <InputOTPDemo />
        <ButtonsDemo />
        <XProfileDemo />
        <AlertDemo />
        <AllowNotificationsDemo />
      </div>
      {/* Right */}
      <div className="order-3 col-span-1 grid grid-cols-1 grid-rows-2 justify-items-center gap-5 self-start md:col-span-2 md:grid-cols-2 md:grid-rows-[auto_auto] lg:col-span-1 lg:max-w-[360px] lg:grid-cols-1">
        <div className="row-span-2">
          <LoginDemo />
        </div>
        <div className="align-self-start w-full">
          <SubtleCardsDemo />
        </div>
        <AlertDialogDemo />
      </div>
    </div>
  )
}
