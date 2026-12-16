import openpyxl
from openpyxl.styles import PatternFill
from datetime import datetime

wb = openpyxl.load_workbook('documenti/Calendario2026 26 maggio.xlsm')
ws_maggio = wb['Mag']

# Estrai i dati dei servizi
print("=== SERVIZI MAGGIO 2026 ===\n")

# Leggi a partire dalla riga 9 (dove iniziano i dati)
rows_data = list(ws_maggio.iter_rows(min_row=9, max_row=30, values_only=False))

for row in rows_data:
    # Colonna A: giorno della settimana (es. "Ven.", "Sab.", ecc)
    col_a = row[1].value if row[1] else None
    # Colonna B: numero del giorno o range di giorni
    col_b = row[2].value if row[2] else None
    # Colonna C: descrizione dell'evento con luogo e fanfara
    col_c = row[3].value if row[3] else None
    
    # Colore della cella C (per rilevare se è ESTERO)
    col_c_fill = row[3].fill
    col_c_color = col_c_fill.start_color.rgb if col_c_fill and col_c_fill.start_color else None
    
    if col_c:  # Se c'è un evento
        # Controlla il colore - FF0000 è rosso (ESTERO)
        is_estero = col_c_color and 'FF0000' in str(col_c_color)
        
        print(f"Giorno: {col_a}, Data: {col_b}")
        print(f"Evento: {col_c}")
        print(f"Colore: {col_c_color}, Is Estero: {is_estero}")
        print()
