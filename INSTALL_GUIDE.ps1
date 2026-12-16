# ANB SEARCH ENGINE - INSTALLATION GUIDE (Windows)
# Verifica e istruzioni di installazione del motore di ricerca
# Versione: 1.0 - Maggio 2026

Write-Host "=================================================="
Write-Host "  ANB SEARCH ENGINE - Installation Guide (Windows)"
Write-Host "  Data: Maggio 2026"
Write-Host "=================================================="
Write-Host ""

# ============================================================================
# 1. VERIFICA FILE
# ============================================================================

Write-Host "1️⃣ Verifica file del motore di ricerca..." -ForegroundColor Cyan
Write-Host ""

$FILES = @(
    "js\search-index.js",
    "js\search-engine.js",
    "js\search-ui.js",
    "css\search-styles.css",
    "search.html",
    "SEARCH_ENGINE_DOCUMENTATION.md",
    "SEARCH_INTEGRATION_SNIPPET.html"
)

$filesOK = 0
$filesMissing = @()

foreach ($file in $FILES) {
    if (Test-Path $file) {
        $size = (Get-Item $file).Length / 1KB
        Write-Host "✅ $file ($('{0:F1}' -f $size) KB)" -ForegroundColor Green
        $filesOK++
    } else {
        Write-Host "❌ $file - MANCANTE" -ForegroundColor Red
        $filesMissing += $file
    }
}

Write-Host ""
Write-Host "=================================================="
Write-Host "📊 RISULTATI VERIFICA"
Write-Host "=================================================="
Write-Host "File presenti:  $filesOK" -ForegroundColor Green
Write-Host "File mancanti:  $($filesMissing.Count)" -ForegroundColor $(if ($filesMissing.Count -eq 0) { "Green" } else { "Red" })
Write-Host ""

if ($filesMissing.Count -gt 0) {
    Write-Host "❌ ALCUNI FILE SONO MANCANTI:" -ForegroundColor Red
    foreach ($file in $filesMissing) {
        Write-Host "   - $file" -ForegroundColor Red
    }
    Write-Host ""
    Write-Host "Ricrea i file mancanti prima di continuare."
    exit 1
}

Write-Host "✅ TUTTI I FILE DEL MOTORE DI RICERCA SONO PRESENTI!" -ForegroundColor Green
Write-Host ""

# ============================================================================
# 2. INFORMAZIONI CONTENUTO INDICIZZATO
# ============================================================================

Write-Host "2️⃣ Contenuto Indicizzato..." -ForegroundColor Cyan
Write-Host ""

$stats = @(
    "📄 32+ Pagine HTML",
    "🗺️ 10 Province Lombarde",
    "🎺 23 Fanfare",
    "🎖️ 6 Reggimenti Bersaglieri",
    "📋 150+ Documenti Ufficiali",
    "📰 50+ News 2026",
    "📝 7 Verbali Ufficiali"
)

foreach ($stat in $stats) {
    Write-Host "   $stat" -ForegroundColor Yellow
}

Write-Host ""
Write-Host "   🎯 TOTALE: 280+ item completamente indicizzati" -ForegroundColor Green
Write-Host ""

# ============================================================================
# 3. ISTRUZIONI DI INTEGRAZIONE
# ============================================================================

Write-Host "3️⃣ Istruzioni di Integrazione" -ForegroundColor Cyan
Write-Host ""
Write-Host "Opzione A: Integrazione Globale (Consigliato)" -ForegroundColor Yellow
Write-Host "➜ Aggiungi questo codice nel <head> di TUTTE le pagine HTML:" -ForegroundColor White
Write-Host ""
Write-Host "   <!-- Search Engine Integration -->" -ForegroundColor Gray
Write-Host "   <link rel='stylesheet' href='css/search-styles.css'>" -ForegroundColor Gray
Write-Host "   <div id='search-container'></div>" -ForegroundColor Gray
Write-Host "   <script src='js/search-index.js'></script>" -ForegroundColor Gray
Write-Host "   <script src='js/search-engine.js'></script>" -ForegroundColor Gray
Write-Host "   <script src='js/search-ui.js'></script>" -ForegroundColor Gray
Write-Host ""

Write-Host "Opzione B: Copia dalla snippet" -ForegroundColor Yellow
Write-Host "➜ Copia il file: SEARCH_INTEGRATION_SNIPPET.html" -ForegroundColor White
Write-Host "   e incolla il contenuto nel <head> di ogni pagina" -ForegroundColor Gray
Write-Host ""

Write-Host "Opzione C: Solo link alla pagina dedicata" -ForegroundColor Yellow
Write-Host "➜ Aggiungi nel menu: <a href='search.html'>🔍 Ricerca</a>" -ForegroundColor White
Write-Host ""

# ============================================================================
# 4. TESTING
# ============================================================================

Write-Host "4️⃣ Testing" -ForegroundColor Cyan
Write-Host ""
Write-Host "1. Apri il browser sul file: search.html" -ForegroundColor White
Write-Host "   Comando: start search.html" -ForegroundColor Gray
Write-Host ""
Write-Host "2. Testa le scorciatoie:" -ForegroundColor White
Write-Host "   - Ctrl+/ per aprire/chiudere ricerca" -ForegroundColor Gray
Write-Host "   - Ctrl+K come alternativa" -ForegroundColor Gray
Write-Host "   - Esc per chiudere" -ForegroundColor Gray
Write-Host ""
Write-Host "3. Prova alcune ricerche:" -ForegroundColor White
Write-Host "   - 'Fanfare'" -ForegroundColor Gray
Write-Host "   - 'Bergamo'" -ForegroundColor Gray
Write-Host "   - 'Reggimento'" -ForegroundColor Gray
Write-Host "   - 'Organigramma'" -ForegroundColor Gray
Write-Host ""
Write-Host "4. Controlla la console (F12) per eventuali errori" -ForegroundColor White
Write-Host ""

# ============================================================================
# 5. ATTIVAZIONE RAPIDA
# ============================================================================

$apriSearch = Read-Host "Vuoi aprire search.html nel browser? (S/N)"
if ($apriSearch -eq "S" -or $apriSearch -eq "s") {
    Start-Process "search.html"
    Write-Host ""
    Write-Host "✅ search.html aperto nel browser" -ForegroundColor Green
}

Write-Host ""
Write-Host "=================================================="
Write-Host "✅ INSTALLAZIONE COMPLETATA!"
Write-Host "=================================================="
Write-Host ""
Write-Host "📚 DOCUMENTAZIONE COMPLETA:" -ForegroundColor Yellow
Write-Host "   Leggi: SEARCH_ENGINE_DOCUMENTATION.md" -ForegroundColor White
Write-Host ""
Write-Host "🎯 PROSSIMI PASSI:" -ForegroundColor Yellow
Write-Host "   1. Integra il motore nelle pagine principali" -ForegroundColor White
Write-Host "   2. Testa la ricerca" -ForegroundColor White
Write-Host "   3. Aggiungi contenuto nuovo all'indice" -ForegroundColor White
Write-Host "   4. Personalizza i colori e stili" -ForegroundColor White
Write-Host ""
Write-Host "💡 SUPPORTO:" -ForegroundColor Cyan
Write-Host "   Vedi la documentazione per API e personalizzazione" -ForegroundColor Gray
Write-Host ""
Write-Host "=================================================="
