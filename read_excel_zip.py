#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""
Script alternativo per leggere il file XLSM usando il metodo ZIP
"""

import zipfile
import xml.etree.ElementTree as ET
import json
from pathlib import Path
from datetime import datetime

WORKSPACE_PATH = Path(r'C:\Users\Luca\Desktop\anblombardia1')
EXCEL_FILE = WORKSPACE_PATH / 'doc' / 'Calendario2026 08-04.xlsm'
JSON_OUTPUT = WORKSPACE_PATH / 'events_data_complete.json'

# Month mapping
months_it = {
    1: 'Gennaio', 2: 'Febbraio', 3: 'Marzo', 4: 'Aprile', 
    5: 'Maggio', 6: 'Giugno', 7: 'Luglio', 8: 'Agosto', 
    9: 'Settembre', 10: 'Ottobre', 11: 'Novembre', 12: 'Dicembre'
}

def read_excel_from_zip(excel_file):
    """Legge il file XLSM come ZIP e estrae le celle"""
    try:
        with zipfile.ZipFile(excel_file, 'r') as zip_ref:
            # Leggi il primo foglio (sheet1.xml)
            xml_content = zip_ref.read('xl/worksheets/sheet1.xml')
            root = ET.fromstring(xml_content)
            
            # Namespace
            ns = {'': 'http://schemas.openxmlformats.org/spreadsheetml/2006/main'}
            
            events = []
            
            # Leggi le righe (rows)
            for row in root.findall('.//t:row', {'t': 'http://schemas.openxmlformats.org/spreadsheetml/2006/main'}):
                row_num = int(row.get('r'))
                if row_num == 1:  # Skip header
                    continue
                
                cells = row.findall('.//t:c', {'t': 'http://schemas.openxmlformats.org/spreadsheetml/2006/main'})
                
                row_data = []
                for cell in cells:
                    value_elem = cell.find('.//t:v', {'t': 'http://schemas.openxmlformats.org/spreadsheetml/2006/main'})
                    if value_elem is not None:
                        row_data.append(value_elem.text)
                    else:
                        row_data.append("")
                
                if len(row_data) > 0 and row_data[0]:
                    # Estrai dati dalla riga
                    try:
                        day = int(float(row_data[0])) if row_data[0] else None
                        month = int(float(row_data[1])) if len(row_data) > 1 and row_data[1] else None
                        description = row_data[2] if len(row_data) > 2 else ""
                        location = row_data[3] if len(row_data) > 3 else ""
                        
                        if day and month:
                            events.append({
                                "day": day,
                                "month": month,
                                "description": description,
                                "location": location,
                                "is_abroad": "estero" in description.lower() or "estero" in location.lower()
                            })
                    except (ValueError, IndexError):
                        pass
            
            return events
    except Exception as e:
        print(f"Errore nella lettura: {e}")
        import traceback
        traceback.print_exc()
        return []

def create_events_json(events):
    """Crea il JSON nel formato richiesto per i PDF"""
    data = {}
    
    for event in events:
        month = event['month']
        month_name = months_it[month]
        
        if month_name not in data:
            data[month_name] = []
        
        data[month_name].append({
            "day": event['day'],
            "description": event['description'],
            "location": event['location'],
            "is_abroad": event['is_abroad']
        })
    
    return {"events": data}

def main():
    print(f"Lettura file: {EXCEL_FILE}")
    
    if not EXCEL_FILE.exists():
        print(f"Errore: File non trovato: {EXCEL_FILE}")
        return
    
    print("Lettura del file Excel...")
    events = read_excel_from_zip(EXCEL_FILE)
    
    if not events:
        print("Nessun evento trovato")
        return
    
    print(f"Trovati {len(events)} eventi")
    
    # Debug: stampa tutti gli eventi
    for i, event in enumerate(events):
        print(f"Evento {i+1}: {event}")
    
    # Crea il JSON
    json_data = create_events_json(events)
    
    # Salva il JSON
    with open(JSON_OUTPUT, 'w', encoding='utf-8') as f:
        json.dump(json_data, f, ensure_ascii=False, indent=2)
    
    print(f"JSON salvato: {JSON_OUTPUT}")
    print(json.dumps(json_data, ensure_ascii=False, indent=2)[:500])

if __name__ == '__main__':
    main()
