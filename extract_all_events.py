import openpyxl
from datetime import datetime

wb = openpyxl.load_workbook('doc/Calendario2026 08-04.xlsm')

# Month mapping
months_it = {1: 'Gennaio', 2: 'Febbraio', 3: 'Marzo', 4: 'Aprile', 5: 'Maggio', 6: 'Giugno',
             7: 'Luglio', 8: 'Agosto', 9: 'Settembre', 10: 'Ottobre', 11: 'Novembre', 12: 'Dicembre'}

sheet_map = {'Gen': 1, 'Feb': 2, 'Mar': 3, 'Apr': 4, 'Mag': 5, 'Giu': 6,
             'Lug': 7, 'Ago': 8, 'Set': 9, 'Ott': 10, 'Nov': 11, 'Dic': 12}

# Extract all events
all_events = {}

for sheet_name, month_num in sheet_map.items():
    ws = wb[sheet_name]
    all_events[month_num] = []
    
    # Start from row 10 (after the calendar grid)
    for row in ws.iter_rows(min_row=10, max_row=50, values_only=True):
        day_of_week = row[1]  # Column B
        day_num = row[2]       # Column C (day number or range like "16-17-18")
        event_desc = row[3]    # Column D (full event description)
        
        if event_desc and isinstance(event_desc, str) and event_desc.strip():
            # Format date
            if isinstance(day_num, (int, float)):
                date_str = f"{int(day_num)} {months_it[month_num]}"
            else:
                date_str = f"{day_num} {months_it[month_num]}"
            
            all_events[month_num].append({
                'date': date_str,
                'description': event_desc.strip()
            })

# Print formatted output
import json
for month in sorted(all_events.keys()):
    print(f"\n{'='*70}")
    print(f"MONTH {month}: {months_it[month]}")
    print(f"{'='*70}")
    if all_events[month]:
        for event in all_events[month]:
            print(f"  Date: {event['date']}")
            print(f"  Event: {event['description']}")
            print()
    else:
        print("  (No events)")

# Save as JSON for use in HTML generation
with open('events_data.json', 'w', encoding='utf-8') as f:
    json.dump(all_events, f, ensure_ascii=False, indent=2)

print("\n\nData saved to events_data.json")
