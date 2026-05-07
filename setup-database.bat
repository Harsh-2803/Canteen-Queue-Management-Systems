@echo off
echo ============================================
echo Setting up Canteen Queue Database
echo ============================================
echo.

set PGPASSWORD=postgres

echo Creating database...
psql -U postgres -c "CREATE DATABASE canteen_queue;"
echo.

echo Creating tables...
psql -U postgres -d canteen_queue -f database/schema.sql
echo.

echo Inserting sample data...
psql -U postgres -d canteen_queue -f database/sample_data.sql
echo.

echo ============================================
echo Database setup completed successfully!
echo ============================================
echo.
echo Database: canteen_queue
echo User: postgres
echo.
echo You can now start the backend server.
echo.

pause
