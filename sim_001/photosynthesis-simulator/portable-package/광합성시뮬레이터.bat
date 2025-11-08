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
