import openpyxl

# Leggi il file Excel nuovo
xlsx_path = r'documenti/Calendario2026 03-06 11 giugno.xlsx'

try:
    wb = openpyxl.load_workbook(xlsx_path)
    
    # Stampa tutti i nomi dei fogli
    print("Fogli disponibili:", wb.sheetnames)
    
    # Prova a leggere il foglio "Giu" o il primo foglio
    if 'Giu' in wb.sheetnames:
        ws = wb['Giu']
    elif 'Giugno' in wb.sheetnames:
        ws = wb['Giugno']
    else:
        ws = wb.active
    
    print(f"\nLeggendo foglio: {ws.title}")
    print("=" * 100)
    
    giugno_events = []
    
    # Leggi tutte le righe
    for row_idx, row in enumerate(ws.iter_rows(min_row=1, max_row=100, values_only=False), start=1):
        if row_idx == 1:  # Header
            headers = [cell.value for cell in row]
            print(f"Colonne: {headers}")
            continue
        
        # Estrai i valori dalle celle
        row_data = [cell.value for cell in row[:5]]
        
        # Se la riga ha dati
        if any(row_data):
            data = row_data[0]
            evento = row_data[1]
            provincia = row_data[2]
            luogo = row_data[3]
            note = row_data[4]
            
            if data or evento:  # Se c'è almeno data o evento
                print(f"Row {row_idx}: {data} | {evento} | {provincia} | {luogo} | {note}")
                
                # Se è un evento valido (con data o evento)
                if evento:
                    giugno_events.append((str(data) if data else '', evento, luogo, provincia))
    
    print("\n" + "=" * 100)
    print(f"Totale eventi trovati: {len(giugno_events)}")
    
except Exception as e:
    print(f"Errore: {e}")
    import traceback
    traceback.print_exc()
