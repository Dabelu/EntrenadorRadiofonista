// Envoltorio de escritorio (Electron): abre el mismo HTML en su propia ventana.
const { app, BrowserWindow, shell, Menu } = require('electron');
const path = require('path');

const TITULO = 'Entrenador Radiofonista';

const fuera = (url) => { if (/^https:\/\//.test(url)) shell.openExternal(url); };

function crea() {
  const win = new BrowserWindow({
    width: 1240,
    height: 880,
    minWidth: 360,
    minHeight: 560,
    title: TITULO,
    backgroundColor: '#1f66ad',
    autoHideMenuBar: true,
    icon: path.join(__dirname, 'build', 'icon.png'),
    webPreferences: { contextIsolation: true, sandbox: true },
  });
  win.loadFile(path.join(__dirname, 'app', 'index.html'));
  // Los enlaces externos se abren en el navegador del sistema, nunca en esta ventana.
  win.webContents.setWindowOpenHandler(({ url }) => { fuera(url); return { action: 'deny' }; });
  win.webContents.on('will-navigate', (e, url) => { if (!url.startsWith('file:')) { e.preventDefault(); fuera(url); } });
}

// En Mac los atajos (Cmd+Q, Cmd+C, Cmd+W) salen del menú. En Windows y Linux no hace falta.
const menuMac = () => Menu.buildFromTemplate([
  { label: TITULO, submenu: [
    { role: 'about', label: `Acerca de ${TITULO}` }, { type: 'separator' },
    { role: 'hide', label: `Ocultar ${TITULO}` }, { role: 'hideOthers', label: 'Ocultar otros' }, { role: 'unhide', label: 'Mostrar todo' }, { type: 'separator' },
    { role: 'quit', label: `Salir de ${TITULO}` },
  ] },
  { label: 'Edición', submenu: [{ role: 'copy', label: 'Copiar' }, { role: 'selectAll', label: 'Seleccionar todo' }] },
  { label: 'Ventana', role: 'windowMenu', submenu: [
    { role: 'minimize', label: 'Minimizar' }, { role: 'zoom', label: 'Zoom' }, { role: 'togglefullscreen', label: 'Pantalla completa' }, { type: 'separator' },
    { role: 'close', label: 'Cerrar' },
  ] },
]);

Menu.setApplicationMenu(process.platform === 'darwin' ? menuMac() : null);
app.whenReady().then(crea);
app.on('window-all-closed', () => app.quit());
