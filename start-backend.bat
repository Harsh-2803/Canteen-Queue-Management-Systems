@echo off
echo ============================================
echo Starting Canteen Queue Backend Server
echo ============================================
echo.

cd backend

echo Checking Java version...
java -version
echo.

echo Building project with Maven...
call mvn clean install -DskipTests
echo.

echo Starting Spring Boot application...
call mvn spring-boot:run

pause
