export default {
  name: 'Lego Native Preview',
  slug: 'lego-native-preview',
  platforms: ['web'],
  web: { bundler: 'metro' },
  experiments: { baseUrl: (process.env.LEGO_DOCS_BASE || '/') + 'native-runtime' }
}
