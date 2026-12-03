const host = '127.0.0.1'
const port = 4318
module.exports = {
  host,
  port,
  origin: `http://${host}:${port}`,
  healthPath: '/__lego_web_dev__',
  healthResponse: '@lego/web vite source server'
}
