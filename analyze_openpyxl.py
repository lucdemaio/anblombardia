#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""
Script per analizzare il file Excel con openpyxl
"""

import openpyxl
from pathlib import Path

EXCEL_FILE = Path(r'C:\Users\Luca\Desktop\anblombardia1\doc\Calendario2026 08-04.xlsm')

def analyze_with_openpyxl():
    """Analizza il file con openpyxl"""
    try:
        wb = openpyxl.load_workbook(str(EXCEL_FILE))
        print(f"Sheet names: {wb.sheetnames}\n")
        
        # Analizza il primo foglio (Gennaio)
        ws = wb['Gen']
        
        print(f"Analyzing sheet 'Gen':")
        print(f"Max row: {ws.max_row}")
        print(f"Max column: {ws.max_column}\n")
        
        print("First 20 rows:")
        for row_idx in range(1, 21):
            row_data = []
            for col_idx in range(1, 10):
                cell = ws.cell(row=row_idx, column=col_idx)
                value = cell.value
                row_data.append(str(value) if value is not None else '')
            print(f"Row {row_idx:2d}: {row_data}")
        
        print("\n\n" + "="*80)
        print("Rows 9-15 (eventi):")
        print("="*80)
        for row_idx in range(9, 16):
            print(f"\nRow {row_idx}:")
            for col_idx in range(1, 9):
                cell = ws.cell(row=row_idx, column=col_idx)
                value = cell.value
                col_letter = chr(64 + col_idx)
                print(f"  {col_letter}: {value}")
    
    except Exception as e:
        print(f"Errore: {e}")
        import traceback
        traceback.print_exc()

if __name__ == '__main__':
    analyze_with_openpyxl()
