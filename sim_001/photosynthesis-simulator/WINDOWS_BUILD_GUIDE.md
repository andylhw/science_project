# 🪟 Windows 실행 프로그램 만들기 가이드

광합성 시뮬레이터를 Windows에서 실행 가능한 .exe 파일로 만드는 방법입니다.

---

## 📋 목차

1. [방법 1: Electron (추천)](#방법-1-electron-추천)
2. [방법 2: Tauri (가볍고 빠름)](#방법-2-tauri-가볍고-빠름)
3. [방법 3: 간단한 배포 (웹 서버)](#방법-3-간단한-배포-웹-서버)

---

## 방법 1: Electron (추천)

### 장점
✅ 가장 널리 사용되는 방법
✅ 많은 레퍼런스와 커뮤니티
✅ VS Code, Slack 등이 사용하는 기술
✅ 설치가 쉬움

### 단점
⚠️ 파일 크기가 큼 (약 100-150MB)

---

### 🚀 단계별 설치

#### 1단계: Electron 패키지 설치

```bash
cd /Users/hwawonlee/scienceSimulator/sim_001/photosynthesis-simulator
npm install --save-dev electron electron-builder concurrently wait-on
```

#### 2단계: package.json 수정

기존 `package.json`의 `scripts` 부분에 추가:

```json
{
  "name": "photosynthesis-simulator",
  "version": "1.0.0",
  "main": "electron/main.js",
  "homepage": "./",
  "scripts": {
    "dev": "vite",
    "build": "vite build",
    "preview": "vite preview",
    "electron:dev": "concurrently \"npm run dev\" \"wait-on http://localhost:3000 && electron .\"",
    "electron:build": "npm run build && electron-builder",
    "electron:build-win": "npm run build && electron-builder --win"
  },
  "build": {
    "appId": "com.photosynthesis.simulator",
    "productName": "광합성 시뮬레이터",
    "files": [
      "dist/**/*",
      "electron/**/*"
    ],
    "directories": {
      "output": "release"
    },
    "win": {
      "target": [
        {
          "target": "nsis",
          "arch": ["x64"]
        }
      ],
      "icon": "public/icon.ico"
    },
    "nsis": {
      "oneClick": false,
      "allowToChangeInstallationDirectory": true,
      "createDesktopShortcut": true,
      "createStartMenuShortcut": true
    }
  }
}
```

#### 3단계: Electron 메인 파일 생성

`electron/main.js` 파일 생성:

```javascript
const { app, BrowserWindow } = require('electron')
const path = require('path')

function createWindow() {
  const mainWindow = new BrowserWindow({
    width: 1400,
    height: 900,
    webPreferences: {
      nodeIntegration: false,
      contextIsolation: true
    },
    icon: path.join(__dirname, '../public/icon.png'),
    title: '광합성 시뮬레이터'
  })

  // 개발 모드
  if (process.env.NODE_ENV === 'development') {
    mainWindow.loadURL('http://localhost:3000')
    mainWindow.webContents.openDevTools()
  } else {
    // 프로덕션 모드
    mainWindow.loadFile(path.join(__dirname, '../dist/index.html'))
  }

  // 메뉴바 숨기기 (선택사항)
  // mainWindow.setMenuBarVisibility(false)
}

app.whenReady().then(() => {
  createWindow()

  app.on('activate', function () {
    if (BrowserWindow.getAllWindows().length === 0) createWindow()
  })
})

app.on('window-all-closed', function () {
  if (process.platform !== 'darwin') app.quit()
})
```

#### 4단계: 아이콘 준비 (선택사항)

`public/icon.png` (256x256 픽셀) 또는 `public/icon.ico` 파일 추가

#### 5단계: vite.config.js 수정

```javascript
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  base: './',  // 상대 경로로 변경 (중요!)
  server: {
    port: 3000,
    open: true
  },
  build: {
    outDir: 'dist',
    emptyOutDir: true
  }
})
```

#### 6단계: 개발 모드 테스트

```bash
npm run electron:dev
```

#### 7단계: Windows 실행 파일 빌드

```bash
npm run electron:build-win
```

빌드가 완료되면 `release` 폴더에 설치 프로그램이 생성됩니다:
- `광합성 시뮬레이터 Setup 1.0.0.exe` (설치 프로그램)
- 또는 `광합성 시뮬레이터.exe` (실행 파일)

---

## 방법 2: Tauri (가볍고 빠름)

### 장점
✅ 파일 크기가 작음 (약 10-20MB)
✅ 실행 속도 빠름
✅ Rust 기반으로 안전함

### 단점
⚠️ Rust 설치 필요
⚠️ 설정이 조금 복잡

---

### 🚀 단계별 설치

#### 1단계: Rust 설치

Windows에서 https://www.rust-lang.org/tools/install 에서 Rust 설치

#### 2단계: Tauri CLI 설치

```bash
cd /Users/hwawonlee/scienceSimulator/sim_001/photosynthesis-simulator
npm install --save-dev @tauri-apps/cli
```

#### 3단계: Tauri 초기화

```bash
npx tauri init
```

설정 질문에 답변:
- App name: `광합성 시뮬레이터`
- Window title: `광합성 시뮬레이터`
- Web assets location: `dist`
- Dev server URL: `http://localhost:3000`
- Dev server command: `npm run dev`
- Build command: `npm run build`

#### 4단계: package.json 수정

```json
{
  "scripts": {
    "dev": "vite",
    "build": "vite build",
    "tauri:dev": "tauri dev",
    "tauri:build": "tauri build"
  }
}
```

#### 5단계: 개발 모드 테스트

```bash
npm run tauri:dev
```

#### 6단계: Windows 실행 파일 빌드

```bash
npm run tauri:build
```

빌드 결과는 `src-tauri/target/release` 폴더에 생성됩니다.

---

## 방법 3: 간단한 배포 (웹 서버)

가장 간단한 방법입니다. 웹 브라우저에서 실행하지만, 오프라인에서도 작동합니다.

### 🚀 단계별 설치

#### 1단계: 빌드

```bash
cd /Users/hwawonlee/scienceSimulator/sim_001/photosynthesis-simulator
npm run build
```

#### 2단계: serve 패키지 설치

```bash
npm install -g serve
```

#### 3단계: 배치 파일 생성

`start-simulator.bat` 파일 생성:

```batch
@echo off
echo 광합성 시뮬레이터를 시작합니다...
cd /d "%~dp0"
serve dist -p 3000
pause
```

#### 4단계: 실행

`start-simulator.bat` 더블클릭하면 브라우저가 자동으로 열립니다.

---

## 📊 방법 비교

| 특징 | Electron | Tauri | 웹 서버 |
|------|----------|-------|---------|
| **파일 크기** | 큼 (100-150MB) | 작음 (10-20MB) | 매우 작음 (< 5MB) |
| **설치 난이도** | ⭐⭐ | ⭐⭐⭐⭐ | ⭐ |
| **실행 속도** | 보통 | 빠름 | 빠름 |
| **오프라인** | ✅ | ✅ | ✅ |
| **자동 업데이트** | ✅ | ✅ | ❌ |
| **독립 실행** | ✅ | ✅ | ❌ (브라우저 필요) |

---

## 🎯 추천

### 학교/교육용
→ **Electron** (설치가 쉽고 안정적)

### 개인 사용
→ **웹 서버** (가장 간단)

### 성능 중요
→ **Tauri** (가볍고 빠름)

---

## 🐛 문제 해결

### Electron 빌드 오류

```bash
# 캐시 삭제 후 재시도
rm -rf node_modules dist release
npm install
npm run electron:build-win
```

### 아이콘이 표시 안됨

`public/icon.png` (256x256) 또는 `.ico` 파일 확인

### Windows에서 빌드 안됨

관리자 권한으로 터미널 실행

---

## 📦 배포하기

### 1. 설치 프로그램 공유

`release` 폴더의 `.exe` 파일을 공유

### 2. 자동 업데이트 (Electron)

electron-updater 패키지 사용

### 3. Windows Store 등록

MSIX 패키지로 변환하여 등록 가능

---

## 💡 팁

1. **아이콘 제작**: favicon.io 또는 Canva 사용
2. **서명**: Windows Defender SmartScreen 경고 방지를 위해 코드 서명
3. **최적화**: 불필요한 파일 제외하여 크기 줄이기
4. **테스트**: 다른 Windows PC에서 테스트

---

**궁금한 점이 있으면 언제든 질문하세요! 🚀**

