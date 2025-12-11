import { app, BrowserWindow, screen, Tray, Menu, nativeImage } from 'electron';
import path from 'path';
import { fileURLToPath } from 'url';
// [수정] refresh 제거, attach와 detach만 가져오기
import { attach, detach } from 'electron-as-wallpaper';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// 중복 실행 방지
const gotTheLock = app.requestSingleInstanceLock();
if (!gotTheLock) app.quit();

let win = null;
let tray = null;

// 1. 자동 실행 설정
if (app.isPackaged) {
  app.setLoginItemSettings({
    openAtLogin: true,
    path: app.getPath('exe'),
  });
}

function createWindow() {
  const primaryDisplay = screen.getPrimaryDisplay();
  const { width, height } = primaryDisplay.workAreaSize;

  const widgetWidth = 400;
  const widgetHeight = 600;
  const xPos = width - widgetWidth - 40;
  const yPos = height - widgetHeight - 20;

  win = new BrowserWindow({
    width: widgetWidth,
    height: widgetHeight,
    x: xPos,
    y: yPos,
    type: 'desktop',
    frame: false,
    transparent: true,
    resizable: false,
    skipTaskbar: true,
    hasShadow: false,
    webPreferences: {
      nodeIntegration: true,
      contextIsolation: false,
      devTools: true,
    },
  });

  if (process.env.NODE_ENV === 'development') {
    win.loadURL('http://localhost:5173');
  } else {
    win.loadFile(path.join(__dirname, '../dist/index.html'));
  }

  // 2. 바탕화면 붙이기
  win.once('ready-to-show', () => {
    try {
      attach(win, {
        transparent: true,
        forwardKeyboardInput: false,
        forwardMouseInput: true
      });
      win.show();
      console.log("Attached to wallpaper successfully.");
    } catch (e) {
      console.error("Failed to attach to wallpaper:", e);
      win.show();
    }
  });
}

function createTray() {
  let iconPath;
  if (app.isPackaged) {
    iconPath = path.join(process.resourcesPath, 'public/icon.png');
  } else {
    iconPath = path.join(__dirname, '../public/icon.png');
  }

  let icon = nativeImage.createFromPath(iconPath);
  if (icon.isEmpty()) console.log("Tray icon not found at:", iconPath);

  tray = new Tray(icon);
  tray.setToolTip('Midnight Draft Widget');

  const contextMenu = Menu.buildFromTemplate([
    { 
      label: '새로고침', 
      click: () => {
        if (win) {
          // [수정] refresh() 함수 제거하고 단순히 페이지 리로드만 수행
          win.reload();
          // 혹시 떨어졌을 경우를 대비해 다시 attach 시도
          try {
             attach(win, { transparent: true, forwardMouseInput: true });
          } catch(e) { /* 이미 붙어있으면 에러 무시 */ }
        }
      } 
    },
    { type: 'separator' },
    { label: '종료', click: () => app.quit() }
  ]);

  tray.setContextMenu(contextMenu);
  
  tray.on('double-click', () => {
     if(win) win.webContents.openDevTools({ mode: 'detach' });
  });
}

app.whenReady().then(() => {
  createWindow();
  createTray();
});

// 앱 종료 시 깔끔하게 떨어지도록 처리
app.on('before-quit', () => {
  if (win) {
    detach(win);
  }
});

app.on('window-all-closed', (e) => e.preventDefault());