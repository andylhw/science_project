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
