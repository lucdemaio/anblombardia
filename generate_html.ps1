$imgDir = 'C:\Users\User\Desktop\anblombardia1\img'
$jsonFile = Join-Path $imgDir 'allData.json'

# Leggi il JSON
$json = Get-Content $jsonFile -Encoding UTF8 | ConvertFrom-Json

# Template HTML
$htmlTemplate = @'
<!DOCTYPE html>
<html lang="it">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <meta name="description" content="Provincia di {PROVINCIA_NAME} - ANB Regione Lombardia">
    <meta name="keywords" content="{PROVINCIA_NAME}, ANB, Bersaglieri, Provincia">
    <title>{PROVINCIA_NAME} - Provincia ANB 2026</title>
    <link rel="icon" href="../images/L.png" type="image/png">
    <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css">
    <link rel="stylesheet" href="../css/style.css">
    <style>
        :root {
            --color-cremisi: #C41E3A;
            --color-cremisi-dark: #8B1726;
            --color-cremisi-light: #E74C3C;
        }

        body {
            background: #f8f9fa;
        }

        .provincia-container {
            padding-top: 70px;
            min-height: 100vh;
            background: #f8f9fa;
        }

        .provincia-header {
            background: linear-gradient(135deg, rgba(255, 255, 255, 0.95), rgba(255, 255, 255, 0.9));
            padding: 30px 40px;
            box-shadow: 0 4px 20px rgba(196, 30, 58, 0.15);
            border-bottom: 2px solid rgba(196, 30, 58, 0.2);
            backdrop-filter: blur(10px);
            display: flex;
            justify-content: space-between;
            align-items: center;
        }

        .provincia-header h1 {
            font-size: 32px;
            color: var(--color-cremisi);
            letter-spacing: 1px;
            font-weight: 700;
            text-transform: uppercase;
        }

        .back-button {
            background: linear-gradient(135deg, rgba(196, 30, 58, 0.1), rgba(196, 30, 58, 0.05));
            color: var(--color-cremisi);
            border: 2px solid var(--color-cremisi);
            padding: 11px 22px;
            border-radius: 10px;
            text-decoration: none;
            font-size: 13px;
            font-weight: 700;
            cursor: pointer;
            transition: all 0.4s cubic-bezier(0.34, 1.56, 0.64, 1);
            text-transform: uppercase;
            letter-spacing: 0.5px;
        }

        .back-button:hover {
            background: var(--color-cremisi);
            color: white;
            transform: translateY(-3px);
            box-shadow: 0 12px 30px rgba(196, 30, 58, 0.3);
        }

        .provincia-content {
            padding: 40px;
            max-width: 1200px;
            margin: 0 auto;
        }

        .section-title {
            font-size: 16px;
            font-weight: 700;
            color: white;
            text-transform: uppercase;
            letter-spacing: 1px;
            background: linear-gradient(135deg, var(--color-cremisi), var(--color-cremisi-light));
            padding: 14px 18px;
            border-radius: 10px;
            margin-top: 30px;
            margin-bottom: 15px;
            text-shadow: 0 2px 4px rgba(0, 0, 0, 0.2);
        }

        .section-title:first-child {
            margin-top: 0;
        }

        .table-container {
            background: linear-gradient(135deg, rgba(196, 30, 58, 0.05), rgba(196, 30, 58, 0.02));
            border-radius: 12px;
            padding: 20px;
            border: 1px solid rgba(196, 30, 58, 0.15);
            overflow-x: auto;
            backdrop-filter: blur(10px);
            margin-bottom: 30px;
        }

        table {
            width: 100%;
            border-collapse: collapse;
            color: #333;
            font-size: 13px;
        }

        thead {
            background: linear-gradient(135deg, var(--color-cremisi), var(--color-cremisi-light));
        }

        th {
            padding: 14px;
            text-align: left;
            font-weight: 700;
            font-size: 12px;
            text-transform: uppercase;
            letter-spacing: 0.8px;
            color: white;
            text-shadow: 0 2px 4px rgba(0, 0, 0, 0.2);
        }

        td {
            padding: 12px 14px;
            border-bottom: 1px solid rgba(196, 30, 58, 0.1);
            font-weight: 600;
            color: #333;
        }

        tbody tr {
            transition: all 0.3s ease;
        }

        tbody tr:hover {
            background: rgba(196, 30, 58, 0.08);
        }

        tbody tr:last-child td {
            border-bottom: none;
            font-weight: 700;
            background: rgba(196, 30, 58, 0.05);
        }

        .email-link {
            color: var(--color-cremisi);
            text-decoration: none;
            word-break: break-all;
        }

        .email-link:hover {
            text-decoration: underline;
        }

        @media (max-width: 768px) {
            .provincia-header {
                flex-direction: column;
                gap: 15px;
                padding: 20px;
            }

            .provincia-header h1 {
                font-size: 24px;
            }

            .provincia-content {
                padding: 20px;
            }

            table {
                font-size: 12px;
            }

            th, td {
                padding: 8px;
            }
        }
    </style>
</head>
<body id="body-main">
    <!-- PARTICLE BACKGROUND -->
    <div id="particleContainer" class="particle-container"></div>

    <!-- HEADER/NAV -->
    <header class="header" id="mainHeader">
        <div class="header-glow"></div>
        <nav class="navbar">
            <div class="nav-container">
                <div class="nav-logo">
                    <div class="logo-wrapper">
                        <img src="../images/logoC.png" alt="Logo ANB" class="logo-left logo-glow">
                        <span class="brand-name">ANB Lombardia</span>
                        <img src="../images/logoD.png" alt="Logo Bersaglieri" class="logo-right logo-glow">
                    </div>
                </div>
                <button class="menu-toggle" id="menuToggle">
                    <span></span>
                    <span></span>
                    <span></span>
                </button>
                <ul class="nav-menu" id="navMenu">
                    <li><a href="../index.html" class="nav-link" data-text="Home">Home</a></li>
                    <li><a href="../ChiSiamo.html" class="nav-link" data-text="Chi Siamo">Chi Siamo</a></li>
                    <li class="dropdown">
                        <a href="../Province.html" class="nav-link active" data-text="Province">Province <i class="fas fa-chevron-down"></i></a>
                        <div class="dropdown-menu">
                            <a href="../Province.html">Sezioni province</a>
                            <a href="../Province_HTML.html">Consigli direttivi province</a>
                            <a href="../Documenti.html">Documenti</a>
                        </div>
                    </li>
                    <li><a href="../Sezioni.html" class="nav-link" data-text="Sezioni">Sezioni</a></li>
                    <li class="dropdown">
                        <a href="#reggimenti" class="nav-link" data-text="Reggimenti">Reggimenti <i class="fas fa-chevron-down"></i></a>
                        <div class="dropdown-menu">
                            <a href="https://www.assobersaglieri.it/22295-2/" target="_blank">1. Reggimento</a>
                            <a href="https://www.assobersaglieri.it/3-reggimento-2/" target="_blank">3. Reggimento</a>
                            <a href="https://www.assobersaglieri.it/6-reggimento-2/" target="_blank">6. Reggimento</a>
                            <a href="https://www.assobersaglieri.it/7-reggimento-2/" target="_blank">7. Reggimento</a>
                            <a href="https://www.assobersaglieri.it/8-reggimento-2/" target="_blank">8. Reggimento</a>
                            <a href="https://www.assobersaglieri.it/11-reggimento-2/" target="_blank">11. Reggimento</a>
                        </div>
                    </li>
                    <li class="dropdown">
                        <a href="#fanfare" class="nav-link" data-text="Fanfare">Fanfare <i class="fas fa-chevron-down"></i></a>
                        <div class="dropdown-menu">
                            <a href="../doc/TABELLA FANFARE.pdf" target="_blank">Le Nostre Fanfare</a>
                            <a href="../doc/FANFARE_RADUNO_REGIONALI.pdf" target="_blank">Fanfare Raduni Regionali</a>
                            <a href="../Moduli.html">Moduli e Documenti</a>
                            <a href="../Fanfare_calendario.html" target="_blank">Eventi in programma</a>
                            <a href="https://www.anbprovmilano.it/Musica.html" target="_blank">Le Nostre Musiche</a>
                        </div>
                    </li>
                    <li class="dropdown">
                        <a href="../Documenti.html" class="nav-link" data-text="Raduni">Raduni <i class="fas fa-chevron-down"></i></a>
                        <div class="dropdown-menu">
                            <a href="../Documenti.html">Raduni Nazionale</a>
                            <a href="../Documenti.html">Raduni Regione Lombardia</a>
                        </div>
                    </li>
                    <li class="dropdown">
                        <a href="#normativa" class="nav-link" data-text="Normativa">Normativa <i class="fas fa-chevron-down"></i></a>
                        <div class="dropdown-menu">
                            <a href="https://www.assobersaglieri.it/statuto-dellassociazione-nazionale-bersaglieri/" target="_blank">STATUTO</a>
                            <a href="https://www.assobersaglieri.it/wp-content/uploads/2024/03/Regolamento_2021_agg_marzo_2024.pdf" target="_blank">R.E.S.</a>
                            <a href="https://www.assobersaglieri.it/direttiva-gruppi/" target="_blank">DIRETTIVA GRUPPI</a>
                            <a href="https://www.assobersaglieri.it/guida-organizzativa-cerimonie-anb/" target="_blank">CERIMONIE ANB</a>
                            <a href="https://www.assobersaglieri.it/manuale-logo-anb/" target="_blank">MANUALE LOGO ANB</a>
                        </div>
                    </li>
                    <li><a href="https://www.anbprovmilano.it/Bersaglieri%20e%20la%20Storia/Storia/Bersaglieri.html" target="_blank" class="nav-link" data-text="Storia">Storia</a></li>
                    <li class="dropdown">
                        <a href="../News_HTML.html" class="nav-link" data-text="Notizie">Notizie <i class="fas fa-chevron-down"></i></a>
                        <div class="dropdown-menu">
                            <a href="../News_HTML.html">Notizie 2026</a>
                            <a href="../News.html">News PDF Viewer</a>
                        </div>
                    </li>
                    <li class="dropdown">
                        <a href="../Download.html" class="nav-link" data-text="Download">Download <i class="fas fa-chevron-down"></i></a>
                        <div class="dropdown-menu">
                            <a href="../Moduli.html">Moduli Fanfare e Sezioni</a>
                            <a href="../Download.html">Moduli</a>
                            <a href="../Documenti.html">Circolari e Raduni</a>
                        </div>
                    </li>
                    <li><a href="https://webmail.aruba.it" target="_blank" class="nav-link" data-text="Mail"><i class="fas fa-envelope"></i></a></li>
                    <li><a href="https://wa.me/393355395949" target="_blank" class="nav-link whatsapp neon-link" data-text="WhatsApp"><i class="fab fa-whatsapp"></i></a></li>
                </ul>
            </div>
        </nav>
    </header>

    <!-- MAIN CONTENT -->
    <div class="provincia-container">
        <div class="provincia-header">
            <h1>Provincia di {PROVINCIA_NAME}</h1>
            <a href="../Province_HTML.html" class="back-button">INDIETRO</a>
        </div>

        <div class="provincia-content">
            {CONTENT}
        </div>
    </div>

    <script src="../js/script.js"></script>
    <script>
        document.addEventListener('DOMContentLoaded', function() {
            const menuToggle = document.getElementById('menuToggle');
            const navMenu = document.getElementById('navMenu');
            
            if (menuToggle && navMenu) {
                menuToggle.addEventListener('click', function() {
                    navMenu.classList.toggle('active');
                    menuToggle.classList.toggle('active');
                });

                navMenu.querySelectorAll('.nav-link').forEach(link => {
                    link.addEventListener('click', function() {
                        navMenu.classList.remove('active');
                        menuToggle.classList.remove('active');
                    });
                });
            }
        });
    </script>
</body>
</html>
'@

# Genera file HTML per ogni provincia
$codes = @('bg', 'bs', 'co', 'cr', 'lc', 'lo', 'mb', 'mi', 'mn', 'pv', 'so', 'va')

foreach ($code in $codes) {
    if (-not $json.$code) {
        Write-Host "[SKIP] Code $code not found in JSON"
        continue
    }

    $provinceData = $json.$code
    $provinceName = $provinceData.name
    $tableData = $provinceData.tableData

    Write-Host "[PROCESS] Generando provincia-$code.html ($provinceName)"

    # Costruisci il contenuto della tabella
    $tableHtml = @'
        <div class="section-title">Sezioni della provincia</div>
        <div class="table-container">
            <table>
                <thead>
                    <tr>
                        <th>Sezione</th>
                        <th>Iscritti</th>
                        <th>Ord.e Ben.</th>
                        <th>Presidente</th>
                        <th>Email</th>
                    </tr>
                </thead>
                <tbody>
'@

    # Aggiungi righe della tabella (salta la prima riga che è il titolo della provincia)
    foreach ($row in $tableData | Select-Object -Skip 1) {
        if ($row.Count -eq 5) {
            $sezione = $row[0]
            $iscritti = $row[1]
            $ordben = $row[2]
            $presidente = $row[3]
            $email = $row[4]

            # Se è una riga vuota con totali, formattala diversamente
            if ([string]::IsNullOrWhiteSpace($sezione)) {
                $tableHtml += "                    <tr>`n"
            } else {
                $tableHtml += "                    <tr>`n"
            }

            # Sezione
            $tableHtml += "                        <td>$sezione</td>`n"
            # Iscritti
            $tableHtml += "                        <td>$iscritti</td>`n"
            # Ord.e Ben.
            $tableHtml += "                        <td>$ordben</td>`n"
            # Presidente
            $tableHtml += "                        <td>$presidente</td>`n"
            # Email
            if ($email -match '@') {
                $tableHtml += "                        <td><a href='mailto:$email' class='email-link'>$email</a></td>`n"
            } else {
                $tableHtml += "                        <td>$email</td>`n"
            }

            $tableHtml += "                    </tr>`n"
        }
    }

    $tableHtml += @'
                </tbody>
            </table>
        </div>
'@

    # Sostituisci nel template
    $finalHtml = $htmlTemplate.Replace('{PROVINCIA_NAME}', $provinceName)
    $finalHtml = $finalHtml.Replace('{CONTENT}', $tableHtml)

    # Salva il file
    $htmlFile = Join-Path $imgDir "provincia-$code.html"
    $finalHtml | Out-File -FilePath $htmlFile -Encoding UTF8

    Write-Host "[OK] Salvato: provincia-$code.html"
}

Write-Host ""
Write-Host "[DONE] Generazione HTML completata"
