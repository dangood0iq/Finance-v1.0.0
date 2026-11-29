'use strict'

const { app, BrowserWindow, ipcMain, session } = require('electron')
const fs = require('node:fs')
const path = require('node:path')
const { pathToFileURL } = require('node:url')

const entry = path.join(__dirname, 'renderer', 'index.html')
const entryURL = pathToFileURL(entry).href
const dataDirectory = path.join(app.getPath('appData'), 'DangoodFinance')
const dataFile = path.join(dataDirectory, 'finance.json')
const pendingFile = path.join(dataDirectory, 'finance.json.tmp')
const maxDataBytes = 20 * 1024 * 1024
let window

app.setPath('userData', dataDirectory)
app.setAppUserModelId('app.dangood.finance')

function loadData() {
  try {
    if (fs.statSync(dataFile).size > maxDataBytes) return { ok: false }
    return { ok: true, value: fs.readFileSync(dataFile, 'utf8') }
  } catch (err) {
    return err.code === 'ENOENT' ? { ok: true, value: null } : { ok: false }
  }
}

function saveData(value) {
  if (typeof value !== 'string' || Buffer.byteLength(value) > maxDataBytes) return false
  try {
    fs.mkdirSync(dataDirectory, { recursive: true })
    fs.writeFileSync(pendingFile, value, { encoding: 'utf8', flush: true })
    fs.renameSync(pendingFile, dataFile)
    return true
  } catch {
    return false
  }
}

function isAppFrame(event) {
  return Boolean(window && event.sender === window.webContents && event.senderFrame?.url === entryURL)
}

function showWindow() {
  window = new BrowserWindow({
    title: 'Dangood Finance',
    width: 1280,
    height: 880,
    minWidth: 380,
    minHeight: 565,
    show: false,
    autoHideMenuBar: true,
    backgroundColor: '#141218',
    webPreferences: {
      preload: path.join(__dirname, 'preload.cjs'),
      contextIsolation: true,
      nodeIntegration: false,
      sandbox: true,
      spellcheck: false
    }
  })

  window.webContents.setWindowOpenHandler(() => ({ action: 'deny' }))
  window.webContents.on('will-navigate', (event, target) => {
    if (target !== entryURL) event.preventDefault()
  })
  window.once('ready-to-show', () => window.show())
  window.on('closed', () => { window = null })
  window.loadFile(entry)
}

if (!app.requestSingleInstanceLock()) {
  app.quit()
} else {
  app.on('second-instance', () => {
    if (!window) return
    if (window.isMinimized()) window.restore()
    window.focus()
  })

  app.whenReady().then(() => {
    session.defaultSession.setPermissionRequestHandler((_webContents, _permission, callback) => callback(false))
    session.defaultSession.webRequest.onBeforeRequest(
      { urls: ['http://*/*', 'https://*/*', 'ws://*/*', 'wss://*/*'] },
      (_details, callback) => callback({ cancel: true })
    )
    session.defaultSession.on('will-download', (_event, item) => {
      item.setSaveDialogOptions({ defaultPath: path.join(app.getPath('downloads'), item.getFilename()) })
    })
    ipcMain.on('finance:load', event => {
      event.returnValue = isAppFrame(event) ? loadData() : { ok: false }
    })
    ipcMain.on('finance:save', (event, value) => {
      event.returnValue = isAppFrame(event) && saveData(value)
    })
    showWindow()
  })

  app.on('window-all-closed', () => app.quit())
}
