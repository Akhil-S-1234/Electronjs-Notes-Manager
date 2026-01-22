import { app, BrowserWindow, ipcMain} from 'electron'; 
import path from 'path';
import fs from 'fs';

const notesPath = path.join(app.getPath('userData'), 'notes.json');

function ensureNotesFile() {
  if(!fs.existsSync(notesPath)) {
    fs.writeFileSync(notesPath, JSON.stringify([]));
  }
}

ipcMain.handle('notes-load', async () => {
  ensureNotesFile()
  const data = fs.readFileSync(notesPath, 'utf-8')
  console.log(notesPath)
  return JSON.parse(data || '[]')
})

ipcMain.handle('notes-save', async (event, note) => {
  ensureNotesFile()
  const data = fs.readFileSync(notesPath, 'utf-8')
  const notes = JSON.parse(data || '[]')

  notes.push(note)

  fs.writeFileSync(notesPath, JSON.stringify(notes, null, 2))
  return notes
})


function createWindow() {
  const win = new BrowserWindow({
    width: 900,
    height: 700,
    webPreferences: {
      preload: path.join(__dirname, '../preload/index.js'),
      contextIsolation: true,
    },
  })

  win.loadURL('http://localhost:5173'); 

  win.webContents.openDevTools();
}


app.whenReady().then(() => {
  createWindow();

  app.on('activate', () => {
    if (BrowserWindow.getAllWindows().length === 0) {
      createWindow();
    }
  });
})

app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') {
    app.quit();
  }
})

