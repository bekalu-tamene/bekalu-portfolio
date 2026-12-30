@echo off
REM ============================================================
REM  BUILD THE SITE - double-click to make the final version that
REM  gets published (it runs the checks first).
REM ============================================================
cd /d "%~dp0"
title Build the site
call npm run build
echo.
pause
