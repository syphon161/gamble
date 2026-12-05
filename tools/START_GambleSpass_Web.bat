@echo off
setlocal
cd /d "%~dp0.."
if not exist "assets\symbols\slots_symbols_sheet.png" goto setup_assets
if not exist "assets\portraits\karl_marx.jpg" goto setup_assets
if not exist "assets\jonas\yacht.jpg" goto setup_assets
if not exist "assets\jonas\porsche_911.jpg" goto setup_assets
if not exist "assets\jonas\villa.jpg" goto setup_assets
if not exist "assets\jonas\coins.jpg" goto setup_assets
if not exist "assets\portraits\christian_lindner.jpg" goto setup_assets
if not exist "assets\portraits\alice_weidel.jpg" goto setup_assets
if not exist "assets\portraits\friedrich_merz.jpg" goto setup_assets
goto launch
:setup_assets
echo Richte die echten Spielsymbole und Jonas-Fotos ein ...
powershell -NoProfile -ExecutionPolicy Bypass -File "%~dp0DOWNLOAD_VISUAL_ASSETS.ps1"
:launch
py "%~dp0launch_web.py"
if errorlevel 1 (
  echo.
  echo Der lokale Browser-Server konnte nicht gestartet werden.
  echo Bitte pruefe, ob Python installiert ist, und starte alternativ index.html direkt.
  pause
)
