@echo off
echo ========================================
echo    NEWS NEXUS - Starting Application
echo ========================================
echo.

echo [1/3] Checking Node.js installation...
node --version >nul 2>&1
if errorlevel 1 (
    echo ERROR: Node.js is not installed!
    echo Please install Node.js from https://nodejs.org/
    pause
    exit /b 1
)
echo ✓ Node.js found

echo.
echo [2/3] Installing dependencies...
call npm install
if errorlevel 1 (
    echo ERROR: Failed to install dependencies
    pause
    exit /b 1
)
echo ✓ Dependencies installed

echo.
echo [3/3] Starting servers...
echo.
echo Starting Backend API Server (Port 3001)...
start "News Nexus API" cmd /k "npm run server"

timeout /t 3 /nobreak >nul

echo Starting Frontend Dev Server (Port 5173)...
start "News Nexus Frontend" cmd /k "npm run dev"

echo.
echo ========================================
echo    NEWS NEXUS is starting!
echo ========================================
echo.
echo Backend API:  http://localhost:3001
echo Frontend App: http://localhost:5173
echo.
echo Press any key to open the app in your browser...
pause >nul

start http://localhost:5173

echo.
echo To stop the servers, close both terminal windows.
echo.
