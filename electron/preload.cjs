const { contextBridge, ipcRenderer } = require('electron');

contextBridge.exposeInMainWorld('vapor', {
  onNewTab(callback) {
    ipcRenderer.on('new-tab', (_event, url) => callback(url));
  }
});
