@echo off
echo Starting PostgreSQL 18 Service...
echo This requires administrator privileges.
echo.

REM Check if running as administrator
net session >nul 2>&1
if %errorLevel% neq 0 (
    echo This script requires administrator privileges.
    echo Right-click this file and select "Run as administrator"
    pause
    exit /b 1
)

echo Starting PostgreSQL 18 service...
net start postgresql-x64-18

if %errorLevel% equ 0 (
    echo.
    echo SUCCESS! PostgreSQL 18 is now running on port 5432.
    echo.
    echo You can now connect using:
    echo   psql -U postgres
    echo.
    echo Note: You may need to set a password first.
    echo If connection fails due to password, run Reset-PostgreSQL-Password.ps1 as administrator.
) else (
    echo.
    echo Failed to start PostgreSQL 18 service.
    echo Please check Windows Event Viewer for more details.
)

echo.
pause