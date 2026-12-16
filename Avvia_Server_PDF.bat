@echo off
REM Script per avviare il server Flask - PDF Generator per Eventi ANB Lombardia
REM Comando Shift+Doppio Click per eseguire come amministratore

cd /d "%~dp0"

echo ================================================================
echo   Server Flask - PDF Generator per Eventi ANB Lombardia 2026
echo ================================================================
echo.
echo Avvio del server in corso...
echo.
echo Una volta avviato, accedere a: http://localhost:5000
echo.
echo Premi Ctrl+C per interrompere il server
echo.
echo ================================================================
echo.

.venv\Scripts\python.exe app_pdf_server.py

pause
