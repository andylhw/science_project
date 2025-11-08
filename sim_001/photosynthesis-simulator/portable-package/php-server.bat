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
