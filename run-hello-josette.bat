@echo off
cd /d "%~dp0"
where node >nul 2>nul
if errorlevel 1 (
  echo Installez Node.js (https://nodejs.org) puis relancez.
  pause
  exit /b 1
)
echo Installation des dependances...
npm install
echo Lancement du serveur de dev...
npm run dev
pause
