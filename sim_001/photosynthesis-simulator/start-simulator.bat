@echo off
chcp 65001
echo ========================================
echo    광합성 시뮬레이터 시작 중...
echo ========================================
echo.

cd /d "%~dp0"

echo [1/2] 서버 시작 중...
start /B npx serve dist -p 3000

echo [2/2] 브라우저 실행 중...
timeout /t 2 /nobreak >nul
start http://localhost:3000

echo.
echo ========================================
echo    시뮬레이터가 실행되었습니다!
echo    브라우저에서 확인하세요.
echo.
echo    종료하려면 이 창을 닫으세요.
echo ========================================
echo.

pause

