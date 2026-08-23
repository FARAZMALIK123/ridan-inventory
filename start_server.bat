@echo off
title Ridan Inventory ERP - Auto Server
cd /d %~dp0
echo ===================================================
echo   RIDAN INVENTORY ERP - LOCAL SERVER
echo   IP: 192.168.100.113 : Port: 8081
echo ===================================================
echo Starting Expo Server...
node node_modules\expo\bin\cli start --offline -p 8081
pause
