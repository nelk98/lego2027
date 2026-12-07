import { Separator as NativeSeparator, type SeparatorProps as NativeSeparatorProps } from 'heroui-native/separator'
export type SeparatorProps = NativeSeparatorProps
export function Separator({ thickness, ...props }: SeparatorProps) {
  return (
    <NativeSeparator
      accessible={false}
      {...props}
      thickness={thickness === undefined ? undefined : Math.max(0, thickness)}
    />
  )
}
