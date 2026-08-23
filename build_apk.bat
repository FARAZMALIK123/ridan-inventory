@echo off
title Ridan Inventory ERP - Standalone APK Builder
cd /d %~dp0
echo ===================================================
echo   BUILDING STANDALONE ANDROID APK FILE (.apk)
echo   Ridan Inventory ERP - Standalone Android App
echo ===================================================
echo.
echo Launching EAS Cloud APK Builder...
echo.
call node_modules\.bin\eas.cmd build -p android --profile preview
echo.
echo ===================================================
echo Build completed!
echo ===================================================
pause
