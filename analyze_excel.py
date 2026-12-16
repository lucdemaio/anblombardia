#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""
Script per analizzare il file XLSM - versione semplificata senza namespace issues
"""

import zipfile
import xml.etree.ElementTree as ET
from pathlib import Path

EXCEL_FILE = Path(r'C:\Users\Luca\Desktop\anblombardia1\doc\Calendario2026 08-04.xlsm')

def read_shared_strings(zip_ref):
    """Legge la tabella di string condivise"""
    try:
        strings_xml = zip_ref.read('xl/sharedStrings.xml')
        root = ET.fromstring(strings_xml)
        strings = []
        
        for si in root.iter():
            if si.tag.endswith('}t'):  # Skip namespace
                if si.text:
                    strings.append(si.text)
        
        return strings
    except Exception as e:
        print(f"Errore nella lettura shared strings: {e}")
        return []

def read_all_sheets(excel_file):
    """Legge tutti i fogli del workbook"""
    try:
        with zipfile.ZipFile(excel_file, 'r') as zip_ref:
            # Leggi shared strings
            shared_strings = read_shared_strings(zip_ref)
            print(f"Found {len(shared_strings)} shared strings\n")
            
            # Leggi il workbook.xml per trovare tutti i fogli
            workbook_xml = zip_ref.read('xl/workbook.xml')
            wb_root = ET.fromstring(workbook_xml)
            
            sheets = [elem for elem in wb_root.iter() if elem.tag.endswith('}sheet')]
            print(f"Found {len(sheets)} sheets in workbook:\n")
            
            for idx, sheet in enumerate(sheets, 1):
                sheet_name = sheet.get('name')
                print(f"\n{'='*80}")
                print(f"Sheet {idx}: {sheet_name}")
                print(f"{'='*80}")
                
                try:
                    sheet_xml = zip_ref.read(f'xl/worksheets/sheet{idx}.xml')
                    sheet_root = ET.fromstring(sheet_xml)
                    
                    # Estrai tutte le righe
                    rows = [elem for elem in sheet_root.iter() if elem.tag.endswith('}row')]
                    print(f"Total rows: {len(rows)}\n")
                    
                    # Stampa tutte le righe con dati
                    for row_idx, row in enumerate(rows, 1):
                        cells = [elem for elem in row if elem.tag.endswith('}c')]
                        row_data = []
                        
                        for cell in cells:
                            cell_type = cell.get('t')
                            
                            # Trova l'elemento valore
                            v_elem = None
                            for child in cell:
                                if child.tag.endswith('}v'):
                                    v_elem = child
                                    break
                            
                            if v_elem is not None:
                                value = v_elem.text
                                # Se il tipo è 's', è un indice nella tabella di shared strings
                                if cell_type == 's':
                                    try:
                                        idx_val = int(value)
                                        if idx_val < len(shared_strings):
                                            value = shared_strings[idx_val]
                                    except:
                                        pass
                                row_data.append(str(value) if value else '')
                            else:
                                row_data.append('')
                        
                        # Print solo se non è una riga vuota
                        if any(row_data):
                            # Limita la stampa alle prime 30 righe
                            if row_idx <= 30:
                                print(f"Row {row_idx}: {row_data}")
                    
                except Exception as e:
                    print(f"Errore nella lettura del foglio: {e}")
                    import traceback
                    traceback.print_exc()
    
    except Exception as e:
        print(f"Errore generale: {e}")
        import traceback
        traceback.print_exc()

if __name__ == '__main__':
    print(f"Analisi file: {EXCEL_FILE}\n")
    read_all_sheets(EXCEL_FILE)
