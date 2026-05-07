# Alternative: Use PostgreSQL 17 (already running on port 5433)
# This script sets up PostgreSQL 17 for your project

Write-Host "PostgreSQL 17 Setup (Port 5433)" -ForegroundColor Cyan
Write-Host "================================" -ForegroundColor Cyan

# Check if running as administrator
if (-NOT ([Security.Principal.WindowsPrincipal] [Security.Principal.WindowsIdentity]::GetCurrent()).IsInRole([Security.Principal.WindowsBuiltInRole] "Administrator")) {
    Write-Host "This script requires administrator privileges." -ForegroundColor Red
    Write-Host "Please run PowerShell as Administrator and try again." -ForegroundColor Red
    Read-Host "Press Enter to exit"
    exit 1
}

$pgVersion = "17"
$serviceName = "postgresql-x64-$pgVersion"
$pgDataDir = "C:\Program Files\PostgreSQL\$pgVersion\data"
$pgBin = "C:\Program Files\PostgreSQL\$pgVersion\bin"
$newPassword = "postgres123"
$port = "5433"

Write-Host "Setting up PostgreSQL $pgVersion on port $port..." -ForegroundColor Yellow

try {
    # Backup pg_hba.conf
    Write-Host "1. Backing up pg_hba.conf..." -ForegroundColor Green
    Copy-Item "$pgDataDir\pg_hba.conf" "$pgDataDir\pg_hba.conf.backup" -Force
    
    # Stop PostgreSQL service
    Write-Host "2. Stopping PostgreSQL service..." -ForegroundColor Green
    Stop-Service -Name $serviceName -Force
    Start-Sleep -Seconds 2
    
    # Create temporary trust authentication
    Write-Host "3. Setting up temporary trust authentication..." -ForegroundColor Green
    $trustConfig = @"
# Temporary trust authentication
local   all             all                                     trust
host    all             all             127.0.0.1/32            trust
host    all             all             ::1/128                 trust
local   replication     all                                     trust
host    replication     all             127.0.0.1/32            trust
host    replication     all             ::1/128                 trust
"@
    Set-Content -Path "$pgDataDir\pg_hba.conf" -Value $trustConfig
    
    # Start PostgreSQL service
    Write-Host "4. Starting PostgreSQL service..." -ForegroundColor Green
    Start-Service -Name $serviceName
    Start-Sleep -Seconds 5
    
    # Set password
    Write-Host "5. Setting password for postgres user..." -ForegroundColor Green
    $env:PATH = "$pgBin;$env:PATH"
    & "$pgBin\psql.exe" -U postgres -p $port -d postgres -c "ALTER USER postgres PASSWORD '$newPassword';"
    
    # Restore original pg_hba.conf
    Write-Host "6. Restoring authentication settings..." -ForegroundColor Green
    Copy-Item "$pgDataDir\pg_hba.conf.backup" "$pgDataDir\pg_hba.conf" -Force
    
    # Restart service
    Write-Host "7. Restarting service..." -ForegroundColor Green
    Restart-Service -Name $serviceName
    Start-Sleep -Seconds 3
    
    Write-Host ""
    Write-Host "SUCCESS!" -ForegroundColor Green -BackgroundColor DarkGreen
    Write-Host "PostgreSQL $pgVersion is ready on port $port" -ForegroundColor Green
    Write-Host ""
    Write-Host "Connection details:" -ForegroundColor Cyan
    Write-Host "  Host: localhost" -ForegroundColor White
    Write-Host "  Port: $port" -ForegroundColor White  
    Write-Host "  Username: postgres" -ForegroundColor White
    Write-Host "  Password: $newPassword" -ForegroundColor White
    Write-Host ""
    Write-Host "Connect using:" -ForegroundColor Yellow
    Write-Host "  psql -U postgres -p $port -d postgres" -ForegroundColor White
    
} catch {
    Write-Host "ERROR: $($_.Exception.Message)" -ForegroundColor Red
    
    # Restore settings
    if (Test-Path "$pgDataDir\pg_hba.conf.backup") {
        Copy-Item "$pgDataDir\pg_hba.conf.backup" "$pgDataDir\pg_hba.conf" -Force
        Restart-Service -Name $serviceName
    }
}

Read-Host "`nPress Enter to continue"