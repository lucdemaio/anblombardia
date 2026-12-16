# Script PowerShell per avviare il server Flask - PDF Generator
# Uso: Eseguire come Administrator (facoltativo)
# Comando: .\Avvia_Server_PDF.ps1

$ScriptPath = Split-Path -Path $MyInvocation.MyCommand.Definition -Parent
Set-Location -Path $ScriptPath

Write-Host "`n" -ForegroundColor White
Write-Host "================================================================" -ForegroundColor Cyan
Write-Host "   Server Flask - PDF Generator per Eventi ANB Lombardia 2026" -ForegroundColor Cyan
Write-Host "================================================================" -ForegroundColor Cyan
Write-Host ""
Write-Host "Avvio del server in corso..." -ForegroundColor Yellow
Write-Host ""

# Verifica se l'ambiente virtuale esiste
if (-not (Test-Path ".\.venv\Scripts\python.exe")) {
    Write-Host "Errore: Ambiente virtuale non trovato." -ForegroundColor Red
    Write-Host "Assicurarsi di essere nella directory corretta e che .venv sia presente." -ForegroundColor Red
    Read-Host "Premi Invio per uscire"
    exit 1
}

Write-Host "URL di accesso: http://localhost:5000" -ForegroundColor Green
Write-Host "URL alternativa: http://127.0.0.1:5000" -ForegroundColor Green
Write-Host ""
Write-Host "Per interrompere il server: Premi Ctrl+C" -ForegroundColor Yellow
Write-Host ""
Write-Host "================================================================" -ForegroundColor Cyan
Write-Host ""

# Avvia il server
& .\.venv\Scripts\python.exe app_pdf_server.py

# Messaggio di chiusura
Write-Host ""
Write-Host "Server interrotto." -ForegroundColor Yellow
