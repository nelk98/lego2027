import { useWindowDimensions } from 'react-native'
import { ScrollShadow, Text } from '@lego/ui-native'
const sections = [
  [
    'Consectetur Adipiscing Elit',
    'Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.'
  ],
  [
    'Sed Ut Perspiciatis',
    'Sed ut perspiciatis unde omnis iste natus error sit voluptatem accusantium doloremque laudantium, totam rem aperiam, eaque ipsa quae ab illo inventore veritatis et quasi architecto beatae vitae dicta sunt explicabo.'
  ],
  [
    'At Vero Eos Et Accusamus',
    'At vero eos et accusamus et iusto odio dignissimos ducimus qui blanditiis praesentium voluptatum deleniti atque corrupti quos dolores et quas molestias excepturi sint occaecati cupiditate non provident.'
  ]
]
export default function ScrollShadowDemo() {
  const { height } = useWindowDimensions()
  return (
    <ScrollShadow
      showsVerticalScrollIndicator={false}
      size={height * 0.1}
      containerStyle={{ height: height * 0.6, paddingHorizontal: 12 }}
    >
      <Text type="h2" weight="bold" style={{ marginBottom: 24 }}>
        Lorem Ipsum Dolor Sit Amet
      </Text>
      {sections.map(([title, body], i) => (
        <Text key={title} style={{ marginBottom: 16, lineHeight: 24 }}>
          <Text type={i === 0 ? 'h3' : i === 1 ? 'h4' : 'h5'}>
            {title}
            {'\n\n'}
          </Text>
          {body}
        </Text>
      ))}
    </ScrollShadow>
  )
}
