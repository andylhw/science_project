#!/bin/bash

echo "=========================================="
echo "  광합성 시뮬레이터 포터블 패키지 생성"
echo "=========================================="
echo ""

# 1. 빌드
echo "[1/4] React 앱 빌드 중..."
npm run build

# 2. 포터블 디렉토리 생성
echo "[2/4] 포터블 패키지 디렉토리 생성 중..."
rm -rf portable-package
mkdir -p portable-package

# 3. 빌드 파일 복사
echo "[3/4] 빌드 파일 복사 중..."
cp -r dist portable-package/

# 4. 배치 파일들 생성
echo "[4/4] 실행 파일 생성 중..."

# 메인 실행 배치 파일
cat > portable-package/광합성시뮬레이터.bat << 'EOF'
@echo off
chcp 65001 >nul
title 광합성 시뮬레이터

echo ==========================================
echo      광합성 시뮬레이터 v1.0
echo ==========================================
echo.
echo 시뮬레이터를 시작합니다...
echo.

REM 포트 체크
netstat -ano | findstr :3000 >nul
if %errorlevel% equ 0 (
    echo [경고] 포트 3000이 이미 사용 중입니다.
    echo.
    echo 다른 프로그램을 종료하거나 다른 포트를 사용하세요.
    pause
    exit
)

REM 파이썬 체크
python --version >nul 2>&1
if %errorlevel% equ 0 (
    echo [✓] Python 발견 - Python 서버 사용
    cd dist
    start http://localhost:3000
    python -m http.server 3000
    goto :end
)

REM Node.js 체크
node --version >nul 2>&1
if %errorlevel% equ 0 (
    echo [✓] Node.js 발견 - http-server 사용
    
    REM http-server가 설치되어 있는지 확인
    where http-server >nul 2>&1
    if %errorlevel% neq 0 (
        echo [!] http-server 설치 중...
        call npm install -g http-server
    )
    
    start http://localhost:3000
    http-server dist -p 3000 -o
    goto :end
)

REM 둘 다 없는 경우
echo [✗] Python이나 Node.js가 설치되어 있지 않습니다.
echo.
echo 다음 중 하나를 설치해주세요:
echo   1. Python: https://www.python.org/downloads/
echo   2. Node.js: https://nodejs.org/
echo.
echo 또는 portable-server.bat를 실행해보세요.
echo.
pause
exit

:end
EOF

# 간단한 HTML 뷰어 (Python/Node 없이도 실행 가능)
cat > portable-package/직접열기.bat << 'EOF'
@echo off
chcp 65001 >nul
title 광합성 시뮬레이터 - 직접 열기

echo ==========================================
echo   광합성 시뮬레이터 - 브라우저에서 열기
echo ==========================================
echo.
echo 파일을 브라우저에서 직접 엽니다...
echo (일부 기능이 제한될 수 있습니다)
echo.

start "" "dist\index.html"

echo.
echo 브라우저에서 파일을 열었습니다.
echo 이 창을 닫으셔도 됩니다.
echo.
pause
EOF

# PHP 서버 버전 (만약 PHP가 있다면)
cat > portable-package/php-server.bat << 'EOF'
@echo off
chcp 65001 >nul
title 광합성 시뮬레이터 - PHP 서버

php --version >nul 2>&1
if %errorlevel% neq 0 (
    echo PHP가 설치되어 있지 않습니다.
    echo 광합성시뮬레이터.bat를 대신 사용하세요.
    pause
    exit
)

echo PHP 서버 시작 중...
cd dist
start http://localhost:3000
php -S localhost:3000
EOF

# README 생성
cat > portable-package/사용방법.txt << 'EOF'
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
  광합성 시뮬레이터 v1.0 - 사용 방법
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

📦 포함 파일:
  - 광합성시뮬레이터.bat (추천)
  - 직접열기.bat (간단히 열기)
  - dist/ (프로그램 파일)

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

🚀 실행 방법

방법 1: 자동 실행 (추천) ⭐⭐⭐⭐⭐
  1. "광합성시뮬레이터.bat" 더블클릭
  2. 자동으로 브라우저가 열립니다
  3. 실험을 시작하세요!

방법 2: 직접 열기 ⭐⭐⭐
  1. "직접열기.bat" 더블클릭
  2. 브라우저에서 파일이 열립니다
  * 일부 기능이 제한될 수 있습니다

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

⚠️ 문제 해결

"광합성시뮬레이터.bat"가 작동하지 않는 경우:

1. Python 설치
   → https://www.python.org/downloads/
   → "Add Python to PATH" 체크!

2. 또는 Node.js 설치
   → https://nodejs.org/

3. 그래도 안되면
   → "직접열기.bat" 사용

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

📁 파일 공유 방법

1. portable-package 폴더 전체를 압축
2. USB 또는 클라우드에 공유
3. 다른 PC에서 압축 해제 후 실행!

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

💻 시스템 요구사항

최소:
  - Windows 7 이상
  - 웹 브라우저 (Chrome, Edge, Firefox 등)

권장:
  - Python 3.x 또는 Node.js
  - 1GB 이상 RAM

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

📞 도움말

포트 3000이 사용 중인 경우:
  → 다른 프로그램을 종료하세요
  → 또는 "직접열기.bat" 사용

프로그램이 느린 경우:
  → 브라우저 캐시 삭제
  → 다른 탭/프로그램 종료

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
EOF

echo ""
echo "=========================================="
echo "  ✅ 포터블 패키지 생성 완료!"
echo "=========================================="
echo ""
echo "생성 위치: portable-package/"
echo ""
echo "포함 파일:"
echo "  - 광합성시뮬레이터.bat (메인 실행 파일)"
echo "  - 직접열기.bat (간단 실행)"
echo "  - 사용방법.txt (사용 가이드)"
echo "  - dist/ (프로그램 파일)"
echo ""
echo "다음 단계:"
echo "  1. portable-package 폴더를 압축"
echo "  2. 다른 PC에 복사"
echo "  3. 압축 해제 후 .bat 파일 실행"
echo ""
echo "=========================================="

