# ⚡ 빠른 Electron 설정 가이드

5분 안에 Windows 실행 프로그램 만들기!

## 🚀 빠른 시작

### 1단계: 패키지 설치 (1분)

```bash
cd /Users/hwawonlee/scienceSimulator/sim_001/photosynthesis-simulator
npm install --save-dev electron electron-builder concurrently wait-on
```

### 2단계: package.json 수정 (2분)

기존 `package.json` 파일을 열고 다음 부분을 **추가**하세요:

#### 파일 상단에 추가:
```json
{
  "name": "photosynthesis-simulator",
  "version": "1.0.0",
  "main": "electron/main.js",
  "homepage": "./"
}
```

#### scripts 섹션에 추가:
```json
{
  "scripts": {
    "dev": "vite",
    "build": "vite build",
    "preview": "vite preview",
    "electron:dev": "concurrently \"npm run dev\" \"wait-on http://localhost:3000 && electron .\"",
    "electron:build": "npm run build && electron-builder",
    "electron:build-win": "npm run build && electron-builder --win"
  }
}
```

#### 파일 끝에 추가:
```json
{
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
      ]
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

### 3단계: Electron 파일 (이미 생성됨!) ✅

`electron/main.js` 파일이 이미 준비되어 있습니다!

### 4단계: 테스트 (30초)

```bash
npm run electron:dev
```

프로그램 창이 열리는지 확인하세요!

### 5단계: Windows 실행 파일 만들기 (1분)

```bash
npm run electron:build-win
```

완료! `release` 폴더에 설치 프로그램이 생성됩니다.

---

## 📦 결과물

빌드 후 `release` 폴더에서 찾을 수 있습니다:

```
release/
  ├── 광합성 시뮬레이터 Setup 1.0.0.exe  (설치 프로그램)
  └── win-unpacked/
      └── 광합성 시뮬레이터.exe          (실행 파일)
```

---

## 🎯 사용 방법

### 개발 중
```bash
npm run electron:dev
```

### Windows용 빌드
```bash
npm run electron:build-win
```

### 모든 플랫폼 빌드
```bash
npm run electron:build
```

---

## 💡 팁

1. **파일 크기 줄이기**: `node_modules`를 제외하고 배포
2. **아이콘 추가**: `public/icon.ico` 추가
3. **버전 관리**: `package.json`의 `version` 수정

---

## 🐛 문제 해결

### "electron 명령을 찾을 수 없음"
```bash
npm install
```

### 빌드 오류
```bash
rm -rf node_modules dist release
npm install
npm run electron:build-win
```

### 실행 파일이 안 보임
`release/win-unpacked` 폴더 확인

---

## ✨ 완료!

이제 `광합성 시뮬레이터.exe` 파일을 다른 Windows PC에 복사해서 실행할 수 있습니다!

설치 프로그램을 공유하면 더 전문적으로 보입니다.

