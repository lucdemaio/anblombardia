#!/usr/bin/env python3
"""
Legge gli eventi da XLS di giugno e li aggiunge a eventi.json
"""
import json
import re
from pathlib import Path
import pandas as pd

def estrai_eventi_xls():
    """Estrae gli eventi dal file XLS"""
    
    xls_path = Path(r'c:\Users\lucde\Desktop\Bersaglieri\anblombardia\documenti\eventi fanfare giugno.xls')
    
    df = pd.read_excel(xls_path, sheet_name=0, header=None)
    
    eventi = []
    
    # I dati iniziano dalla riga 9 (indice 9)
    # Colonna 1 ha il giorno della settimana
    # Colonna 3 (indice 3) ha i dati formattati come: "LUOGO - DESCRIZIONE - FANFARA"
    
    for idx in range(9, len(df)):
        row = df.iloc[idx]
        
        # Ottieni il numero del giorno (colonna 2, indice 2)
        giorno_str = str(row[2]) if pd.notna(row[2]) else ''
        
        # Ottieni i dati (colonna 3, indice 3)
        dati_str = str(row[3]) if pd.notna(row[3]) else ''
        
        # Estrai il numero del giorno (es. "2", "5", "6.-7", ecc.)
        match_giorno = re.search(r'(\d+(?:\.\d+)?(?:-\d+)?)', giorno_str)
        if not match_giorno:
            continue
        
        data = match_giorno.group(1)
        
        # Estrai luogo, descrizione e fanfara dal formato: "LUOGO - DESCRIZIONE - FANFARA"
        # o "LUOGO - DESCRIZIONE SENZA FAN FARA" se la fanfara non c'è
        if not dati_str or dati_str == 'nan':
            continue
        
        # Split by " - "
        parts = [p.strip() for p in dati_str.split(' - ')]
        
        if len(parts) >= 2:
            luogo = parts[0]
            descrizione = parts[1]
            fanfara = parts[2] if len(parts) > 2 else ''
        else:
            continue
        
        # Determina il tipo (estero o fuori-regione)
        tipo = ''
        if any(x in luogo.upper() for x in ['FRANCIA', 'GERMANIA', 'GRECIA', 'ESTERO']):
            tipo = 'estero'
        elif any(x in luogo.upper() for x in ['(NO)', '(VR)', '(RE)', '(MO)', '(FE)']):
            tipo = 'fuori-regione'
        
        evento = {
            'data': data,
            'descrizione': descrizione,
            'luogo': luogo,
            'fanfara': fanfara,
            'mese': 6,  # Giugno
            'tipo': tipo
        }
        
        eventi.append(evento)
    
    return eventi

def main():
    """Main function"""
    
    json_path = Path(r'c:\Users\lucde\Desktop\Bersaglieri\anblombardia\eventi.json')
    
    print("Estraendo eventi da XLS...")
    nuovi_eventi = estrai_eventi_xls()
    
    print("Trovati {} eventi".format(len(nuovi_eventi)))
    
    if nuovi_eventi:
        print("\nPrimi 3 nuovi eventi:")
        for evt in nuovi_eventi[:3]:
            print("  Data: {}, Descrizione: {}, Luogo: {}".format(evt['data'], evt['descrizione'], evt['luogo']))
    
    # Carica il JSON esistente
    with open(json_path, 'r', encoding='utf-8') as f:
        eventi_esistenti = json.load(f)
    
    print("\nEventi esistenti: {}".format(len(eventi_esistenti)))
    
    # Trova il massimo ID
    max_id = max([e['id'] for e in eventi_esistenti], default=0)
    
    # Aggiungi i nuovi eventi con ID progressivo
    for evt in nuovi_eventi:
        max_id += 1
        evt['id'] = max_id
        eventi_esistenti.append(evt)
    
    # Salva il JSON aggiornato
    with open(json_path, 'w', encoding='utf-8') as f:
        json.dump(eventi_esistenti, f, ensure_ascii=False, indent=2)
    
    print("\n[OK] Salvati {} eventi totali in {}".format(len(eventi_esistenti), json_path))

if __name__ == '__main__':
    main()
