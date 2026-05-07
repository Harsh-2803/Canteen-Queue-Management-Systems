@echo off
echo Setting up PostgreSQL password...
echo.
echo This script will:
echo 1. Temporarily stop PostgreSQL service
echo 2. Modify authentication to trust mode
echo 3. Start PostgreSQL service
echo 4. Set password for postgres user
echo 5. Restore authentication settings
echo 6. Restart PostgreSQL service
echo.
echo Press any key to continue or Ctrl+C to cancel...
pause

REM Check if running as administrator
net session >nul 2>&1
if %errorLevel% neq 0 (
    echo This script requires administrator privileges.
    echo Please right-click and select "Run as administrator"
    pause
    exit /b 1
)

REM Backup pg_hba.conf
copy "C:\Program Files\PostgreSQL\18\data\pg_hba.conf" "C:\Program Files\PostgreSQL\18\data\pg_hba.conf.backup"

REM Stop PostgreSQL service
net stop postgresql-x64-18

REM Create temporary pg_hba.conf with trust authentication
echo # Temporary trust authentication for password reset > "C:\Program Files\PostgreSQL\18\data\pg_hba.conf.temp"
echo local   all             all                                     trust >> "C:\Program Files\PostgreSQL\18\data\pg_hba.conf.temp"
echo host    all             all             127.0.0.1/32            trust >> "C:\Program Files\PostgreSQL\18\data\pg_hba.conf.temp"
echo host    all             all             ::1/128                 trust >> "C:\Program Files\PostgreSQL\18\data\pg_hba.conf.temp"

REM Replace pg_hba.conf temporarily
move "C:\Program Files\PostgreSQL\18\data\pg_hba.conf.temp" "C:\Program Files\PostgreSQL\18\data\pg_hba.conf"

REM Start PostgreSQL service
net start postgresql-x64-18

REM Wait a moment for service to start
timeout /t 3 /nobreak > nul

echo.
echo Setting password for postgres user...
"C:\Program Files\PostgreSQL\18\bin\psql" -U postgres -d postgres -c "ALTER USER postgres PASSWORD 'postgres123';"

REM Restore original pg_hba.conf
copy "C:\Program Files\PostgreSQL\18\data\pg_hba.conf.backup" "C:\Program Files\PostgreSQL\18\data\pg_hba.conf"

REM Restart PostgreSQL service to apply restored authentication
net stop postgresql-x64-18
net start postgresql-x64-18

echo.
echo Password reset complete!
echo New password for postgres user: postgres123
echo.
echo You can now connect using:
echo psql -U postgres -d postgres
echo (Enter password: postgres123 when prompted)
echo.
pause