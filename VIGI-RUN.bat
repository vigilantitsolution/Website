@echo off
title VIGILANT IT SOLUTION — Enterprise Client Portal
color 0B
cls

echo.
echo  ================================================================
echo    VIGILANT IT SOLUTION  ^|  Enterprise Client Portal
echo  ================================================================
echo.
echo  [*] Project : D:\Vigilant IT Solutions\Miracle Web Builder\vigilantitsolution.com
echo  [*] URL     : http://localhost:3004
echo  [*] NOTE    : Keep this window open while using the site.
echo.
echo  ================================================================
echo  [+] Admin Login  : http://localhost:3004 ^> DEMO tab
echo  [+] Email        : admin@vigilantitsolution.com
echo  [+] Password     : Admin@2026!Vigilant
echo  ================================================================
echo.
echo  Starting server... please wait.
echo.

cd /d "D:\Vigilant IT Solutions\Miracle Web Builder\vigilantitsolution.com"

:: Set Node.js path explicitly
SET PATH=C:\Program Files\nodejs;%PATH%

:: Kill any old node process on port 3004
for /f "tokens=5" %%a in ('netstat -aon ^| findstr :3004 ^| findstr LISTENING 2^>nul') do (
    taskkill /PID %%a /F >nul 2>&1
)

:: Memory settings — required for Turbopack on this machine
set NODE_OPTIONS=--max-old-space-size=4096

:: Start the dev server (port set in package.json)
npm run dev

echo.
echo  [!] Server stopped. Press any key to close.
pause > nul
