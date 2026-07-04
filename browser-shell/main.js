const { app, BrowserWindow, session } = require('electron')
const path = require('path')

// 独立数据目录，与用户默认浏览器完全隔离
// 数据存储在: %APPDATA%/browser-shell/user-data
const userDataPath = path.join(app.getPath('appData'), 'browser-shell', 'user-data')
app.setPath('userData', userDataPath)

let mainWindow

function createWindow() {
  mainWindow = new BrowserWindow({
    width: 1280,
    height: 800,
    minWidth: 800,
    minHeight: 600,
    webPreferences: {
      // 保持 session 持久化，IndexedDB/localStorage/Cookie 都会保存
      partition: 'persist:browsershell',
      contextIsolation: true,
      nodeIntegration: false,
    },
    // 先去掉所有浏览器 UI 装饰，后面可配置
    autoHideMenuBar: true,
  })

  // 默认加载一个占位页面，后续替换为目标网站
  mainWindow.loadFile('index.html')

  // 开发模式下打开 DevTools
  if (process.argv.includes('--dev')) {
    mainWindow.webContents.openDevTools()
  }

  mainWindow.on('closed', () => {
    mainWindow = null
  })
}

app.whenReady().then(createWindow)

app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') {
    app.quit()
  }
})

app.on('activate', () => {
  if (BrowserWindow.getAllWindows().length === 0) {
    createWindow()
  }
})
