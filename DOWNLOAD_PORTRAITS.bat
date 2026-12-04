@echo off
setlocal
cd /d "%~dp0"
powershell -NoProfile -ExecutionPolicy Bypass -File "%~dp0DOWNLOAD_VISUAL_ASSETS.ps1"
echo.
echo Bild- und Symbol-Assets wurden geprueft.
pause
