import { Typography, type TypographyRootProps } from 'heroui-native/text'
export type TextProps = TypographyRootProps
export function Text({ type = 'body', ...props }: TextProps) {
  return <Typography type={type} accessibilityRole={type.startsWith('h') ? 'header' : undefined} {...props} />
}
