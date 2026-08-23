@echo off
title Ridan ERP - Deploy Live PWA Web App
cd /d %~dp0
echo ===================================================
echo   🌐 DEPLOYING LIVE WEB APP (ZERO-INSTALL AUTO-SYNC)
echo ===================================================
echo.
echo 1. Exporting latest web code...
call node node_modules\expo\bin\cli export --platform web
echo.
echo 2. Deploying to Firebase Hosting...
call npx firebase-tools deploy --only hosting
echo.
echo ===================================================
echo Live Deployment Finished!
echo Open: https://ridan-inventory.web.app
echo ===================================================
pause
