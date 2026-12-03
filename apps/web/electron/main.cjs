const { app, BrowserWindow } = require('electron')
const path = require('node:path')
const { origin } = require('./dev-address.cjs')

function openWorkbench() {
  const win = new BrowserWindow({
    width: 1180,
    height: 850,
    webPreferences: { contextIsolation: true, sandbox: true, nodeIntegration: false }
  })
  win.webContents.setWindowOpenHandler(() => ({ action: 'deny' }))
  win.webContents.on('will-navigate', event => event.preventDefault())
  if (!app.isPackaged && !process.argv.includes('--lego-release')) return win.loadURL(origin)
  return win.loadFile(path.join(__dirname, '../dist/index.html'))
}

app.whenReady().then(() => {
  openWorkbench()
  app.on('activate', () => {
    if (!BrowserWindow.getAllWindows().length) openWorkbench()
  })
})
app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') app.quit()
})
