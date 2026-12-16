import openpyxl
import json
from datetime import datetime

# Leggere il file Excel
wb = openpyxl.load_workbook(r'documenti/Calendario2026 03-06 11 giugno.xlsx')
ws = wb.active

# Estrarre i dati di giugno
events = []
for row_idx, row in enumerate(ws.iter_rows(min_row=2, values_only=True), start=2):
    # Verificare che la riga non sia vuota
    if any(cell is not None for cell in row):
        # Struttura tipica: Data, Evento, Provincia, Luogo, Note
        data = row[0]  # Data
        evento = row[1]  # Evento/Nome
        provincia = row[2] if len(row) > 2 else ""  # Provincia
        luogo = row[3] if len(row) > 3 else ""  # Luogo
        note = row[4] if len(row) > 4 else ""  # Note
        
        # Controllare se è di giugno
        if data and hasattr(data, 'month') and data.month == 6:
            events.append({
                'data': data.strftime('%d/%m/%Y') if hasattr(data, 'strftime') else str(data),
                'evento': str(evento) if evento else '',
                'provincia': str(provincia) if provincia else '',
                'luogo': str(luogo) if luogo else '',
                'note': str(note) if note else ''
            })
        elif isinstance(data, str) and '/' in str(data):
            # Potrebbe essere una stringa con data
            try:
                d = datetime.strptime(str(data), '%d/%m/%Y')
                if d.month == 6:
                    events.append({
                        'data': str(data),
                        'evento': str(evento) if evento else '',
                        'provincia': str(provincia) if provincia else '',
                        'luogo': str(luogo) if luogo else '',
                        'note': str(note) if note else ''
                    })
            except:
                pass

# Stampare i dati
print("GIUGNO EVENTS:")
for event in events:
    print(f"{event['data']} - {event['evento']} - {event['provincia']} - {event['luogo']}")

print(f"\nTotale eventi giugno: {len(events)}")
