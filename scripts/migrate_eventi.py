import re
import json

with open('../fanfare.html', 'r', encoding='utf-8') as f:
    content = f.read()

months = {
    'gennaio': 1, 'febbraio': 2, 'marzo': 3, 'aprile': 4, 'maggio': 5, 'giugno': 6,
    'luglio': 7, 'agosto': 8, 'settembre': 9, 'ottobre': 10, 'novembre': 11, 'dicembre': 12
}

eventi = []
id_counter = 1

for month_slug, month_num in months.items():
    pattern = rf'<div class="month-content"[^>]*data-month="{month_slug}"[^>]*>.*?<tbody>(.*?)</tbody>'
    m = re.search(pattern, content, re.DOTALL)
    if not m:
        continue
    tbody = m.group(1)
    for row in re.findall(r'<tr([^>]*)>(.*?)</tr>', tbody, re.DOTALL):
        attrs, cells_html = row
        tipo = ''
        if 'estero' in attrs:
            tipo = 'estero'
        elif 'fuori-regione' in attrs:
            tipo = 'fuori-regione'
        cells = re.findall(r'<td[^>]*>(.*?)</td>', cells_html, re.DOTALL)
        if len(cells) < 4:
            continue
        cells = [re.sub(r'<[^>]+>', '', c).strip() for c in cells]
        eventi.append({
            'id': id_counter,
            'data': cells[0],
            'descrizione': cells[1],
            'luogo': cells[2],
            'fanfara': cells[3],
            'mese': month_num,
            'tipo': tipo
        })
        id_counter += 1

with open('../eventi.json', 'w', encoding='utf-8') as f:
    json.dump(eventi, f, ensure_ascii=False, indent=2)

print(f'Migrati {len(eventi)} eventi')
