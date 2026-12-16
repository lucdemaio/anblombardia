# Script per estrarre dati da tutti i file OCR DOCX
[System.Reflection.Assembly]::LoadWithPartialName('System.IO.Compression') | Out-Null
[System.Reflection.Assembly]::LoadWithPartialName('System.IO.Compression.FileSystem') | Out-Null

$imgDir = 'C:\Users\User\Desktop\anblombardia1\img'
$tempDir = 'C:\Users\User\Desktop\anblombardia1\temp_extract_all'

if (Test-Path $tempDir) { Remove-Item $tempDir -Recurse -Force }
New-Item -ItemType Directory $tempDir -Force | Out-Null

$province = @(
    @{ code = 'bg'; name = 'Bergamo' },
    @{ code = 'bs'; name = 'Brescia' },
    @{ code = 'co'; name = 'Como' },
    @{ code = 'cr'; name = 'Cremona' },
    @{ code = 'lc'; name = 'Lecco' },
    @{ code = 'lo'; name = 'Lodi' },
    @{ code = 'mb'; name = 'Monza' },
    @{ code = 'mi'; name = 'Milano' },
    @{ code = 'mn'; name = 'Mantova' },
    @{ code = 'pv'; name = 'Pavia' },
    @{ code = 'so'; name = 'Sondrio' },
    @{ code = 'va'; name = 'Varese' }
)

$allData = @{}

foreach ($prov in $province) {
    $docxFile = Join-Path $imgDir "provincia-$($prov.code).ocr.docx"
    
    if (-not (Test-Path $docxFile)) {
        Write-Host "[SKIP] $($prov.name): File not found"
        continue
    }
    
    try {
        $zip = [System.IO.Compression.ZipFile]::OpenRead($docxFile)
        $docEntry = $zip.Entries | Where-Object { $_.Name -eq 'document.xml' }
        
        if (-not $docEntry) {
            Write-Host "[SKIP] $($prov.name): No document.xml"
            $zip.Dispose()
            continue
        }
        
        $docStream = $docEntry.Open()
        $tempXmlPath = Join-Path $tempDir "temp_$($prov.code).xml"
        $fileStream = [System.IO.File]::Create($tempXmlPath)
        $docStream.CopyTo($fileStream)
        $fileStream.Close()
        $docStream.Close()
        $zip.Dispose()
        
        # Leggi XML
        [xml]$xmlContent = Get-Content $tempXmlPath -Encoding UTF8
        
        # Estrai tabella
        $tables = $xmlContent.GetElementsByTagName('w:tbl')
        
        if ($tables.Count -eq 0) {
            Write-Host "[SKIP] $($prov.name): No tables"
            continue
        }
        
        $table = $tables[0]
        $rows = $table.GetElementsByTagName('w:tr')
        $tableData = @()
        
        foreach ($row in $rows) {
            $cells = $row.GetElementsByTagName('w:tc')
            $cellTexts = @()
            
            foreach ($cell in $cells) {
                $cellText = ''
                foreach ($para in $cell.GetElementsByTagName('w:p')) {
                    foreach ($run in $para.GetElementsByTagName('w:t')) {
                        $cellText += $run.InnerText
                    }
                }
                $cellTexts += $cellText.Trim()
            }
            $tableData += , $cellTexts
        }
        
        $allData[$prov.code] = @{
            name = $prov.name
            tableData = $tableData
        }
        
        Write-Host "[OK] $($prov.name): $($rows.Count) rows"
        Remove-Item $tempXmlPath -Force
        
    } catch {
        Write-Host "[ERROR] $($prov.name): $_"
    }
}

Write-Host ""
Write-Host "=== RISULTATI ===" 
Write-Host "Province elaborate: $($allData.Count) su 12"

if ($allData.Count -gt 0) {
    foreach ($code in $allData.Keys | Select-Object -First 3) {
        $data = $allData[$code]
        Write-Host ""
        Write-Host "PROVINCIA: $($data.name)" 
        Write-Host "Righe: $($data.tableData.Count)"
        if ($data.tableData.Count -gt 1) {
            Write-Host "Header: " ($data.tableData[0] -join ' | ')
            if ($data.tableData.Count -gt 2) {
                Write-Host "Row 1: " ($data.tableData[1] -join ' | ')
            }
        }
    }
}

Remove-Item $tempDir -Recurse -Force -ErrorAction SilentlyContinue

# Salva dati
$allData | ConvertTo-Json -Depth 10 | Out-File -FilePath "$imgDir\allData.json" -Encoding UTF8
Write-Host ""
Write-Host "[DONE] Dati salvati in: allData.json"
