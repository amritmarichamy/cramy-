@echo off
setlocal
cd /d "%~dp0"

echo ==========================================
echo    Cramy Project Startup Automator
echo ==========================================

:: 1. Check for Node.js
where node >nul 2>&1
if %errorlevel% neq 0 (
    echo [ERROR] Node.js is not installed or not in your PATH.
    echo Please install it from https://nodejs.org/
    pause
    exit /b 1
)

:: 2. Install Root Dependencies if missing
if not exist "node_modules\" (
    echo [INFO] Installing root dependencies...
    call npm install
)

:: 3. Install Server Dependencies if missing
if not exist "server\node_modules\" (
    echo [INFO] Installing server dependencies...
    cd server
    call npm install
    cd ..
)

:: 4. Free port 5001 — an old Node process often stays running without /api/tickets; that breaks the dashboard.
echo [INFO] Releasing port 5001 if something is still listening...
for /f "tokens=5" %%a in ('netstat -ano ^| findstr ":5001" ^| findstr "LISTENING"') do (
    echo        Stopping PID %%a
    taskkill /F /PID %%a >nul 2>&1
)
timeout /t 1 >nul

:: 5. Start Backend in a new window
echo [INFO] Starting Backend Server on port 5001...
start "Cramy Backend" cmd /k "set PORT=5001&& npm run server"

:: 6. Start Frontend in a new window
echo [INFO] Starting Frontend Dev Server on port 3003...
start "Cramy Frontend" cmd /k "npm run dev"

:: 7. Open Browser after a short delay
echo [INFO] Opening browser in 5 seconds...
timeout /t 5 >nul
start http://localhost:3003

echo ==========================================
echo    Project is starting! 
echo    Check the new terminal windows for logs.
echo ==========================================
pause
