#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""
Script per leggere il file Excel e aggiornare events_data_complete.json
"""

import openpyxl
import json
import re
from pathlib import Path

# Configurazione
WORKSPACE_PATH = Path(r'C:\Users\Luca\Desktop\anblombardia1')
EXCEL_FILE = WORKSPACE_PATH / 'doc' / 'Calendario2026 08-04.xlsm'
JSON_OUTPUT = WORKSPACE_PATH / 'events_data_complete.json'

# Month mapping
months_it = {
    1: 'Gennaio', 2: 'Febbraio', 3: 'Marzo', 4: 'Aprile', 
    5: 'Maggio', 6: 'Giugno', 7: 'Luglio', 8: 'Agosto', 
    9: 'Settembre', 10: 'Ottobre', 11: 'Novembre', 12: 'Dicembre'
}

sheet_map = {
    'Gen': 1, 'Feb': 2, 'Mar': 3, 'Apr': 4, 'Mag': 5, 'Giu': 6,
    'Lug': 7, 'Ago': 8, 'Set': 9, 'Ott': 10, 'Nov': 11, 'Dic': 12
}

# Paesi estero per determinare is_abroad
ABROAD_COUNTRIES = [
    'Germania', 'Francia', 'Grecia', 'Svizzera', 'Austria', 
    'Slovenia', 'Croazia', 'Olanda', 'Belgio', 'Italia del Nord', 
    'Piemonte', 'Veneto', 'Alto Adige', 'Liguria', 'Emilia'
]

def is_abroad(description):
    """Controlla se l'evento è all'estero"""
    for country in ABROAD_COUNTRIES:
        if country.lower() in description.lower():
            return True
    return False

def extract_day_number(day_str):
    """Estrae il primo numero dal campo giorno"""
    if day_str is None:
        return None
    if isinstance(day_str, (int, float)):
        return int(day_str)
    if isinstance(day_str, str):
        # Estrae il primo numero dalla stringa (e.g., "16-17-18" -> 16)
        match = re.search(r'\d+', day_str)
        if match:
            return int(match.group())
    return None

def load_events_from_excel():
    """Carica gli eventi dal file Excel"""
    print(f"📖 Lettura file Excel: {EXCEL_FILE}")
    
    try:
        wb = openpyxl.load_workbook(str(EXCEL_FILE))
    except Exception as e:
        print(f"❌ Errore lettura file Excel: {e}")
        return None
    
    all_events = {}
    
    for sheet_name, month_num in sheet_map.items():
        try:
            ws = wb[sheet_name]
            all_events[str(month_num)] = {
                'month': months_it[month_num],
                'events': []
            }
            
            # Leggi gli eventi a partire da riga 10
            for row in ws.iter_rows(min_row=10, max_row=50, values_only=True):
                # Column B: day_of_week, Column C: day_num, Column D: event_desc
                day_num = row[2] if len(row) > 2 else None
                event_desc = row[3] if len(row) > 3 else None
                
                if event_desc and isinstance(event_desc, str) and event_desc.strip():
                    day = extract_day_number(day_num)
                    
                    if day is not None:
                        all_events[str(month_num)]['events'].append({
                            'day': day,
                            'description': event_desc.strip(),
                            'is_abroad': is_abroad(event_desc)
                        })
            
            event_count = len(all_events[str(month_num)]['events'])
            print(f"  ✓ {sheet_name}: {event_count} eventi")
        
        except KeyError:
            print(f"  ⚠ Foglio '{sheet_name}' non trovato")
        except Exception as e:
            print(f"  ❌ Errore nel foglio '{sheet_name}': {e}")
    
    return all_events

def save_events_json(all_events):
    """Salva gli eventi nel file JSON"""
    try:
        with open(str(JSON_OUTPUT), 'w', encoding='utf-8') as f:
            json.dump(all_events, f, ensure_ascii=False, indent=2)
        print(f"\n✅ File JSON salvato: {JSON_OUTPUT}")
        return True
    except Exception as e:
        print(f"❌ Errore salvataggio JSON: {e}")
        return False

def main():
    """Funzione principale"""
    print("="*70)
    print("Aggiornamento Eventi da File Excel")
    print("="*70 + "\n")
    
    # Carica i dati dal file Excel
    all_events = load_events_from_excel()
    
    if all_events is None:
        print("\n❌ Impossibile continuare. File Excel non trovato o corrotto.")
        return False
    
    # Stampa un riepilogo
    total_events = sum(len(data['events']) for data in all_events.values())
    print(f"\n📊 Riepilogo:")
    print(f"  Mesi elaborati: {len([m for m in all_events.values() if m['events']])}")
    print(f"  Totale eventi: {total_events}")
    
    # Salva il file JSON
    success = save_events_json(all_events)
    
    if success:
        print("\n" + "="*70)
        print("✅ Aggiornamento completato!")
        print("="*70)
        print("\nProssimi passi:")
        print("  1. Aggiorna la pagina HTML (fanfare_eventi.html)")
        print("  2. Esegui generate_pdf_events.py per rigenerare i 3 PDF")
        return True
    else:
        return False

if __name__ == '__main__':
    main()
