const { app, BrowserWindow, Menu, shell, dialog } = require('electron');
const path = require('path');
const fs = require('fs');

const APP_URL = 'https://pocket-planet-luma-7c96.tahsinmert-mutlu.chatgpt.site/';
const LOCAL_INDEX = path.join(__dirname, 'app', 'index.html');
const PARTITION = 'persist:pocket-planet';

app.setName('Pocket Planet');

// Ensure WebGL 2 and hardware GPU acceleration are enabled on macOS.
app.commandLine.appendSwitch('ignore-gpu-blocklist');
app.commandLine.appendSwitch('enable-webgl');
app.commandLine.appendSwitch('enable-gpu-rasterization');
if (process.platform === 'darwin') {
  app.commandLine.appendSwitch('use-angle', 'metal');
}

let mainWindow = null;

function buildMenu() {
  const isMac = process.platform === 'darwin';
  const template = [
    ...(isMac ? [{
      label: app.name,
      submenu: [
        { role: 'about' },
        { type: 'separator' },
        { role: 'services' },
        { type: 'separator' },
        { role: 'hide' },
        { role: 'hideOthers' },
        { role: 'unhide' },
        { type: 'separator' },
        { role: 'quit' }
      ]
    }] : []),
    {
      label: 'File',
      submenu: [
        {
          label: 'Open Save Data Folder',
          click: () => {
            const userDataPath = app.getPath('userData');
            shell.openPath(userDataPath);
          }
        },
        {
          label: 'Check WebGL Support',
          click: async () => {
            if (!mainWindow) return;
            const info = await mainWindow.webContents.executeJavaScript(`(() => {
              const canvas = document.createElement('canvas');
              const gl2 = canvas.getContext('webgl2');
              return {
                webgl2: Boolean(gl2),
                renderer: gl2 ? gl2.getParameter(gl2.RENDERER) : 'Unavailable',
                vendor: gl2 ? gl2.getParameter(gl2.VENDOR) : 'Unavailable',
                storageKeys: Object.keys(localStorage).length
              };
            })()`);
            dialog.showMessageBox(mainWindow, {
              type: 'info',
              title: 'Pocket Planet Diagnostics',
              message: info.webgl2 ? 'WebGL 2 is active' : 'WebGL 2 is unavailable',
              detail: [
                `Renderer: ${info.renderer}`,
                `Vendor: ${info.vendor}`,
                `localStorage keys: ${info.storageKeys}`,
                `Save folder: ${app.getPath('userData')}`
              ].join('\n')
            });
          }
        },
        { type: 'separator' },
        isMac ? { role: 'close' } : { role: 'quit' }
      ]
    },
    { role: 'editMenu' },
    {
      label: 'View',
      submenu: [
        { role: 'reload' },
        { role: 'forceReload' },
        { role: 'toggleDevTools' },
        { type: 'separator' },
        { role: 'resetZoom' },
        { role: 'zoomIn' },
        { role: 'zoomOut' },
        { type: 'separator' },
        { role: 'togglefullscreen' }
      ]
    },
    { role: 'windowMenu' }
  ];

  Menu.setApplicationMenu(Menu.buildFromTemplate(template));
}

function createWindow() {
  mainWindow = new BrowserWindow({
    width: 1280,
    height: 820,
    minWidth: 900,
    minHeight: 600,
    title: 'Pocket Planet',
    backgroundColor: '#0b1426',
    icon: path.join(__dirname, 'assets', 'icon.png'),
    webPreferences: {
      partition: PARTITION,
      contextIsolation: true,
      nodeIntegration: false,
      sandbox: true,
      webgl: true,
      preload: path.join(__dirname, 'preload.js')
    }
  });

  // Open external links in the default macOS browser instead of leaving the app.
  mainWindow.webContents.setWindowOpenHandler(({ url }) => {
    shell.openExternal(url);
    return { action: 'deny' };
  });

  // Load bundled offline files if present, otherwise load the live Pocket Planet web app.
  if (fs.existsSync(LOCAL_INDEX)) {
    mainWindow.loadFile(LOCAL_INDEX);
  } else {
    mainWindow.loadURL(APP_URL);
  }

  mainWindow.webContents.on('did-fail-load', (_event, errorCode, errorDescription, validatedURL) => {
    if (errorCode === -3) return; // Aborted navigation
    mainWindow.loadURL(`data:text/html;charset=utf-8,${encodeURIComponent(`
      <!doctype html>
      <html>
        <head>
          <meta charset="utf-8" />
          <title>Pocket Planet</title>
          <style>
            body {
              margin: 0; height: 100vh; display: grid; place-items: center;
              background: #0b1426; color: #f1f5f9;
              font-family: -apple-system, BlinkMacSystemFont, sans-serif;
            }
            .card { text-align: center; max-width: 420px; padding: 32px; }
            button {
              margin-top: 16px; padding: 10px 20px; border: none; border-radius: 10px;
              background: #f58e36; color: #0b1426; font-weight: 600; cursor: pointer;
            }
          </style>
        </head>
        <body>
          <div class="card">
            <h2>Could not load Pocket Planet</h2>
            <p>${errorDescription} (${errorCode})</p>
            <p style="opacity:0.7;font-size:13px">${validatedURL}</p>
            <button onclick="location.href='${APP_URL}'">Try Again</button>
          </div>
        </body>
      </html>
    `)}`);
  });

  mainWindow.on('closed', () => {
    mainWindow = null;
  });
}

app.whenReady().then(() => {
  buildMenu();
  createWindow();

  app.on('activate', () => {
    if (BrowserWindow.getAllWindows().length === 0) {
      createWindow();
    }
  });
});

app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') {
    app.quit();
  }
});
