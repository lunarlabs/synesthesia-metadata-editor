import { contextBridge, ipcRenderer } from 'electron';

contextBridge.exposeInMainWorld('electronAPI', {
  openFileDialog: () => ipcRenderer.invoke('open-file-dialog'),
  loadTresFile: (filePath: string) => ipcRenderer.invoke('load-tres-file', filePath),
  saveTresFile: (filePath: string, data: any) => ipcRenderer.invoke('save-tres-file', filePath, data)
});
