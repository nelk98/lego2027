import { Button as HeroButton, type ButtonProps as HeroButtonProps } from '@heroui/react/button'
import type { ReactNode } from 'react'
import { type ControlConfig, heroSize, useControlConfig } from '../config-provider/context.ts'

export interface ButtonProps
  extends ControlConfig,
    Pick<HeroButtonProps, 'onPress' | 'type' | 'slot' | 'variant' | 'aria-label'> {
  children?: ReactNode
  /** 加载期间屏蔽重复提交，并向辅助技术报告忙碌状态。 */
  loading?: boolean
}

export function Button({ children, loading, disabled, size, ...props }: ButtonProps) {
  const config = useControlConfig({ disabled, size })
  return (
    <HeroButton
      {...props}
      className="lego-button"
      data-size={config.size}
      size={heroSize[config.size]}
      isDisabled={config.disabled || loading}
      aria-busy={loading || undefined}
    >
      {loading && <span className="lego-button-spinner" aria-hidden="true" />}
      {children}
    </HeroButton>
  )
}
