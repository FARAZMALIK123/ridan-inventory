@echo off
title Ridan ERP - Instant Live Update Publisher
cd /d %~dp0
echo ===================================================
echo   ⚡ PUBLISHING INSTANT LIVE UPDATE TO MOBILE
echo ===================================================
echo.
node scripts\publish_live_update.mjs
echo.
pause
