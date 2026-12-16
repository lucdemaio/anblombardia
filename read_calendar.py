import openpyxl
from datetime import datetime

wb = openpyxl.load_workbook('documenti/Calendario2026 26 maggio.xlsm')

# Leggi il foglio di maggio
ws_maggio = wb['Mag']

print("=== MAGGIO 2026 ===\n")
rows = list(ws_maggio.iter_rows(min_row=1, max_row=50, values_only=False))
for i, row in enumerate(rows):
    if any(cell.value for cell in row):
        values = [cell.value for cell in row]
        colors = [cell.fill.start_color.rgb if cell.fill and cell.fill.start_color else 'None' for cell in row]
        print(f"Row {i}: {values}")
        print(f"Colors: {colors}\n")
