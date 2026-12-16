#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""
Script per estrarre il contenuto dal verbale DOCX
"""

from pathlib import Path
from docx import Document

DOCX_FILE = Path(r'C:\Users\Luca\Desktop\anblombardia1\verbali\Verbale Rov -03.docx')

def extract_docx_content():
    """Estrae il contenuto dal file DOCX"""
    try:
        doc = Document(str(DOCX_FILE))
        
        print(f"File: {DOCX_FILE}\n")
        print("="*80)
        print("CONTENUTO DEL DOCUMENTO:")
        print("="*80 + "\n")
        
        for idx, para in enumerate(doc.paragraphs):
            if para.text.strip():
                print(f"Paragrafo {idx+1}: {para.text}")
        
        print("\n\n" + "="*80)
        print("TABELLE:")
        print("="*80 + "\n")
        
        for table_idx, table in enumerate(doc.tables, 1):
            print(f"\nTabella {table_idx}:")
            for row_idx, row in enumerate(table.rows, 1):
                row_data = [cell.text for cell in row.cells]
                print(f"  Riga {row_idx}: {row_data}")
    
    except Exception as e:
        print(f"Errore: {e}")
        import traceback
        traceback.print_exc()

if __name__ == '__main__':
    extract_docx_content()
