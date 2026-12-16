import json
from pathlib import Path

# Load events data
with open('events_data.json', 'r', encoding='utf-8') as f:
    events = json.load(f)

months_it = {1: 'Gennaio', 2: 'Febbraio', 3: 'Marzo', 4: 'Aprile', 5: 'Maggio', 6: 'Giugno',
             7: 'Luglio', 8: 'Agosto', 9: 'Settembre', 10: 'Ottobre', 11: 'Novembre', 12: 'Dicembre'}

month_emoji = {1: '❄️', 2: '❄️', 3: '🌸', 4: '🌸', 5: '🌼', 6: '☀️', 
               7: '🌞', 8: '☀️', 9: '🍂', 10: '🍂', 11: '🎄', 12: '🎄'}

# Generate HTML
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

        .month-selector {
            background: white;
            padding: 25px;
            border-radius: 12px;
            box-shadow: 0 4px 15px rgba(196, 30, 58, 0.1);
            margin-bottom: 35px;
            animation: slideInDown 0.5s ease-out 0.1s both;
        }

        .month-selector h3 {
            color: var(--color-cremisi);
            font-size: 16px;
            font-weight: 700;
            margin-bottom: 15px;
        }

        .month-buttons {
            display: grid;
            grid-template-columns: repeat(auto-fit, minmax(70px, 1fr));
            gap: 10px;
        }

        .month-btn {
            padding: 12px 10px;
            border: 2px solid var(--color-cremisi);
            background: white;
            color: var(--color-cremisi);
            border-radius: 8px;
            font-weight: 600;
            cursor: pointer;
            transition: all 0.3s ease;
            font-size: 11px;
            text-align: center;
            min-height: 45px;
            display: flex;
            align-items: center;
            justify-content: center;
            flex-direction: column;
        }

        .month-btn:hover {
            transform: translateY(-2px);
            box-shadow: 0 6px 15px rgba(196, 30, 58, 0.2);
        }

        .month-btn.active {
            background: linear-gradient(135deg, var(--color-cremisi), var(--color-cremisi-dark));
            color: white;
            box-shadow: 0 8px 20px rgba(196, 30, 58, 0.3);
            transform: scale(1.05);
        }

        .month-btn .emoji {
            font-size: 16px;
            margin-bottom: 4px;
        }

        .info-box {
            background: white;
            padding: 25px;
            border-radius: 12px;
            border-left: 5px solid var(--color-cremisi);
            margin-bottom: 35px;
            box-shadow: 0 4px 15px rgba(196, 30, 58, 0.1);
            animation: fadeInScale 0.6s ease-out;
        }

        .info-box h3 {
            color: var(--color-cremisi);
            margin-bottom: 10px;
            font-size: 16px;
            font-weight: 700;
        }

        .info-box p {
            color: #666;
            font-size: 14px;
            line-height: 1.7;
        }

        .month-content {
            display: none;
            animation: fadeInScale 0.4s ease-out;
        }

        .month-content.active {
            display: block;
        }

        .section-title {
            color: var(--color-cremisi);
            font-size: 24px;
            font-weight: 700;
            margin: 30px 0 20px 0;
            padding-bottom: 12px;
            border-bottom: 3px solid var(--color-cremisi);
            display: flex;
            align-items: center;
            animation: slideInLeft 0.5s ease-out;
        }

        .section-title::before {
            content: '';
            width: 8px;
            height: 8px;
            background: var(--color-cremisi);
            border-radius: 50%;
            margin-right: 15px;
        }

        .events-timeline {
            margin: 20px 0;
        }

        .event-card {
            background: white;
            border-radius: 12px;
            padding: 20px;
            margin-bottom: 15px;
            box-shadow: 0 4px 15px rgba(196, 30, 58, 0.1);
            border: 1px solid rgba(196, 30, 58, 0.15);
            border-left: 5px solid var(--color-cremisi);
            transition: all 0.3s cubic-bezier(0.34, 1.56, 0.64, 1);
            position: relative;
            overflow: hidden;
        }

        .event-card::before {
            content: '';
            position: absolute;
            top: 0;
            left: 0;
            right: 0;
            height: 3px;
            background: linear-gradient(90deg, var(--color-cremisi), transparent);
            opacity: 0;
            transition: opacity 0.3s ease;
        }

        .event-card:hover {
            transform: translateX(8px);
            box-shadow: 0 10px 30px rgba(196, 30, 58, 0.2);
        }

        .event-card:hover::before {
            opacity: 1;
        }

        .event-date {
            display: inline-block;
            background: linear-gradient(135deg, var(--color-cremisi), var(--color-cremisi-dark));
            color: white;
            padding: 8px 14px;
            border-radius: 8px;
            font-size: 11px;
            font-weight: 700;
            margin-bottom: 10px;
            box-shadow: 0 3px 10px rgba(196, 30, 58, 0.25);
        }

        .event-description {
            color: #666;
            font-size: 14px;
            line-height: 1.6;
            word-wrap: break-word;
        }

        @keyframes slideInDown {
            from { opacity: 0; transform: translateY(-30px); }
            to { opacity: 1; transform: translateY(0); }
        }

        @keyframes slideInLeft {
            from { opacity: 0; transform: translateX(-20px); }
            to { opacity: 1; transform: translateX(0); }
        }

        @keyframes fadeInScale {
            from { opacity: 0; transform: scale(0.95); }
            to { opacity: 1; transform: scale(1); }
        }

        @media (max-width: 768px) {
            body { padding: 20px; }
            .header { padding: 25px; }
            .header h1 { font-size: 24px; }
            .month-buttons { grid-template-columns: repeat(auto-fit, minmax(60px, 1fr)); }
            .month-btn { font-size: 10px; padding: 10px 8px; }
            .event-card { padding: 15px; }
        }
    </style>
</head>
<body>
    <div class="header">
        <h1>📅 Eventi in Programma 2026</h1>
        <p>Scopri tutti gli appuntamenti, i raduni e le manifestazioni musicali delle fanfare dell'ANB Regione Lombardia.</p>
    </div>

    <div class="month-selector">
        <h3>Seleziona un Mese:</h3>
        <div class="month-buttons">
'''

# Add month buttons
for month in range(1, 13):
    html += f'''            <button class="month-btn{"" if month != 4 else " active"}" onclick="showMonth({month})">
                <span class="emoji">{month_emoji[month]}</span>
                <span>{months_it[month][:3]}</span>
            </button>
'''

html += '''        </div>
    </div>

    <div class="info-box">
        <h3>ℹ️ Calendario 2026</h3>
        <p>Di seguito gli eventi programmati per le fanfare dell'ANB Regione Lombardia. Seleziona il mese desiderato nel menu qui sopra per visualizzare gli eventi di quel mese.</p>
    </div>
'''

# Add month contents with events
for month in range(1, 13):
    html += f'''
    <div id="month-{month}" class="month-content{"" if month != 4 else " active"}">
        <div class="section-title">{month_emoji[month]} {months_it[month]} 2026</div>
        <div class="events-timeline">
'''
    
    if str(month) in events and events[str(month)]:
        for event in events[str(month)]:
            html += f'''            <div class="event-card">
                <span class="event-date">📅 {event["date"]}</span>
                <div class="event-description">{event["description"]}</div>
            </div>
'''
    else:
        html += '''            <div class="info-box">
                <p>No events scheduled for this month.</p>
            </div>
'''
    
    html += '''        </div>
    </div>
'''

html += '''
    <div class="info-box" style="margin-top: 40px;">
        <h3>📌 NOTE IMPORTANTI</h3>
        <p>Gli eventi elencati sono estratti dal calendario ufficiale e soggetti a possibili modifiche. Si consiglia di consultare regolarmente i comunicati ufficiali inviati alle fanfare affiliate. Ultimo aggiornamento: 13 Aprile 2026.</p>
    </div>

    <script>
        function showMonth(monthNum) {
            // Hide all month contents
            for (let i = 1; i <= 12; i++) {
                const content = document.getElementById(`month-${i}`);
                if (content) {
                    content.classList.remove('active');
                }
            }
            
            // Remove active class from all buttons
            document.querySelectorAll('.month-btn').forEach(btn => {
                btn.classList.remove('active');
            });
            
            // Show selected month
            const selectedContent = document.getElementById(`month-${monthNum}`);
            if (selectedContent) {
                selectedContent.classList.add('active');
            }
            
            // Set active button
            event.target.classList.add('active');
            
            // Scroll to content
            setTimeout(() => {
                selectedContent.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
            }, 100);
        }
    </script>
</body>
</html>'''

# Write HTML file
with open('fanfare_eventi.html', 'w', encoding='utf-8') as f:
    f.write(html)

print("✅ fanfare_eventi.html generated successfully!")
print(f"Total events: {sum(len(events.get(str(m), [])) for m in range(1, 13))}")
