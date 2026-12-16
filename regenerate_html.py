#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""
Genera la pagina HTML degli eventi a partire dal JSON
"""

import json
from pathlib import Path

WORKSPACE_PATH = Path(r'C:\Users\Luca\Desktop\anblombardia1')
JSON_FILE = WORKSPACE_PATH / 'events_data_complete.json'
HTML_OUTPUT = WORKSPACE_PATH / 'fanfare_eventi.html'

# Month emoji
month_emojis = {
    'Gennaio': '❄️', 'Febbraio': '❄️', 'Marzo': '🌸', 'Aprile': '🌸',
    'Maggio': '🌼', 'Giugno': '☀️', 'Luglio': '🌞', 'Agosto': '☀️',
    'Settembre': '🍂', 'Ottobre': '🍂', 'Novembre': '🎄', 'Dicembre': '🎄'
}

# Month numbers mapping
month_num_map = {
    'Gennaio': 1, 'Febbraio': 2, 'Marzo': 3, 'Aprile': 4,
    'Maggio': 5, 'Giugno': 6, 'Luglio': 7, 'Agosto': 8,
    'Settembre': 9, 'Ottobre': 10, 'Novembre': 11, 'Dicembre': 12
}

def load_events():
    """Carica gli eventi dal JSON"""
    with open(JSON_FILE, 'r', encoding='utf-8') as f:
        return json.load(f)

def generate_html(events_data):
    """Genera il codice HTML della pagina"""
    
    html = '''<!DOCTYPE html>
<html lang="it">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Eventi in programma 2026 - ANB Lombardia</title>
    <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css">
    <style>
        :root {
            --color-cremisi: #C41E3A;
            --color-cremisi-dark: #8B1726;
            --color-cremisi-light: #E74C3C;
        }

        * {
            margin: 0;
            padding: 0;
            box-sizing: border-box;
        }

        body {
            font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
            background: linear-gradient(135deg, #f5f5f5 0%, #e8e8e8 100%);
            padding: 40px;
            color: #333;
        }

        .header {
            background: linear-gradient(135deg, var(--color-cremisi) 0%, var(--color-cremisi-dark) 100%);
            color: white;
            padding: 35px;
            border-radius: 15px;
            margin-bottom: 40px;
            box-shadow: 0 10px 40px rgba(196, 30, 58, 0.25);
            animation: slideInDown 0.6s ease-out;
        }

        .header h1 {
            font-size: 32px;
            margin-bottom: 10px;
            letter-spacing: 1px;
            font-weight: 700;
            text-shadow: 2px 2px 4px rgba(0, 0, 0, 0.2);
        }

        .header p {
            font-size: 15px;
            opacity: 0.95;
            line-height: 1.6;
        }

        .container {
            max-width: 1200px;
            margin: 0 auto;
        }

        .download-section {
            display: flex;
            gap: 15px;
            margin-bottom: 40px;
            flex-wrap: wrap;
        }

        .download-btn {
            background: linear-gradient(135deg, var(--color-cremisi) 0%, var(--color-cremisi-dark) 100%);
            color: white;
            padding: 12px 24px;
            border-radius: 8px;
            text-decoration: none;
            font-size: 14px;
            font-weight: 600;
            display: inline-flex;
            align-items: center;
            gap: 8px;
            transition: transform 0.2s, box-shadow 0.2s;
        }

        .download-btn:hover {
            transform: translateY(-2px);
            box-shadow: 0 5px 15px rgba(196, 30, 58, 0.4);
        }

        .content {
            background: white;
            border-radius: 12px;
            padding: 30px;
            box-shadow: 0 5px 20px rgba(0, 0, 0, 0.1);
        }

        .content h1 {
            color: var(--color-cremisi);
            margin-bottom: 30px;
            font-size: 28px;
        }

        .tabs {
            display: flex;
            gap: 10px;
            margin-bottom: 30px;
            flex-wrap: wrap;
            border-bottom: 2px solid #e0e0e0;
            padding-bottom: 15px;
        }

        .tab-button {
            background: #f0f0f0;
            border: none;
            padding: 12px 20px;
            border-radius: 8px 8px 0 0;
            cursor: pointer;
            font-weight: 600;
            font-size: 14px;
            color: #666;
            transition: all 0.3s;
        }

        .tab-button.active {
            background: var(--color-cremisi);
            color: white;
        }

        .tab-button:hover {
            background: var(--color-cremisi-light);
            color: white;
        }

        .section-title {
            background: linear-gradient(135deg, var(--color-cremisi) 0%, var(--color-cremisi-dark) 100%);
            color: white;
            padding: 15px 20px;
            border-radius: 8px;
            font-size: 18px;
            font-weight: 700;
            margin: 30px 0 20px 0;
        }

        .events-list {
            display: grid;
            gap: 15px;
        }

        .event-item {
            background: linear-gradient(135deg, #f9f9f9 0%, #ffffff 100%);
            border-left: 5px solid var(--color-cremisi);
            padding: 15px 20px;
            border-radius: 8px;
            display: flex;
            gap: 20px;
            align-items: flex-start;
            transition: transform 0.2s, box-shadow 0.2s;
        }

        .event-item:hover {
            transform: translateX(5px);
            box-shadow: 0 5px 15px rgba(196, 30, 58, 0.1);
        }

        .event-day {
            background: var(--color-cremisi);
            color: white;
            font-size: 18px;
            font-weight: 700;
            padding: 8px 12px;
            border-radius: 6px;
            min-width: 50px;
            text-align: center;
        }

        .event-content {
            flex: 1;
        }

        .event-description {
            font-size: 15px;
            line-height: 1.5;
            color: #333;
        }

        .event-abroad {
            display: inline-block;
            background: #FFD700;
            color: #333;
            padding: 4px 8px;
            border-radius: 4px;
            font-size: 12px;
            font-weight: 600;
            margin-top: 8px;
        }

        .info-box {
            background: linear-gradient(135deg, #fff9e6 0%, #fffef0 100%);
            border-left: 5px solid #FFA500;
            padding: 20px;
            border-radius: 8px;
            margin-top: 40px;
        }

        .info-box h3 {
            color: var(--color-cremisi);
            margin-bottom: 10px;
        }

        .info-box p {
            line-height: 1.6;
            color: #555;
        }

        @keyframes slideInDown {
            from {
                opacity: 0;
                transform: translateY(-20px);
            }
            to {
                opacity: 1;
                transform: translateY(0);
            }
        }

        @media (max-width: 768px) {
            .header h1 {
                font-size: 24px;
            }
            .download-section {
                flex-direction: column;
            }
            .event-item {
                flex-direction: column;
            }
        }
    </style>
</head>
<body>
    <div class="header">
        <h1>📅 Eventi in Programma 2026 - ANB Lombardia</h1>
        <p>Calendario completo degli eventi delle fanfare affiliate dell'Associazione Nazionale Bersaglieri della Lombardia</p>
    </div>

    <div class="container">
        <div class="download-section">
            <a href="events_pdf_all.pdf" class="download-btn" download>
                <i class="fas fa-download"></i> Scarica PDF Completo
            </a>
            <a href="events_pdf_by_month.pdf" class="download-btn" download>
                <i class="fas fa-calendar"></i> Scarica PDF per Mese
            </a>
            <a href="events_pdf_by_band.pdf" class="download-btn" download>
                <i class="fas fa-music"></i> Scarica PDF per Fanfara
            </a>
            <a href="doc/Calendario2026 08-04.xlsm" class="download-btn" download>
                <i class="fas fa-file-excel"></i> Scarica File Excel
            </a>
        </div>

        <div class="content">
            <h1>ℹ️ Calendario 2026</h1>

            <div class="tabs">
'''
    
    # Aggiungi bottoni per i mesi
    months_sorted = sorted(events_data.keys(), key=lambda x: month_num_map[events_data[x]['month']])
    
    for idx, month_key in enumerate(months_sorted, 1):
        month_name = events_data[month_key]['month']
        emoji = month_emojis.get(month_name, '📅')
        active = 'active' if idx == 1 else ''
        html += f'                <button class="tab-button {active}" onclick="showMonth({idx})">{emoji} {month_name}</button>\n'
    
    html += '            </div>\n\n'
    
    # Aggiungi il contenuto dei mesi
    for idx, month_key in enumerate(months_sorted, 1):
        month_name = events_data[month_key]['month']
        emoji = month_emojis.get(month_name, '📅')
        display_style = 'display: block;' if idx == 1 else 'display: none;'
        
        html += f'            <div id="month-{idx}" style="{display_style}">\n'
        html += f'                <div class="section-title">{emoji} {month_name} 2026</div>\n'
        html += '                <div class="events-list">\n'
        
        events = events_data[month_key]['events']
        
        if events:
            # Ordina gli eventi per giorno
            events_sorted = sorted(events, key=lambda e: e['day'])
            
            for event in events_sorted:
                day = event['day']
                description = event['description']
                is_abroad = event.get('is_abroad', False)
                
                abroad_badge = '<span class="event-abroad">🌍 ESTERO</span>' if is_abroad else ''
                
                html += f'''                    <div class="event-item">
                        <div class="event-day">{day}</div>
                        <div class="event-content">
                            <div class="event-description">{description}</div>
                            {abroad_badge}
                        </div>
                    </div>
'''
        else:
            html += '                    <p>Nessun evento in programma per questo mese.</p>\n'
        
        html += '                </div>\n'
        html += '            </div>\n\n'
    
    html += '''        </div>
    </div>

    <div class="info-box" style="margin-top: 40px; max-width: 1200px; margin-left: auto; margin-right: auto;">
        <h3>📌 NOTE IMPORTANTI</h3>
        <p>Gli eventi elencati sono estratti dal calendario ufficiale e soggetti a possibili modifiche. Si consiglia di consultare regolarmente i comunicati ufficiali inviati alle fanfare affiliate. Ultimo aggiornamento: 29 aprile 2026.</p>
    </div>

    <script>
        function showMonth(monthNum) {
            // Hide all month contents
            for (let i = 1; i <= 12; i++) {
                const content = document.getElementById(`month-${i}`);
                if (content) {
                    content.style.display = 'none';
                }
            }
            
            // Show selected month
            const selected = document.getElementById(`month-${monthNum}`);
            if (selected) {
                selected.style.display = 'block';
            }
            
            // Update button styles
            const buttons = document.querySelectorAll('.tab-button');
            buttons.forEach((btn, idx) => {
                if (idx === monthNum - 1) {
                    btn.classList.add('active');
                } else {
                    btn.classList.remove('active');
                }
            });
        }
    </script>
</body>
</html>
'''
    
    return html

def main():
    print("Caricamento dati JSON...")
    events_data = load_events()
    
    print("Generazione pagina HTML...")
    html_content = generate_html(events_data)
    
    print(f"Salvataggio HTML in: {HTML_OUTPUT}")
    with open(HTML_OUTPUT, 'w', encoding='utf-8') as f:
        f.write(html_content)
    
    print("✅ Pagina HTML rigenerata con successo!")
    
    # Stampa statistiche
    total_events = sum(len(month['events']) for month in events_data.values())
    print(f"\n📊 Statistiche:")
    print(f"  Mesi: {len(events_data)}")
    print(f"  Totale eventi: {total_events}")

if __name__ == '__main__':
    main()
