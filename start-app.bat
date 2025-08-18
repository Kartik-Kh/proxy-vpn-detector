@echo off
echo Starting Proxy-VPN-Detector...

echo 1. Starting Backend Server
start cmd /k "cd backend && node src/server.js"

echo 2. Waiting for backend to initialize (3 seconds)...
timeout /t 3 > nul

echo 3. Starting Frontend Server
start cmd /k "cd frontend && npm run dev"

echo 4. Waiting for frontend to initialize (3 seconds)...
timeout /t 3 > nul

echo 5. Opening application in browser...
start http://localhost:5173

echo.
echo Application started! You can now use the Proxy-VPN-Detector.
echo - Backend: http://localhost:5000
echo - Frontend: http://localhost:5173
echo.
echo Press any key to exit this window...
pause > nul
