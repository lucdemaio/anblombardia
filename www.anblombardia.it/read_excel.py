import openpyxl
from datetime import datetime

wb = openpyxl.load_workbook(r'documenti\Calendario 03 giougno.xlsx')
ws = wb.active

print('=== Appuntamenti di Giugno ===\n')
for row in ws.iter_rows(min_row=1, max_row=100, values_only=True):
    if any(row):
        print(row)
