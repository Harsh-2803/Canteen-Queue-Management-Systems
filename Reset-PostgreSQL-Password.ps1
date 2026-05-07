# PostgreSQL Password Reset Script
# Run this script as Administrator

Write-Host "PostgreSQL Password Reset Utility" -ForegroundColor Cyan
Write-Host "=================================" -ForegroundColor Cyan
Write-Host ""

# Check if running as administrator
if (-NOT ([Security.Principal.WindowsPrincipal] [Security.Principal.WindowsIdentity]::GetCurrent()).IsInRole([Security.Principal.WindowsBuiltInRole] "Administrator")) {
    Write-Host "This script requires administrator privileges." -ForegroundColor Red
    Write-Host "Please run PowerShell as Administrator and try again." -ForegroundColor Red
    Read-Host "Press Enter to exit"
    exit 1
}

$pgVersion = "18"
$serviceName = "postgresql-x64-$pgVersion"
$pgDataDir = "C:\Program Files\PostgreSQL\$pgVersion\data"
$pgBin = "C:\Program Files\PostgreSQL\$pgVersion\bin"
$newPassword = "postgres123"  # Change this if you want a different password

Write-Host "Configuration:" -ForegroundColor Yellow
Write-Host "  PostgreSQL Version: $pgVersion"
Write-Host "  Service Name: $serviceName"
Write-Host "  Data Directory: $pgDataDir"
Write-Host "  New Password: $newPassword"
Write-Host ""

try {
    # Step 1: Backup pg_hba.conf
    Write-Host "1. Backing up pg_hba.conf..." -ForegroundColor Green
    Copy-Item "$pgDataDir\pg_hba.conf" "$pgDataDir\pg_hba.conf.backup" -Force
    
    # Step 2: Stop PostgreSQL service
    Write-Host "2. Stopping PostgreSQL service..." -ForegroundColor Green
    Stop-Service -Name $serviceName -Force
    Start-Sleep -Seconds 2
    
    # Step 3: Create temporary trust authentication
    Write-Host "3. Creating temporary trust authentication..." -ForegroundColor Green
    $trustConfig = @"
# Temporary trust authentication for password reset
local   all             all                                     trust
host    all             all             127.0.0.1/32            trust
host    all             all             ::1/128                 trust
local   replication     all                                     trust
host    replication     all             127.0.0.1/32            trust
host    replication     all             ::1/128                 trust
"@
    Set-Content -Path "$pgDataDir\pg_hba.conf" -Value $trustConfig
    
    # Step 4: Start PostgreSQL service
    Write-Host "4. Starting PostgreSQL service..." -ForegroundColor Green
    Start-Service -Name $serviceName
    Start-Sleep -Seconds 5
    
    # Step 5: Set password
    Write-Host "5. Setting password for postgres user..." -ForegroundColor Green
    $env:PATH = "$pgBin;$env:PATH"
    & "$pgBin\psql.exe" -U postgres -d postgres -c "ALTER USER postgres PASSWORD '$newPassword';"
    
    if ($LASTEXITCODE -eq 0) {
        Write-Host "   Password set successfully!" -ForegroundColor Green
    } else {
        throw "Failed to set password"
    }
    
    # Step 6: Restore original pg_hba.conf
    Write-Host "6. Restoring original authentication settings..." -ForegroundColor Green
    Copy-Item "$pgDataDir\pg_hba.conf.backup" "$pgDataDir\pg_hba.conf" -Force
    
    # Step 7: Restart PostgreSQL service
    Write-Host "7. Restarting PostgreSQL service..." -ForegroundColor Green
    Restart-Service -Name $serviceName
    Start-Sleep -Seconds 3
    
    Write-Host ""
    Write-Host "SUCCESS!" -ForegroundColor Green -BackgroundColor DarkGreen
    Write-Host "PostgreSQL password has been reset successfully." -ForegroundColor Green
    Write-Host ""
    Write-Host "Connection details:" -ForegroundColor Cyan
    Write-Host "  Username: postgres" -ForegroundColor White
    Write-Host "  Password: $newPassword" -ForegroundColor White
    Write-Host ""
    Write-Host "You can now connect using:" -ForegroundColor Yellow
    Write-Host "  psql -U postgres -d postgres" -ForegroundColor White
    Write-Host ""
    
} catch {
    Write-Host ""
    Write-Host "ERROR: $($_.Exception.Message)" -ForegroundColor Red
    Write-Host ""
    Write-Host "Attempting to restore original settings..." -ForegroundColor Yellow
    
    try {
        if (Test-Path "$pgDataDir\pg_hba.conf.backup") {
            Copy-Item "$pgDataDir\pg_hba.conf.backup" "$pgDataDir\pg_hba.conf" -Force
            Restart-Service -Name $serviceName
            Write-Host "Original settings restored." -ForegroundColor Green
        }
    } catch {
        Write-Host "Failed to restore settings. Manual intervention may be required." -ForegroundColor Red
    }
}

Write-Host ""
Read-Host "Press Enter to continue"