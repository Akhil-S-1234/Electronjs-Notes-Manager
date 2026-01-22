import { contextBridge, ipcRenderer } from "electron";

contextBridge.exposeInMainWorld('api', {
  loadNotes: () => ipcRenderer.invoke('notes-load'),
  saveNotes: (note: any) => ipcRenderer.invoke('notes-save', note)
})