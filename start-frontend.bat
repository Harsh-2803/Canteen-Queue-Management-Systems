@echo off
echo ============================================
echo Starting Canteen Queue Frontend Server
echo ============================================
echo.

cd frontend

echo Checking Node.js version...
node -v
echo.

echo Checking npm version...
npm -v
echo.

echo Installing dependencies...
call npm install
echo.

echo Starting React development server...
call npm start

pause
