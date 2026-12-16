import openpyxl
import re

wb = openpyxl.load_workbook('documenti/Calendario2026 26 maggio.xlsm')

# Mesi in ordine
mesi_nomi = ['gennaio', 'febbraio', 'marzo', 'aprile', 'maggio', 'giugno', 
             'luglio', 'agosto', 'settembre', 'ottobre', 'novembre', 'dicembre']
sheet_nomi = ['Gen', 'Feb', 'Mar', 'Apr', 'Mag', 'Giu', 'Lug', 'Ago', 'Set', 'Ott', 'Nov', 'Dic']

# Paesi stranieri (per identificare servizi all'estero)
paesi_stranieri = ['Germania', 'Francia', 'Grecia', 'GERMANIA', 'FRANCIA', 'GRECIA',
                   'grecia', 'francia', 'germania']

servizi_per_mese = {}

for sheet_name, mese_nome in zip(sheet_nomi, mesi_nomi):
    try:
        ws = wb[sheet_name]
        servizi = []
        
        # Leggi i dati a partire dalla riga 9
        for row in ws.iter_rows(min_row=9, max_row=50, values_only=False):
            col_c = row[3].value if len(row) > 3 else None
            
            if col_c and isinstance(col_c, str):  # Se c'è un evento
                col_b = row[2].value if len(row) > 2 else None
                
                # Controlla il colore della cella
                col_c_fill = row[3].fill
                col_c_color = col_c_fill.start_color.rgb if col_c_fill and col_c_fill.start_color else None
                
                # FF0000 = rosso (ESTERO/FUORI REGIONE), FFFF0000 = rosso
                is_estero_by_color = col_c_color and ('FF0000' in str(col_c_color) or 'FFFF0000' in str(col_c_color))
                
                # Controlla se c'è una nazione straniera nel testo
                is_estero_by_text = any(country in col_c for country in paesi_stranieri)
                
                is_estero = is_estero_by_color or is_estero_by_text
                
                data_str = str(col_b) if col_b else ''
                
                servizi.append({
                    'data': data_str,
                    'evento': col_c,
                    'estero': is_estero
                })
        
        servizi_per_mese[mese_nome] = servizi
    
    except Exception as e:
        print(f"Errore nel foglio {sheet_name}: {e}")
        servizi_per_mese[mese_nome] = []

# Stampa un estratto per debug
print("SERVIZI ESTRATTI:\n")
for mese, servizi in servizi_per_mese.items():
    if servizi:
        print(f"\n{mese.upper()}:")
        for s in servizi:
            estero = "[ESTERO]" if s['estero'] else "[INTERNO]"
            print(f"  {s['data']}: {s['evento'][:50]}... {estero}")

# Salva i dati per usarli nel prossimo script
import json
with open('servizi_estratti.json', 'w', encoding='utf-8') as f:
    json.dump(servizi_per_mese, f, ensure_ascii=False, indent=2, default=str)

print(f"\n\nDati salvati in servizi_estratti.json")
