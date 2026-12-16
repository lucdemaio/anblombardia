#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""
Genera la pagina HTML degli eventi a partire dal JSON - PULITA SENZA SPAN ANNIDATI
Gli span per i link alle fanfare vengono aggiunti solo al runtime via JavaScript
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

def load_events():
    """Carica gli eventi dal JSON"""
    with open(JSON_FILE, 'r', encoding='utf-8') as f:
        return json.load(f)

def escape_html(text):
    """Escapa il testo HTML"""
    return (text
            .replace('&', '&amp;')
            .replace('<', '&lt;')
            .replace('>', '&gt;')
            .replace('"', '&quot;')
            .replace("'", '&#39;'))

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

        /* FANFARE MODAL STYLES */
        .fanfare-link {
            color: var(--color-cremisi);
            cursor: pointer;
            font-weight: 600;
            text-decoration: underline;
            transition: color 0.2s;
        }

        .fanfare-link:hover {
            color: var(--color-cremisi-dark);
        }

        .modal-overlay {
            display: none;
            position: fixed;
            top: 0;
            left: 0;
            right: 0;
            bottom: 0;
            background: rgba(0, 0, 0, 0.85);
            z-index: 1000;
            justify-content: center;
            align-items: center;
            cursor: pointer;
        }

        .modal-overlay.active {
            display: flex;
        }

        .modal-container {
            background: white;
            border-radius: 15px;
            padding: 30px;
            max-width: 600px;
            width: 90%;
            box-shadow: 0 20px 60px rgba(0, 0, 0, 0.3);
            animation: modalSlideIn 0.3s ease-out;
            cursor: default;
            max-height: 90vh;
            overflow-y: auto;
        }

        @keyframes modalSlideIn {
            from {
                opacity: 0;
                transform: scale(0.95);
            }
            to {
                opacity: 1;
                transform: scale(1);
            }
        }

        .modal-close {
            float: right;
            font-size: 28px;
            font-weight: 700;
            color: #999;
            cursor: pointer;
            transition: color 0.2s;
            border: none;
            background: none;
            padding: 0;
            width: 30px;
            height: 30px;
        }

        .modal-close:hover {
            color: var(--color-cremisi);
        }

        .fanfare-modal-title {
            font-size: 28px;
            color: var(--color-cremisi);
            margin: 20px 0;
            letter-spacing: 1px;
            font-weight: 700;
            clear: both;
        }

        .fanfare-modal-image {
            width: 100%;
            height: 350px;
            object-fit: cover;
            border-radius: 12px;
            border: 3px solid var(--color-cremisi);
            cursor: zoom-in;
            transition: transform 0.2s;
        }

        .fanfare-modal-image:hover {
            transform: scale(1.02);
        }

        .image-lightbox {
            display: none;
            position: fixed;
            top: 0;
            left: 0;
            right: 0;
            bottom: 0;
            background: rgba(0, 0, 0, 0.95);
            z-index: 2000;
            justify-content: center;
            align-items: center;
            cursor: pointer;
        }

        .image-lightbox.active {
            display: flex;
        }

        .lightbox-img {
            max-width: 90vw;
            max-height: 90vh;
            object-fit: contain;
            animation: zoomIn 0.3s ease-out;
        }

        @keyframes zoomIn {
            from {
                transform: scale(0.8);
                opacity: 0;
            }
            to {
                transform: scale(1);
                opacity: 1;
            }
        }

        .lightbox-close {
            position: absolute;
            top: 30px;
            right: 30px;
            font-size: 36px;
            color: white;
            cursor: pointer;
            transition: color 0.2s;
            background: none;
            border: none;
            padding: 0;
            width: 40px;
            height: 40px;
        }

        .lightbox-close:hover {
            color: var(--color-cremisi);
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

            .modal-container {
                padding: 20px;
                max-width: 95%;
            }

            .fanfare-modal-title {
                font-size: 22px;
            }

            .fanfare-modal-image {
                height: 250px;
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
                <button class="tab-button active" onclick="showMonth(1)">❄️ Gennaio</button>
                <button class="tab-button " onclick="showMonth(2)">❄️ Febbraio</button>
                <button class="tab-button " onclick="showMonth(3)">🌸 Marzo</button>
                <button class="tab-button " onclick="showMonth(4)">🌸 Aprile</button>
                <button class="tab-button " onclick="showMonth(5)">🌼 Maggio</button>
                <button class="tab-button " onclick="showMonth(6)">☀️ Giugno</button>
                <button class="tab-button " onclick="showMonth(7)">🌞 Luglio</button>
                <button class="tab-button " onclick="showMonth(8)">☀️ Agosto</button>
                <button class="tab-button " onclick="showMonth(9)">🍂 Settembre</button>
                <button class="tab-button " onclick="showMonth(10)">🍂 Ottobre</button>
                <button class="tab-button " onclick="showMonth(11)">🎄 Novembre</button>
                <button class="tab-button " onclick="showMonth(12)">🎄 Dicembre</button>
            </div>
'''
    
    # Genera le sezioni per ogni mese
    for month_num in range(1, 13):
        month_data = events_data.get(str(month_num))
        if not month_data:
            continue
        
        month_name = month_data.get('month', f'Mese {month_num}')
        emoji = month_emojis.get(month_name, '📅')
        
        display_style = 'block' if month_num == 1 else 'none'
        html += f'''
            <div id="month-{month_num}" style="display: {display_style};">
                <div class="section-title">{emoji} {month_name} 2026</div>
                <div class="events-list">
'''
        
        for event in month_data.get('events', []):
            day = event.get('day', '?')
            description = escape_html(event.get('description', ''))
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
        
        html += '''                </div>
            </div>
'''
    
    # Chiusura HTML e JAVASCRIPT
    html += '''
        </div>
    </div>

    <div class="info-box" style="margin-top: 40px; max-width: 1200px; margin-left: auto; margin-right: auto;">
        <h3>📌 NOTE IMPORTANTI</h3>
        <p>Gli eventi elencati sono estratti dal calendario ufficiale e soggetti a possibili modifiche. Si consiglia di consultare regolarmente i comunicati ufficiali inviati alle fanfare affiliate. Ultimo aggiornamento: 29 aprile 2026.</p>
    </div>

    <!-- MODAL PER VISUALIZZARE FANFARA -->
    <div class="modal-overlay" id="fanfareModal">
        <div class="modal-container" onclick="event.stopPropagation()">
            <button class="modal-close" onclick="closeFanfareModal()">&times;</button>
            <div class="modal-content">
                <h2 class="fanfare-modal-title" id="fanfareTitle">Fanfara</h2>
                <img class="fanfare-modal-image" id="fanfareImage" src="" alt="Fanfara" onclick="openImageLightbox()">
            </div>
        </div>
    </div>

    <!-- LIGHTBOX PER IMMAGINE INGRANDITA -->
    <div class="image-lightbox" id="imageLightbox" onclick="imageLightbox.classList.remove('active')">
        <button class="lightbox-close" onclick="closeLightbox()">&times;</button>
        <img class="lightbox-img" id="lightboxImg" src="" alt="Fanfara">
    </div>

    <script>
        // MAP DI FANFARE CON LOWERCASE KEYS
        const fanfareMap = {
            'abbiategrasso': { name: 'Abbiategrasso', file: 'abbiategrasso.jpg' },
            'bedizzole': { name: 'Bedizzole', file: 'bedizzole.jpg' },
            'bergamo': { name: 'Bergamo', file: 'bergamo.jpg' },
            'como': { name: 'Como', file: 'como.jpg' },
            'cremona': { name: 'Cremona', file: 'cremona.jpg' },
            'gavardo': { name: 'Gavardo', file: 'gavardo.jpg' },
            'lecco': { name: 'Lecco', file: 'lecco.jpg' },
            'legnano': { name: 'Legnano', file: 'legnano.jpg' },
            'lonate': { name: 'Lonate Pozzolo', file: 'lonate pozzolo.jpg' },
            'lonate pozzolo': { name: 'Lonate Pozzolo', file: 'lonate pozzolo.jpg' },
            'magenta': { name: 'Magenta', file: 'magenta.jpg' },
            'mantova': { name: 'Mantova', file: 'mantova.jpg' },
            'melzo': { name: 'Melzo', file: 'melzo.jpg' },
            'milano': { name: 'Milano', file: 'milano.jpg' },
            'morbegno': { name: 'Morbegno', file: 'morbegno.jpg' },
            'orzinuovi': { name: 'Orzinuovi', file: 'orzinuovi.jpg' },
            'palazzolo': { name: 'Palazzolo', file: 'palazzolo.jpg' },
            'roccafranca': { name: 'Roccafranca', file: 'roccafranca.jpg' },
            'seregno': { name: 'Seregno', file: 'seregno.jpg' },
            'sorisole': { name: 'Sorisole', file: 'sorisole.jpg' },
            'vergiate': { name: 'Vergiate', file: 'vergiate.jpg' },
            'viadana': { name: 'Viadana', file: 'viadana.jpg' },
            'piume del garda': { name: 'Piume del Garda', file: 'roccafranca.jpg' },
            'cava manara': { name: 'Cava Manara', file: 'gavardo.jpg' }
        };

        // FUNZIONE PER APRIRE MODAL DELLA FANFARA
        function openFanfareModal(fanfareName) {
            const fanfareLower = fanfareName.toLowerCase();
            const fanfara = fanfareMap[fanfareLower];
            
            if (fanfara) {
                document.getElementById('fanfareTitle').textContent = fanfara.name;
                document.getElementById('fanfareImage').src = 'images/fanfare/' + fanfara.file;
                document.getElementById('fanfareModal').classList.add('active');
                document.body.style.overflow = 'hidden';
            }
        }

        // FUNZIONE PER CHIUDERE MODAL
        function closeFanfareModal() {
            document.getElementById('fanfareModal').classList.remove('active');
            document.body.style.overflow = 'auto';
        }

        // FUNZIONE PER APRIRE LIGHTBOX IMMAGINE
        function openImageLightbox() {
            const img = document.getElementById('fanfareImage');
            document.getElementById('lightboxImg').src = img.src;
            document.getElementById('imageLightbox').classList.add('active');
        }

        // FUNZIONE PER CHIUDERE LIGHTBOX
        function closeLightbox() {
            document.getElementById('imageLightbox').classList.remove('active');
        }

        // CONTROLLO TASTIERA (ESC per chiudere)
        document.addEventListener('keydown', function(e) {
            if (e.key === 'Escape') {
                closeFanfareModal();
                closeLightbox();
            }
        });

        // FUNZIONE PER PROCESSARE DESCRIZIONI EVENTI - SOLO TESTO PURO, SENZA HTML
        function makeEventLinksClickable() {
            const eventDescriptions = document.querySelectorAll('.event-description:not(.processed)');
            
            eventDescriptions.forEach(description => {
                if (description.classList.contains('processed')) {
                    return;
                }

                let text = description.textContent; // Solo testo puro
                let hasChanges = false;
                
                // Per ogni fanfara nella map
                for (const [key, fanfara] of Object.entries(fanfareMap)) {
                    const patterns = [
                        new RegExp('Fanfara di ' + fanfara.name, 'gi'),
                        new RegExp('Fanfara ' + fanfara.name, 'gi'),
                        new RegExp('\\\\b' + fanfara.name + '\\\\b', 'gi')
                    ];
                    
                    patterns.forEach(pattern => {
                        if (pattern.test(text)) {
                            hasChanges = true;
                            text = text.replace(pattern, function(match) {
                                return `<span class="fanfare-link" onclick="openFanfareModal('${fanfara.name}')">${match}</span>`;
                            });
                        }
                    });
                }
                
                if (hasChanges) {
                    description.innerHTML = text;
                }
                description.classList.add('processed');
            });
        }

        // FUNZIONE PER VISUALIZZARE MESI
        function showMonth(monthNum) {
            for (let i = 1; i <= 12; i++) {
                const content = document.getElementById('month-' + i);
                if (content) {
                    content.style.display = 'none';
                }
            }
            
            const selected = document.getElementById('month-' + monthNum);
            if (selected) {
                selected.style.display = 'block';
            }
            
            const buttons = document.querySelectorAll('.tab-button');
            buttons.forEach((btn, idx) => {
                if (idx === monthNum - 1) {
                    btn.classList.add('active');
                } else {
                    btn.classList.remove('active');
                }
            });

            makeEventLinksClickable();
        }

        // CHIUDI MODAL CLICCANDO FUORI
        document.getElementById('fanfareModal').addEventListener('click', function(e) {
            if (e.target === this) {
                closeFanfareModal();
            }
        });

        // INIZIALIZZA AL CARICAMENTO PAGINA
        document.addEventListener('DOMContentLoaded', function() {
            makeEventLinksClickable();
        });
    </script>
</body>
</html>
'''
    
    return html

def main():
    """Main"""
    print("📝 Caricamento dati gli eventi...")
    events = load_events()
    
    print("🎨 Generazione HTML...")
    html_content = generate_html(events)
    
    print(f"💾 Salvataggio su {HTML_OUTPUT}...")
    with open(HTML_OUTPUT, 'w', encoding='utf-8') as f:
        f.write(html_content)
    
    print(f"✅ File generato con successo: {HTML_OUTPUT}")

if __name__ == '__main__':
    main()
