$imgDir = 'C:\Users\User\Desktop\anblombardia1\img'
$codes = @('bg', 'bs', 'co', 'cr', 'lc', 'lo', 'mb', 'mi', 'mn', 'pv', 'so', 'va')

$iframeHideScript = @'
    <script>
        // Nascondi navbar e padding se caricato in un iframe
        if (window.self !== window.top) {
            document.addEventListener('DOMContentLoaded', function() {
                const header = document.getElementById('mainHeader');
                const container = document.querySelector('.provincia-container');
                if (header) header.style.display = 'none';
                if (container) container.style.paddingTop = '0';
            });
        }
    </script>
'@

foreach ($code in $codes) {
    $filePath = Join-Path $imgDir "provincia-$code.html"
    
    if (-not (Test-Path $filePath)) {
        Write-Host "[SKIP] provincia-$code.html not found"
        continue
    }
    
    $content = Get-Content $filePath -Encoding UTF8
    
    # Aggiungi lo script prima di </body>
    $content = $content -replace '</body>', "$iframeHideScript`n</body>"
    
    $content | Out-File -FilePath $filePath -Encoding UTF8
    
    Write-Host "[OK] Aggiornato: provincia-$code.html"
}

Write-Host ""
Write-Host "[DONE] Tutti i file provincia-*.html aggiornati"
