import openpyxl

# Leggi il file Excel nuovo
xlsx_path = r'documenti/Calendario2026 03-06 11 giugno.xlsx'

wb = openpyxl.load_workbook(xlsx_path)
ws = wb['Giu']

# Leggi gli eventi di giugno
html_rows = []
debug_count = 0

for row_idx, row in enumerate(ws.iter_rows(min_row=10, max_row=100, values_only=False), start=10):
    col_c = row[2].value if len(row) > 2 else None  # Data (colonna C)
    col_d = row[3].value if len(row) > 3 else None  # Evento (colonna D)
    
    # Se c'è un evento
    if col_d and isinstance(col_d, str):
        debug_count += 1
        data = str(col_c) if col_c else ''
        evento = col_d.strip()
        
        # Parsa l'evento nel formato "LUOGO - Descrizione - Fanfara"
        parts = evento.split(' - ')
        if len(parts) >= 3:
            luogo = parts[0].strip()
            descrizione = parts[1].strip()
            fanfara = ' - '.join(parts[2:]).strip()  # In caso ci siano altri '-'
        elif len(parts) == 2:
            luogo = parts[0].strip()
            descrizione = parts[1].strip()
            fanfara = ''
        else:
            luogo = ''
            descrizione = evento
            fanfara = ''
        
        # Controlla se è un evento estero
        is_estero = 'FRANCIA' in luogo.upper() or 'ESTERO' in evento.upper()
        
        # Crea la riga HTML
        class_attr = ' class="estero"' if is_estero else ''
        row_html = f'                                <tr{class_attr}><td>{data}</td><td>{descrizione}</td><td>{luogo}</td><td>{fanfara}</td></tr>'
        html_rows.append(row_html)

print(f"Totale righe elaborate: {debug_count}")
print(f"Totale righe HTML: {len(html_rows)}")
print("\n" + "="*100)
print("HTML OUTPUT:")
print("="*100 + "\n")

# Stampa tutte le righe
for row in html_rows:
    print(row)
