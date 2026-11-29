'use strict'

const { contextBridge, ipcRenderer } = require('electron')

contextBridge.exposeInMainWorld('financeData', {
  read: () => ipcRenderer.sendSync('finance:load'),
  write: value => ipcRenderer.sendSync('finance:save', value)
})
