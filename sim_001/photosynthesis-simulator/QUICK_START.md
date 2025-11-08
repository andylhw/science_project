# 🚀 빠른 시작 가이드

## 1️⃣ 로컬에서 실행하기

### 단계 1: 디렉토리로 이동
```bash
cd /Users/hwawonlee/scienceSimulator/sim_001/photosynthesis-simulator
```

### 단계 2: 개발 서버 시작
```bash
npm run dev
```

브라우저가 자동으로 열리며 시뮬레이터가 실행됩니다! 🎉

---

## 2️⃣ 프로덕션 빌드 및 배포

### Vercel로 배포 (가장 간단)

```bash
# 1. Vercel CLI 설치
npm install -g vercel

# 2. 배포
vercel
```

첫 번째 배포 시:
- "Set up and deploy?" → Yes
- "Which scope?" → 본인 계정 선택
- "Link to existing project?" → No
- "What's your project's name?" → photosynthesis-simulator (또는 원하는 이름)
- "In which directory is your code located?" → ./
- "Override settings?" → No

완료되면 배포 URL이 제공됩니다! 예: `https://photosynthesis-simulator.vercel.app`

### Netlify로 배포

**방법 1: Netlify CLI**
```bash
# 1. Netlify CLI 설치
npm install -g netlify-cli

# 2. 빌드
npm run build

# 3. 배포
netlify deploy --prod --dir=dist
```

**방법 2: Netlify 웹사이트 (드래그 앤 드롭)**
1. `npm run build` 실행
2. https://app.netlify.com 접속
3. `dist` 폴더를 웹사이트에 드래그 앤 드롭

---

## 3️⃣ 사용 방법

### 기본 조작법
1. **요인 선택**: 중간 패널에서 빛, CO₂, 온도 버튼 클릭
2. **값 조절**: 슬라이더를 움직여서 각 요인의 값 변경
3. **결과 관찰**:
   - 왼쪽: 온도계가 실시간으로 변화
   - 오른쪽: 기포 수와 그래프가 즉시 업데이트

### 실험 예시

**실험 1: 빛의 영향 관찰**
1. 빛 버튼 클릭
2. 온도를 25°C로, CO₂를 50%로 고정
3. 빛 세기를 0%에서 100%로 서서히 증가
4. 그래프에서 로그 곡선 형태 관찰

**실험 2: 최적 온도 찾기**
1. 온도 버튼 클릭
2. 빛을 80%, CO₂를 60%로 고정
3. 온도를 0°C에서 40°C로 변경
4. 25°C 근처에서 최대 광합성량 확인

**실험 3: 제한 요인 실험**
1. 모든 값을 낮게 설정 (빛 20%, CO₂ 20%, 온도 10°C)
2. 한 요인씩 증가시키며 어떤 요인이 가장 큰 영향을 미치는지 관찰

---

## 4️⃣ 문제 해결

### 포트가 이미 사용 중인 경우
```bash
# 다른 포트로 실행
npm run dev -- --port 3001
```

### 의존성 문제
```bash
# node_modules 삭제 후 재설치
rm -rf node_modules package-lock.json
npm install
```

### 빌드 오류
```bash
# 캐시 삭제
rm -rf dist .vite
npm run build
```

---

## 5️⃣ 커스터마이징

### 색상 변경
`src/index.css`에서 배경 그라디언트 수정:
```css
background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
```

### 광합성 모델 조정
`src/App.jsx`의 `calculatePhotosynthesis` 함수에서 계수 조정:
```javascript
const photosynthesisRate = (lightEffect * 0.4 + co2Effect * 0.3 + tempEffect * 0.3)
```

### 최대 기포 수 변경
`src/App.jsx`에서:
```javascript
const bubbles = Math.round((photosynthesisRate / 100) * 50) // 50을 원하는 숫자로 변경
```

---

## 📞 도움이 필요하신가요?

- 버그 발견 시: GitHub Issues에 제보
- 기능 제안: Pull Request 환영
- 질문: Discussions 탭 활용

**즐거운 과학 실험 되세요! 🧪🌿**

