# 🚀 배포 가이드

광합성 시뮬레이터를 실제 웹에 배포하는 상세 가이드입니다.

---

## 📋 목차

1. [Vercel로 배포 (추천)](#vercel로-배포-추천)
2. [Netlify로 배포](#netlify로-배포)
3. [GitHub Pages로 배포](#github-pages로-배포)
4. [Firebase Hosting으로 배포](#firebase-hosting으로-배포)
5. [자체 서버에 배포](#자체-서버에-배포)

---

## 1. Vercel로 배포 (추천)

### 장점
✅ 가장 간단하고 빠름
✅ 자동 HTTPS
✅ 무료 플랜
✅ CI/CD 자동 설정
✅ Git 연동 시 자동 재배포

### 방법 A: Vercel CLI (명령줄)

```bash
# 1. Vercel CLI 설치
npm install -g vercel

# 2. 로그인
vercel login

# 3. 프로젝트 디렉토리에서 배포
cd /Users/hwawonlee/scienceSimulator/sim_001/photosynthesis-simulator
vercel

# 4. 프로덕션 배포
vercel --prod
```

### 방법 B: Vercel 웹사이트 (Git 연동)

1. https://vercel.com 접속 및 가입
2. "Add New Project" 클릭
3. GitHub/GitLab/Bitbucket 연결
4. 저장소 선택
5. 빌드 설정 확인:
   - Framework Preset: **Vite**
   - Build Command: `npm run build`
   - Output Directory: `dist`
6. "Deploy" 클릭

**배포 완료! 🎉**
- URL 예시: `https://photosynthesis-simulator.vercel.app`
- 이후 Git에 push하면 자동으로 재배포

---

## 2. Netlify로 배포

### 장점
✅ 드래그 앤 드롭으로 간편 배포
✅ 무료 플랜
✅ 자동 HTTPS
✅ Form 처리 기능

### 방법 A: 드래그 앤 드롭 (가장 간단)

```bash
# 1. 빌드
cd /Users/hwawonlee/scienceSimulator/sim_001/photosynthesis-simulator
npm run build
```

2. https://app.netlify.com/drop 접속
3. `dist` 폴더를 웹페이지에 드래그 앤 드롭

**즉시 배포 완료!**

### 방법 B: Netlify CLI

```bash
# 1. Netlify CLI 설치
npm install -g netlify-cli

# 2. 로그인
netlify login

# 3. 초기화 및 배포
netlify init

# 또는 빌드 후 직접 배포
npm run build
netlify deploy --prod --dir=dist
```

### 방법 C: Git 연동

1. https://app.netlify.com 접속
2. "New site from Git" 클릭
3. Git 제공자 선택 (GitHub, GitLab, Bitbucket)
4. 저장소 선택
5. 빌드 설정:
   - Build command: `npm run build`
   - Publish directory: `dist`
6. "Deploy site" 클릭

---

## 3. GitHub Pages로 배포

### 장점
✅ GitHub와 완벽 통합
✅ 무료
✅ 버전 관리 용이

### 단계별 가이드

**1. `vite.config.js` 수정**

```javascript
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  base: '/photosynthesis-simulator/', // 저장소 이름으로 변경
})
```

**2. `package.json`에 deploy 스크립트 추가**

```json
{
  "scripts": {
    "dev": "vite",
    "build": "vite build",
    "preview": "vite preview",
    "deploy": "npm run build && npx gh-pages -d dist"
  }
}
```

**3. gh-pages 패키지 설치**

```bash
npm install -D gh-pages
```

**4. GitHub 저장소 생성 및 푸시**

```bash
git init
git add .
git commit -m "Initial commit: 광합성 시뮬레이터"
git branch -M main
git remote add origin https://github.com/your-username/photosynthesis-simulator.git
git push -u origin main
```

**5. 배포**

```bash
npm run deploy
```

**6. GitHub Pages 활성화**

1. GitHub 저장소 → Settings → Pages
2. Source를 "gh-pages" 브랜치로 설정
3. URL: `https://your-username.github.io/photosynthesis-simulator/`

---

## 4. Firebase Hosting으로 배포

### 장점
✅ Google 인프라 사용
✅ 빠른 속도
✅ 무료 플랜
✅ 다른 Firebase 서비스와 통합 가능

### 배포 가이드

**1. Firebase CLI 설치**

```bash
npm install -g firebase-tools
```

**2. Firebase 로그인**

```bash
firebase login
```

**3. Firebase 프로젝트 생성**

https://console.firebase.google.com 에서 새 프로젝트 생성

**4. 프로젝트 초기화**

```bash
cd /Users/hwawonlee/scienceSimulator/sim_001/photosynthesis-simulator
firebase init hosting
```

선택 사항:
- "Use an existing project" → 방금 만든 프로젝트 선택
- "What do you want to use as your public directory?" → `dist`
- "Configure as a single-page app?" → `Yes`
- "Set up automatic builds?" → `No`

**5. 빌드 및 배포**

```bash
npm run build
firebase deploy
```

**배포 완료!**
- URL: `https://your-project-id.web.app`

---

## 5. 자체 서버에 배포

### Nginx 예시

**1. 빌드**

```bash
npm run build
```

**2. dist 폴더를 서버로 복사**

```bash
scp -r dist/* user@your-server:/var/www/photosynthesis-simulator/
```

**3. Nginx 설정 (`/etc/nginx/sites-available/photosynthesis-simulator`)**

```nginx
server {
    listen 80;
    server_name photosynthesis.yourdomain.com;
    
    root /var/www/photosynthesis-simulator;
    index index.html;
    
    location / {
        try_files $uri $uri/ /index.html;
    }
    
    # 캐싱 설정
    location ~* \.(js|css|png|jpg|jpeg|gif|ico|svg)$ {
        expires 1y;
        add_header Cache-Control "public, immutable";
    }
}
```

**4. Nginx 재시작**

```bash
sudo nginx -t
sudo systemctl restart nginx
```

**5. HTTPS 설정 (Let's Encrypt)**

```bash
sudo certbot --nginx -d photosynthesis.yourdomain.com
```

---

## 📊 배포 플랫폼 비교

| 플랫폼 | 난이도 | 속도 | 무료 플랜 | CI/CD | 추천도 |
|--------|--------|------|-----------|-------|--------|
| **Vercel** | ⭐ | ⚡⚡⚡ | ✅ | ✅ | ⭐⭐⭐⭐⭐ |
| **Netlify** | ⭐ | ⚡⚡⚡ | ✅ | ✅ | ⭐⭐⭐⭐⭐ |
| **GitHub Pages** | ⭐⭐ | ⚡⚡ | ✅ | ✅ | ⭐⭐⭐⭐ |
| **Firebase** | ⭐⭐ | ⚡⚡⚡ | ✅ | ⚠️ | ⭐⭐⭐⭐ |
| **자체 서버** | ⭐⭐⭐⭐ | ⚡⚡⚡ | 💰 | ⚠️ | ⭐⭐⭐ |

---

## 🔒 보안 체크리스트

배포 전 확인사항:

- [ ] 환경 변수 확인 (API 키 등)
- [ ] HTTPS 활성화
- [ ] 에러 페이지 설정
- [ ] robots.txt 설정 (필요시)
- [ ] 성능 최적화 (빌드 크기 확인)

---

## 🎯 배포 후 확인사항

✅ 모든 페이지가 정상 작동하는지 확인
✅ 슬라이더가 부드럽게 작동하는지 확인
✅ 그래프가 올바르게 표시되는지 확인
✅ 모바일에서 반응형이 잘 되는지 확인
✅ 브라우저 콘솔에 에러가 없는지 확인

---

## 📈 성능 최적화 팁

```bash
# 빌드 크기 분석
npm run build

# 프리뷰로 테스트
npm run preview
```

**최적화 방법:**
- 이미지 최적화 (WebP 사용)
- 코드 스플리팅
- CDN 활용
- Gzip/Brotli 압축

---

## 🆘 문제 해결

### "404 Not Found" 오류
→ SPA 라우팅 설정 확인 (모든 요청을 index.html로)

### 빌드 오류
```bash
rm -rf node_modules dist
npm install
npm run build
```

### 환경 변수 문제
→ `.env` 파일 확인, 플랫폼별 환경 변수 설정

---

**배포 성공을 기원합니다! 🚀✨**

