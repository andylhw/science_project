# 🌿 광합성 시뮬레이터

광합성에 영향을 미치는 세 가지 주요 요인(빛, 이산화탄소, 온도)을 조절하여 광합성량을 시뮬레이션하는 웹 애플리케이션입니다.

## 📋 주요 기능

### 1. **왼쪽 패널: 온도계**
- 실시간 온도 표시
- 온도에 따른 색상 변화 (파란색 → 주황색 → 빨간색)
- 온도 상태 표시 (너무 낮음, 낮음, 적정 온도, 높음)

### 2. **중간 패널: 제어 패널**
- **요인 선택 버튼**: 빛, CO₂, 온도 중 그래프에 표시할 요인 선택
- **조절 슬라이더**:
  - ☀️ 빛 세기 (0-100%)
  - 💨 이산화탄소 농도 (0-100%)
  - 🌡️ 온도 (0-40°C)
- 각 요인에 대한 설명 정보 카드

### 3. **오른쪽 패널: 광합성량 분석**
- 💧 현재 기포 수 표시 (0-50개)
- 애니메이션 기포 효과
- 현재 설정값 요약 (빛, CO₂, 온도)
- 📊 상관관계 그래프
  - 로그 곡선 형태의 그래프
  - 선택한 요인과 광합성량의 관계 시각화
  - 현재 값 빨간 점으로 표시

## 🧬 과학적 모델

### 광합성량 계산 알고리즘

```javascript
// 빛 효과 (로그 곡선 → 60% 이상에서 포화)
if (빛 세기 < 60%) {
  빛 효과 = log(빛 세기 + 1) / log(61) × 100
} else {
  빛 효과 = 100 (포화 상태 유지)
}

// CO₂ 효과 (로그 곡선 → 70% 이상에서 포화)
if (CO₂ 농도 < 70%) {
  CO₂ 효과 = log(CO₂ 농도 + 1) / log(71) × 100
} else {
  CO₂ 효과 = 100 (포화 상태 유지)
}

// 온도 효과 (25°C에서 최대, 대칭적인 종 모양)
온도 차이 = |온도 - 25|
온도 효과 = 100 × e^(-(온도차이²)/200)  // 가우스 함수

광합성량 = 빛 효과 × 0.4 + CO₂ 효과 × 0.3 + 온도 효과 × 0.3
기포 수 = 10 + (광합성량 / 100) × 70
```

### 과학적 특징

- **빛**: 로그 곡선으로 증가하다가 60% 이상에서 포화되어 평평하게 유지 (광포화점)
- **CO₂**: 로그 곡선으로 증가하다가 70% 이상에서 포화되어 평평하게 유지 (CO₂ 보상점)
- **온도**: 최적 온도(25°C)에서 최대, 낮거나 높으면 대칭적으로 감소 (종 모양 곡선)
- **기포 수 범위**: 10-80개 (시각적으로 명확한 차이 표현)

### 시각적 특징

- **수조 디자인**: 실제 광합성 실험 수조처럼 표현
- **식물 모델**: 줄기, 잎, 뿌리가 있는 수생 식물
- **빛 효과**: 빛 세기가 증가하면 위에서 아래로 스포트라이트 효과
- **기포 애니메이션**: 식물에서 발생하는 산소 기포가 위로 상승

## 🪟 Windows 실행 프로그램 만들기

Windows에서 실행 가능한 .exe 파일로 만드는 방법:

### 빠른 방법 (5분)

```bash
# 1. Electron 패키지 설치
npm install --save-dev electron electron-builder concurrently wait-on

# 2. 테스트
npm run electron:dev

# 3. Windows 실행 파일 빌드
npm run electron:build-win
```

**결과**: `release` 폴더에 `광합성 시뮬레이터 Setup.exe` 생성!

📚 **상세 가이드**: `WINDOWS_BUILD_GUIDE.md` 또는 `QUICK_ELECTRON_SETUP.md` 참고

---

## 🚀 설치 및 실행

### 1. 패키지 설치

```bash
cd photosynthesis-simulator
npm install
```

### 2. 개발 서버 실행

```bash
npm run dev
```

브라우저에서 자동으로 `http://localhost:3000`이 열립니다.

### 3. 프로덕션 빌드

```bash
npm run build
```

빌드된 파일은 `dist` 폴더에 생성됩니다.

## 📦 배포 방법

### Option 1: Vercel (추천)

1. [Vercel](https://vercel.com)에 가입
2. GitHub 저장소와 연결하거나 아래 명령어 사용:

```bash
# Vercel CLI 설치
npm install -g vercel

# 배포
vercel
```

3. 프롬프트를 따라 설정 완료
4. 자동으로 배포 URL 생성

### Option 2: Netlify

1. [Netlify](https://netlify.com)에 가입
2. "New site from Git" 선택
3. GitHub 저장소 연결
4. 빌드 설정:
   - Build command: `npm run build`
   - Publish directory: `dist`
5. "Deploy site" 클릭

### Option 3: GitHub Pages

1. `vite.config.js`에 base 경로 추가:

```javascript
export default defineConfig({
  plugins: [react()],
  base: '/your-repo-name/',
})
```

2. 배포 스크립트 추가 (`package.json`):

```json
{
  "scripts": {
    "deploy": "npm run build && npx gh-pages -d dist"
  }
}
```

3. gh-pages 패키지 설치 및 배포:

```bash
npm install -D gh-pages
npm run deploy
```

### Option 4: Firebase Hosting

1. Firebase CLI 설치:

```bash
npm install -g firebase-tools
```

2. Firebase 프로젝트 초기화:

```bash
firebase login
firebase init hosting
```

3. 빌드 및 배포:

```bash
npm run build
firebase deploy
```

## 🛠️ 기술 스택

- **React 18**: UI 라이브러리
- **Vite**: 빌드 도구
- **Recharts**: 차트 라이브러리
- **CSS3**: 스타일링 및 애니메이션

## 📱 반응형 디자인

- 데스크톱: 3열 레이아웃 (온도계 | 제어 패널 | 그래프)
- 태블릿/모바일: 1열 스택 레이아웃
- 모든 화면 크기에서 최적화된 UX

## 🎨 주요 특징

- ✨ 부드러운 애니메이션 효과
- 🎯 직관적인 사용자 인터페이스
- 📊 실시간 데이터 시각화
- 🌈 그라디언트 및 현대적 디자인
- 📱 완전한 반응형 지원

## 📝 라이선스

MIT License

## 👨‍💻 개발자

과학 교육을 위한 인터랙티브 시뮬레이터

---

**즐거운 실험 되세요! 🧪✨**

