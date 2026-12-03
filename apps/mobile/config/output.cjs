// Taro consumes these paths relative to the mobile application root.
function outputBase({ watch = false, release = process.env.LEGO_RELEASE === '1' } = {}) {
  if (watch) return '.cache/dev'
  return release ? 'dist' : '.cache/build'
}

module.exports = { outputBase }
