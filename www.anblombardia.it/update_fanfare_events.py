import re

# Dati di giugno estratti dal file Excel
june_data = [
    (2, "Festa della Repubblica", "LECCO", "Fanfara di LECCO"),
    (2, "Festa della Repubblica", "SESTO CREMONESE (CR)", "Fanfara di CREMONA"),
    (2, "Festa della Repubblica", "CORBONATE (CO)", "Fanfara di MELZO"),
    (2, "Festa della Repubblica", "SAN DONATO MILANESE (MI)", "Fanfara di MILANO"),
    (2, "Festa della Repubblica", "ROBECCHETTO CON INDUNO (MI)", "Fanfara di LONATE"),
    (5, "Concerto", "VERDELLINO (BG)", "Fanfara di SORISOLE"),
    (6, "Serata di Beneficenza", "RUDIANO (BS)", "Fanfara di ORZINUOVI"),
    (6, "Concerto", "GRONTARDO (CR)", "Fanfara di CREMONA"),
    ("6.-7", "30° edizIone Open France Brass Band", "AMBOISE (FRANCIA)", "Fanfara di ABBIATEGRASSO", "estero"),
    (14, "Evento cremisi per 50° Fanfara", "ROCCAFRANCA (BS)", "Fanfare di ROCCAFRANCA e PIUME DEL GARDA"),
    (14, "Manifestazione Bersaglieresca 18 Giugno", "MILANO", "Fanfara di MILANO"),
    (18, "Concerto Festa Bersaglieri 18 Giugno", "VIGEVANO (PV)", "Fanfara di LONATE"),
    (18, "Concerto 18 Giugno \"Giugno Sestese\"", "SESTO SAN GIOVANNI (MI)", "Fanfara di COMO"),
    (20, "Concerto 90° Anniv. Scomparsa Ben. Gen. Gustavo Fara", "ORTA (NO)", "Fanfara di LONATE", "fuori-regione"),
    (20, "Manifestazione calcistica", "CAINO (BS)", "Fanfara di CREMONA"),
    ("20-21", "Raduno Provinciale", "BEDIZZOLE (BS)", "Fanfare di BEDIZZOLE, PALAZZOLO, ROCCAFRANCA"),
    (26, "Concerto", "GUIDIZZOLO (MN)", "Fanfara di BEDIZZOLE"),
    (27, "175° Anniversario Corpo Musicale", "MARIANO COMENSE (CO)", "Fanfara di LECCO"),
    (27, "Concerto Carosello 70° Fond. Sezione", "COLOGNE (BS)", "Fanfare di LONATE, ORZINUOVI, PIUME DEL GARDA, ROCCAFRANCA"),
    (28, "Raduno Provinciale", "MONZA (MB)", "Fanfara di PALAZZOLO"),
    (24, "Esibizione", "CAINO (BS)", "Fanfara di CREMONA"),
    (28, "Concerto Festa Patronale", "COLOGNE (BS)", "Fanfara di LONATE POZZOLO"),
]

# Genera il codice HTML per ogni evento
html_rows = []
for event in june_data:
    day = event[0]
    desc = event[1]
    location = event[2]
    fanfara = event[3]
    css_class = ""
    
    if len(event) > 4:
        css_class = f' class="{event[4]}"'
    
    row = f'                                <tr{css_class}><td>{day}</td><td>{desc}</td><td>{location}</td><td>{fanfara}</td></tr>'
    html_rows.append(row)

# Ordina per giorno
def sort_key(row):
    match = re.search(r'<td>([0-9.-]+)<', row)
    if match:
        day_str = match.group(1)
        # Prendi il primo numero
        first_num = re.search(r'(\d+)', day_str)
        return int(first_num.group(1)) if first_num else 999
    return 999

html_rows.sort(key=sort_key)

tbody_content = '\n'.join(html_rows)

# Leggi il file HTML
with open('fanfare.html', 'r', encoding='utf-8') as f:
    html = f.read()

# Sostituisci la sezione tbody di giugno
pattern = r'(<div class="month-content" data-month="giugno">.*?<tbody>)(.*?)(</tbody>)'
new_html = re.sub(
    pattern,
    lambda m: m.group(1) + '\n' + tbody_content + '\n                            ' + m.group(3),
    html,
    flags=re.DOTALL
)

# Scrivi il file aggiornato
with open('fanfare.html', 'w', encoding='utf-8') as f:
    f.write(new_html)

print(f"✓ Aggiornati {len(html_rows)} eventi di giugno!")
