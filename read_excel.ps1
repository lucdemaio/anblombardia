# Script PowerShell per leggere il file Excel e convertirlo in CSV
$excelFile = "C:\Users\Luca\Desktop\anblombardia1\doc\Calendario2026 08-04.xlsm"
$outputCsv = "C:\Users\Luca\Desktop\anblombardia1\calendario_temp.csv"

# Crea istanza Excel
$excel = New-Object -ComObject Excel.Application
$excel.Visible = $false

try {
    # Apri il file
    $workbook = $excel.Workbooks.Open($excelFile)
    
    # Export a CSV (tipo 6 = Delimitato da virgola)
    $workbook.SaveAs($outputCsv, 6)
    
    Write-Host "File convertito: $outputCsv"
    
    # Chiudi il workbook
    $workbook.Close($false)
}
finally {
    $excel.Quit()
    [System.Runtime.InteropServices.Marshal]::ReleaseComObject($excel) | Out-Null
}
