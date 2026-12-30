@echo off
REM ============================================================
REM  CHECK MY SITE - double-click after changing anything.
REM  Looks for problems in your content and code, in plain English.
REM  The last line "OK" means it is safe to publish.
REM ============================================================
cd /d "%~dp0"
title Check my site
call npm run check
echo.
pause
