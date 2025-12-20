import { app, BrowserWindow, screen, Tray, Menu, nativeImage, ipcMain } from 'electron';
import path from 'path';
import { fileURLToPath } from 'url';
import { attach, detach } from 'electron-as-wallpaper';
import store from './store.js'; // 위에서 만든 store import

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// 실행 중인 위젯 윈도우들을 담을 객체
const widgetWindows = {};
let configWin = null;
let tray = null;
let isEditMode = false; // 배치 수정 모드 상태

const gotTheLock = app.requestSingleInstanceLock();
if (!gotTheLock) app.quit();

// URL 로드 헬퍼
const loadAppUrl = (win, query = '') => {
  const baseUrl = process.env.NODE_ENV === 'development'
    ? 'http://localhost:5173'
    : `file://${path.join(__dirname, '../dist/index.html')}`;
  win.loadURL(`${baseUrl}${query}`);
};

// --- 개별 위젯 생성 함수 ---
function createWidgetWindow(type) {
  if (widgetWindows[type]) return; // 이미 켜져있으면 패스

  const config = store.get(`widgets.${type}`);
  
  // 윈도우 생성
  const win = new BrowserWindow({
    width: config.width,
    height: config.height,
    x: config.x,
    y: config.y,
    type: 'desktop',
    frame: false,       // 초기엔 프레임 없음
    transparent: true,
    resizable: false,   // 초기엔 리사이즈 불가
    skipTaskbar: true,
    hasShadow: false,
    webPreferences: {
      nodeIntegration: true,
      contextIsolation: false,
    },
  });

  // 해당 위젯 타입으로 React 라우팅 (?widget=timetable 등)
  loadAppUrl(win, `?widget=${type}`);

  // 준비되면 바탕화면에 부착 (EditMode가 아닐 때만)
  win.once('ready-to-show', () => {
    if (!isEditMode) {
      try {
        attach(win, { transparent: true, forwardMouseInput: true });
      } catch (e) { console.error(e); }
    }
    win.show();
  });

  // 위치/크기 변경 시 저장 (EditMode일 때 발생)
  win.on('resize', () => saveWidgetBounds(type, win));
  win.on('move', () => saveWidgetBounds(type, win));

  // 닫힐 때 목록에서 제거
  win.on('closed', () => {
    delete widgetWindows[type];
  });

  widgetWindows[type] = win;
}

// 위젯 좌표/크기 저장 함수
function saveWidgetBounds(type, win) {
  const bounds = win.getBounds();
  store.set(`widgets.${type}`, {
    ...store.get(`widgets.${type}`),
    x: bounds.x,
    y: bounds.y,
    width: bounds.width,
    height: bounds.height
  });
}

// --- 위젯 닫기 함수 ---
function closeWidgetWindow(type) {
  const win = widgetWindows[type];
  if (win) {
    if (!isEditMode) detach(win); // 떼어내고 닫기
    win.close();
  }
}

// --- 배치 수정 모드 토글 (핵심 기능) ---
function toggleEditMode(enable) {
  isEditMode = enable;
  
  Object.keys(widgetWindows).forEach(type => {
    const win = widgetWindows[type];
    if (!win) return;

    if (enable) {
      // [수정 모드 ON] 바탕화면에서 분리, 일반 창으로 전환 (이동/크기조절 가능)
      detach(win);
      win.setResizable(true);
      win.setMovable(true);
      win.setSkipTaskbar(false); // 작업표시줄에 보이게 할지 선택
      win.setIgnoreMouseEvents(false);
      // 시각적으로 수정 모드임을 알리기 위해 프레임이나 배경을 React에서 처리하도록 신호 보냄
      win.webContents.send('edit-mode-changed', true);
    } else {
      // [수정 모드 OFF] 다시 바탕화면에 부착, 고정
      win.setResizable(false);
      win.setMovable(false);
      win.setSkipTaskbar(true);
      try {
        attach(win, { transparent: true, forwardMouseInput: true });
      } catch(e) {}
      win.webContents.send('edit-mode-changed', false);
    }
  });
}

// --- 설정 윈도우 ---
function createConfigWindow() {
  if (configWin) {
    configWin.focus();
    return;
  }
  configWin = new BrowserWindow({
    width: 800, height: 600,
    title: "위젯 설정",
    webPreferences: { nodeIntegration: true, contextIsolation: false }
  });
  loadAppUrl(configWin, '?mode=config');
  configWin.on('closed', () => configWin = null);
}

// --- 초기화 및 IPC 통신 ---
app.whenReady().then(() => {
  // 1. 저장된 설정에 따라 켜져야 할 위젯들 모두 실행
  const widgets = store.get('widgets');
  Object.keys(widgets).forEach(type => {
    if (widgets[type].enabled) {
      createWidgetWindow(type);
    }
  });

  // 2. 앱 실행 시 설정창 띄우기 (요청사항)
  createConfigWindow();

  // 3. 트레이 생성
  createTray();
});

// IPC: 설정창에서 위젯 켜고 끄기 요청
ipcMain.on('toggle-widget', (event, { type, enabled }) => {
  store.set(`widgets.${type}.enabled`, enabled);
  if (enabled) createWidgetWindow(type);
  else closeWidgetWindow(type);
});

// IPC: 배치 수정 모드 변경 요청
ipcMain.on('set-edit-mode', (event, isEditing) => {
  toggleEditMode(isEditing);
});

// 앱 종료 처리
app.on('before-quit', () => {
  Object.values(widgetWindows).forEach(win => detach(win));
});
/**
 * 트레이 아이콘 생성
 */
function createTray() {
  // 아이콘 경로 처리 (개발 vs 배포)
  let iconPath;
  if (app.isPackaged) {
    iconPath = path.join(process.resourcesPath, 'public/icon.png');
  } else {
    iconPath = path.join(__dirname, '../public/icon.png');
  }

  // 아이콘 로드 시도
  const icon = nativeImage.createFromPath(iconPath);
  if (icon.isEmpty()) {
    console.warn("Tray icon not found at:", iconPath);
  }

  tray = new Tray(icon);
  tray.setToolTip('Midnight Draft Widget');

  const contextMenu = Menu.buildFromTemplate([
    { 
      label: '설정 열기', 
      click: () => createConfigWindow() 
    },
    { 
      label: '위젯 새로고침', 
      click: () => {
        if (widgetWin) {
          widgetWin.reload();
          // 혹시 detach 된 상태일 수 있으므로 안전하게 다시 attach 시도 가능
          try {
             attach(widgetWin, { transparent: true, forwardMouseInput: true });
          } catch(e) { /* 이미 붙어있으면 무시 */ }
        }
      } 
    },
    { type: 'separator' },
    { 
      label: '종료', 
      click: () => {
        // 종료 전 명시적으로 detach 호출
        if (widgetWin) detach(widgetWin);
        app.quit();
      } 
    }
  ]);

  tray.setContextMenu(contextMenu);
  
  // 트레이 더블 클릭 시 설정창 오픈
  tray.on('double-click', () => createConfigWindow());
}

// --- App Lifecycle ---

app.whenReady().then(() => {
  createWidgetWindow();
  createTray();
});

// 모든 창이 닫혀도 앱을 종료하지 않음 (트레이에 상주)
app.on('window-all-closed', (e) => {
  e.preventDefault();
});

// 앱 종료 직전 처리
app.on('before-quit', () => {
  if (widgetWin) {
    detach(widgetWin); // 바탕화면에서 분리
  }
});