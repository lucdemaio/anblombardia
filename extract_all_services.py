import openpyxl
from datetime import datetime

wb = openpyxl.load_workbook('documenti/Calendario2026 26 maggio.xlsm')

# Mesi in ordine
mesi_nomi = ['gennaio', 'febbraio', 'marzo', 'aprile', 'maggio', 'giugno', 
             'luglio', 'agosto', 'settembre', 'ottobre', 'novembre', 'dicembre']
sheet_nomi = ['Gen', 'Feb', 'Mar', 'Apr', 'Mag', 'Giu', 'Lug', 'Ago', 'Set', 'Ott', 'Nov', 'Dic']

servizi_per_mese = {}

for sheet_name, mese_nome in zip(sheet_nomi, mesi_nomi):
    try:
        ws = wb[sheet_name]
        servizi = []
        
        # Leggi i dati a partire dalla riga 9
        for row in ws.iter_rows(min_row=9, max_row=50, values_only=False):
            col_c = row[3].value if len(row) > 3 else None
            
            if col_c and isinstance(col_c, str):  # Se c'è un evento
                # Controlla il colore della cella
                col_c_fill = row[3].fill
                col_c_color = col_c_fill.start_color.rgb if col_c_fill and col_c_fill.start_color else None
                
                # FF0000 = rosso (ESTERO/FUORI REGIONE), FFFF0000 = rosso scuro
                is_estero = col_c_color and ('FF0000' in str(col_c_color) or 'FFFF0000' in str(col_c_color))
                
                col_a = row[1].value if len(row) > 1 else None
                col_b = row[2].value if len(row) > 2 else None
                
                # Estrai data e evento dalla descrizione
                if ' - ' in col_c:
                    parts = col_c.split(' - ')
                    if len(parts) >= 2:
                        data_str = col_b if col_b else ''
                        evento_info = col_c
                        servizi.append({
                            'data': str(data_str),
                            'evento': evento_info,
                            'estero': is_estero
                        })
        
        servizi_per_mese[mese_nome] = servizi
        print(f"\n{sheet_name.upper()} ({mese_nome}):")
        for s in servizi:
            estero_marker = "[ESTERO]" if s['estero'] else ""
            print(f"  {s['data']}: {s['evento'][:60]}... {estero_marker}")
    
    except Exception as e:
        print(f"Errore nel foglio {sheet_name}: {e}")

print(f"\n\nTotale servizi estratti: {sum(len(s) for s in servizi_per_mese.values())}")
