@echo off
REM ============================================================
REM  ADD A NEW PROJECT - double-click this file and answer the questions.
REM  It creates content\projects\<name>\project.mdx for you.
REM ============================================================
cd /d "%~dp0"
title Add a new project
call node scripts\new-project.mjs
echo.
pause
