@echo off
REM ============================================================
REM  START THE SITE - double-click this file.
REM  Installs what is needed the first time, then opens a preview
REM  at http://localhost:3000 (close this window to stop it).
REM ============================================================
cd /d "%~dp0"
title Bekalu portfolio - local preview
if not exist "node_modules" (
  echo First run: installing the site's tools. This can take 1-3 minutes...
  call npm install
  if errorlevel 1 goto error
)
echo.
echo  Starting... when you see "Ready", open http://localhost:3000 in your browser.
echo  Keep this window open while you edit. Press Ctrl+C to stop.
echo.
call npm run dev
goto :eof
:error
echo.
echo  Something went wrong. Is Node.js installed? Check https://nodejs.org then try again.
pause
