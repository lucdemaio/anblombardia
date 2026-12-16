# Script avanzato per estrarre email da PDF
$pdfPath = "C:\Users\User\Desktop\anblombardia1\doc\-Organigranna regionale.pdf"
$outputFile = "C:\Users\User\Desktop\anblombardia1\emails_extracted.txt"

# Leggiamo il file
$bytes = [System.IO.File]::ReadAllBytes($pdfPath)

# Estraggo solo caratteri stampabili ASCII
$printable = ""
foreach ($byte in $bytes) {
    if (($byte -ge 32 -and $byte -le 126) -or ($byte -eq 10) -or ($byte -eq 13)) {
        $printable += [char]$byte
    }
}

# Pattern per cercare email (più rigoroso)
$emailPattern = '[a-zA-Z0-9._%+-]+@[a-zA-Z]{2,}\.[a-zA-Z]{2,}'
$matches = [regex]::Matches($printable, $emailPattern)

# Filtra email valide (scarta quelle che sembrano rumore)
$emails = @()
foreach ($match in $matches) {
    $email = $match.Value
    # Valida che sia una email sensata
    if ($email -match '^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$') {
        # Scarta email che sembrano casuali (lunghezza moderata e hanno senso)
        if ($email.Length -le 100) {
            $emails += $email
        }
    }
}

$emails = $emails | Sort-Object -Unique

# Risultati
$output = @()
$output += "EMAIL RECUPERATE DAL PDF"
$output += "Organigramma Regionale"
$output += "======================"
$output += ""

if ($emails.Count -gt 0) {
    $emails | ForEach-Object {
        $output += $_
    }
    $output += ""
    $output += "Totale: $($emails.Count) indirizzi email trovati"
} else {
    $output += "Nessuna email valida trovata"
}

# Salva risultati
$output | Out-File -FilePath $outputFile -Encoding UTF8 -Force

# Visualizza
Write-Host ""
$output | ForEach-Object { Write-Host $_ }
Write-Host ""
Write-Host "Risultati salvati in: $outputFile" -ForegroundColor Cyan
