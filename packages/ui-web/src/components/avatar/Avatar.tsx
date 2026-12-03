import { Avatar as Hero, type AvatarProps as NativeProps } from '@heroui/react/avatar'
import type { ReactNode } from 'react'

export type AvatarProps = Omit<NativeProps, 'children' | 'src' | 'alt' | 'fallback'> & {
  children?: NativeProps['children']
  src?: string
  alt?: string
  fallback?: ReactNode
}

function Root(props: AvatarProps) {
  const { src, alt, fallback, children, ...rest } = props
  if (src == null && fallback == null) return <Hero {...rest}>{children}</Hero>
  return (
    <Hero {...rest}>
      {src && <Hero.Image src={src} alt={alt ?? ''} />}
      <Hero.Fallback>{fallback ?? children ?? alt?.slice(0, 1)}</Hero.Fallback>
    </Hero>
  )
}

export const Avatar: typeof Root & Pick<typeof Hero, keyof typeof Hero> = Object.assign(Root, Hero)
