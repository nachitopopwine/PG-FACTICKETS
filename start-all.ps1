# ============================================
# Script de Inicio Automático - PG-FACTICKETS
# ============================================
# Ejecuta Backend y Frontend simultáneamente

Write-Host "========================================" -ForegroundColor Cyan
Write-Host "🚀 Iniciando PG-FACTICKETS" -ForegroundColor Green
Write-Host "========================================" -ForegroundColor Cyan
Write-Host ""

# Variables de rutas
$backendPath = "D:\proyecto plataforma fundacion\PG-FACTICKETS\api\backArquitectura"
$frontendPath = "D:\proyecto plataforma fundacion\PG-FACTICKETS\FacTickets"

# Verificar que las rutas existen
if (-not (Test-Path $backendPath)) {
    Write-Host "❌ No se encontró la carpeta del Backend" -ForegroundColor Red
    exit
}

if (-not (Test-Path $frontendPath)) {
    Write-Host "❌ No se encontró la carpeta del Frontend" -ForegroundColor Red
    exit
}

Write-Host "✅ Rutas verificadas" -ForegroundColor Green
Write-Host ""

# Terminal 1: Backend
Write-Host "🔵 Iniciando Backend en terminal separada..." -ForegroundColor Cyan
Start-Process powershell -ArgumentList "-NoExit", "-Command", "cd '$backendPath' ; Write-Host 'Backend - Compilando y ejecutando...' -ForegroundColor Yellow ; .\mvnw spring-boot:run"

# Esperar a que el backend inicie
Write-Host "⏳ Esperando 10 segundos para que el Backend inicie..." -ForegroundColor Yellow
Start-Sleep -Seconds 10

# Terminal 2: Frontend
Write-Host "🟢 Iniciando Frontend en terminal separada..." -ForegroundColor Cyan
Start-Process powershell -ArgumentList "-NoExit", "-Command", "cd '$frontendPath' ; Write-Host 'Frontend - Instalando dependencias y ejecutando...' -ForegroundColor Yellow ; pnpm install ; pnpm run dev"

Write-Host ""
Write-Host "========================================" -ForegroundColor Cyan
Write-Host "✅ AMBOS SERVICIOS INICIADOS" -ForegroundColor Green
Write-Host "========================================" -ForegroundColor Cyan
Write-Host ""
Write-Host "📍 URLs:" -ForegroundColor Cyan
Write-Host "   Backend:  http://localhost:8080" -ForegroundColor Yellow
Write-Host "   Frontend: http://localhost:5173" -ForegroundColor Yellow
Write-Host ""
Write-Host "⏰ Si es la primera vez, espera 30 segundos a que Maven descargue dependencias" -ForegroundColor Magenta
Write-Host ""
Write-Host "💡 Para detener: Cierra ambas ventanas de terminal" -ForegroundColor Gray
