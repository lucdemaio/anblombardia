#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""
Cerca CREMONA nel file Excel
"""

import openpyxl
from pathlib import Path

EXCEL_FILE = Path(r'C:\Users\Luca\Desktop\anblombardia1\doc\Calendario2026 08-04.xlsm')

def search_cremona():
    """Cerca tutte le occorrenze di CREMONA nel file"""
    try:
        wb = openpyxl.load_workbook(str(EXCEL_FILE))
        
        for sheet_name in wb.sheetnames:
            ws = wb[sheet_name]
            
            found = False
            for row_idx in range(1, ws.max_row + 1):
                for col_idx in range(1, ws.max_column + 1):
                    cell = ws.cell(row=row_idx, column=col_idx)
                    value = cell.value
                    
                    if value and isinstance(value, str) and 'CREMONA' in value.upper():
                        if not found:
                            print(f"\n{'='*80}")
                            print(f"Sheet: {sheet_name}")
                            print(f"{'='*80}")
                            found = True
                        
                        col_letter = chr(64 + col_idx)
                        print(f"Row {row_idx}, Column {col_letter}: {value}")
    
    except Exception as e:
        print(f"Errore: {e}")
        import traceback
        traceback.print_exc()

if __name__ == '__main__':
    search_cremona()
