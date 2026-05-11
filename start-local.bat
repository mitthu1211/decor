@echo off
setlocal
title KS Events - Next.js dev server
cd /d "%~dp0"

where node >nul 2>nul
if errorlevel 1 (
  echo Node.js is not installed or not in PATH.
  echo Install Node 18+ from https://nodejs.org/ then run this file again.
  pause
  exit /b 1
)

if not exist "node_modules\next\package.json" (
  echo Installing npm dependencies...
  call npm install
  if errorlevel 1 (
    echo npm install failed.
    pause
    exit /b 1
  )
)

echo.
echo Starting dev server...
echo Open: http://localhost:3000/gallery
echo Press Ctrl+C to stop the server.
echo.
call npm run dev
pause
