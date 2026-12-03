import { Button as HeroButton, type ButtonProps as HeroButtonProps } from '@heroui/react/button'
import type { ReactNode } from 'react'
import { type ControlConfig, heroSize, useControlConfig } from '../config-provider/context.ts'

export interface ButtonProps
  extends ControlConfig,
    Omit<HeroButtonProps, 'size' | 'children' | 'isDisabled' | 'className'> {
  children?: ReactNode
  className?: string
  /** 加载期间屏蔽重复提交，并用加载指示替换图标。 */
  loading?: boolean
  icon?: ReactNode
  iconPosition?: 'start' | 'end'
  /** 占满父容器宽度。 */
  block?: boolean
}

export function Button({
  children,
  loading,
  disabled,
  size,
  icon,
  iconPosition = 'start',
  block,
  className,
  ...props
}: ButtonProps) {
  const config = useControlConfig({ disabled, size })
  const decoration = loading ? (
    <span className="lego-button-spinner" aria-hidden="true" />
  ) : icon != null ? (
    <span aria-hidden="true">{icon}</span>
  ) : null
  return (
    <HeroButton
      {...props}
      className={['lego-button', className].filter(Boolean).join(' ')}
      fullWidth={block ?? props.fullWidth}
      isIconOnly={props.isIconOnly ?? (children == null && decoration != null)}
      data-size={config.size}
      size={heroSize[config.size]}
      isDisabled={config.disabled || loading}
      aria-busy={loading || undefined}
    >
      {iconPosition === 'start' && decoration}
      {children}
      {iconPosition === 'end' && decoration}
    </HeroButton>
  )
}
