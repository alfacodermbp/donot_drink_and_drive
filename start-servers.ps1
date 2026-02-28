# SafeRide - Start Development Servers
Write-Host "`n🚗 Starting SafeRide Development Servers...`n" -ForegroundColor Cyan

# Change to project directory
Set-Location "d:\MY PROJEC. DRUNK_DRIVE"

Write-Host "📦 Starting Backend Server (Port 5000)..." -ForegroundColor Yellow
Start-Process powershell -ArgumentList "-NoExit", "-Command", "cd 'd:\MY PROJEC. DRUNK_DRIVE'; Write-Host '🔧 Backend Server' -ForegroundColor Green; node server.js"

Start-Sleep -Seconds 3

Write-Host "🎨 Starting Frontend Server (Port 5173)..." -ForegroundColor Yellow
Start-Process powershell -ArgumentList "-NoExit", "-Command", "cd 'd:\MY PROJEC. DRUNK_DRIVE'; Write-Host '🎨 Frontend Server' -ForegroundColor Blue; npm run alfa"

Start-Sleep -Seconds 2

Write-Host "`n✅ Both servers are starting!" -ForegroundColor Green
Write-Host "`n📱 Frontend: http://localhost:5173" -ForegroundColor Cyan
Write-Host "🔧 Backend:  http://localhost:5000" -ForegroundColor Cyan
Write-Host "`nℹ️  Two PowerShell windows will open - keep them running!" -ForegroundColor Yellow
Write-Host "    Press CTRL+C in each window to stop the servers.`n" -ForegroundColor Gray
