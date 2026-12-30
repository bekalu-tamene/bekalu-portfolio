@echo off
REM ============================================================
REM  ADD A NEW JOURNAL ARTICLE - double-click this file and answer the questions.
REM  It creates content\journal\<name>\article.mdx for you.
REM ============================================================
cd /d "%~dp0"
title Add a new journal article
call node scripts\new-article.mjs
echo.
pause
