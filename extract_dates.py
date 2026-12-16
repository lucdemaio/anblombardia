import openpyxl
from datetime import datetime

wb = openpyxl.load_workbook('doc/Calendario2026 08-04.xlsm')

# Extract from each month
months_it = {1: 'Gennaio', 2: 'Febbraio', 3: 'Marzo', 4: 'Aprile', 5: 'Maggio', 6: 'Giugno',
             7: 'Luglio', 8: 'Agosto', 9: 'Settembre', 10: 'Ottobre', 11: 'Novembre', 12: 'Dicembre'}

months_en = ['', 'January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December']

sheet_names = wb.sheetnames
print(f"Sheets in workbook: {sheet_names}\n")

# Try first to look at Gennaio structure
for sheet_name in ['Gen', 'Apr', 'Giu']:
    if sheet_name in wb.sheetnames:
        print(f"\n{'='*60}")
        print(f"=== SHEET: {sheet_name} ===")
        print(f"{'='*60}\n")
        ws = wb[sheet_name]
        
        for i, row in enumerate(ws.iter_rows(min_row=1, max_row=25, values_only=True)):
            print(f"Row {i+1}: {row[:6]}")  # First 6 columns only
