@echo off
echo Installing Apache Maven...
echo.

REM Create tools directory if it doesn't exist
if not exist "C:\tools" mkdir "C:\tools"

REM Download Maven (using PowerShell)
echo Downloading Apache Maven 3.9.5...
powershell -Command "Invoke-WebRequest -Uri 'https://archive.apache.org/dist/maven/maven-3/3.9.5/binaries/apache-maven-3.9.5-bin.zip' -OutFile 'C:\tools\apache-maven-3.9.5-bin.zip'"

if %errorLevel% neq 0 (
    echo Failed to download Maven.
    pause
    exit /b 1
)

REM Extract Maven
echo Extracting Maven...
powershell -Command "Expand-Archive -Path 'C:\tools\apache-maven-3.9.5-bin.zip' -DestinationPath 'C:\tools\' -Force"

if %errorLevel% neq 0 (
    echo Failed to extract Maven.
    pause
    exit /b 1
)

REM Clean up zip file
del "C:\tools\apache-maven-3.9.5-bin.zip"

REM Add Maven to PATH for current session
set PATH=C:\tools\apache-maven-3.9.5\bin;%PATH%

REM Add Maven to user PATH permanently
echo Adding Maven to PATH...
setx PATH "%PATH%;C:\tools\apache-maven-3.9.5\bin"

echo.
echo SUCCESS! Apache Maven has been installed.
echo Location: C:\tools\apache-maven-3.9.5
echo.
echo Please restart your PowerShell/Command Prompt or run:
echo set PATH=C:\tools\apache-maven-3.9.5\bin;%%PATH%%
echo.
echo Then verify with: mvn -version
echo.
pause