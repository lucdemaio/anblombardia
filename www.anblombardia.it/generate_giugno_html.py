import json

# Leggi il file JSON
with open('servizi_estratti.json', 'r', encoding='utf-8') as f:
    data = json.load(f)

# Estrai gli eventi di giugno
giugno_events = data['giugno']

# Genera le righe HTML
html_rows = []
for event in giugno_events:
    data_str = event['data']
    evento_text = event['evento']
    is_estero = event.get('estero', False)
    
    # Parsa l'evento: "LUOGO - Descrizione - Fanfara di NOME"
    parts = evento_text.split(' - ')
    if len(parts) >= 3:
        luogo = parts[0]
        descrizione = parts[1]
        fanfara = ' - '.join(parts[2:])  # In caso ci siano altri '-'
    elif len(parts) == 2:
        luogo = parts[0]
        descrizione = parts[1]
        fanfara = ''
    else:
        luogo = ''
        descrizione = evento_text
        fanfara = ''
    
    # Crea la riga HTML
    class_attr = ' class="estero"' if is_estero else ''
    row = f'                                <tr{class_attr}><td>{data_str}</td><td>{descrizione}</td><td>{luogo}</td><td>{fanfara}</td></tr>'
    html_rows.append(row)

# Stampa tutte le righe
print('\n'.join(html_rows))
