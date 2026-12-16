#!/usr/bin/env python3
"""
Script per aggiornare il knowledge base con i dettagli completi di tutte le sezioni
Legge da allData.json e aggiorna anb-complete-knowledge-base.json
"""

import json

# Mapping sigle province
PROVINCE_MAP = {
    'bg': {'nome': 'Bergamo', 'sigla': 'BG'},
    'bs': {'nome': 'Brescia', 'sigla': 'BS'},
    'co': {'nome': 'Como', 'sigla': 'CO'},
    'cr': {'nome': 'Cremona', 'sigla': 'CR'},
    'lc': {'nome': 'Lecco', 'sigla': 'LC'},
    'lo': {'nome': 'Lodi', 'sigla': 'LO'},
    'mb': {'nome': 'Monza e Brianza', 'sigla': 'MB'},
    'mi': {'nome': 'Milano', 'sigla': 'MI'},
    'mn': {'nome': 'Mantova', 'sigla': 'MN'},
    'pv': {'nome': 'Pavia', 'sigla': 'PV'},
    'so': {'nome': 'Sondrio', 'sigla': 'SO'},
    'va': {'nome': 'Varese', 'sigla': 'VA'},
}

# Read allData.json
with open('img/allData.json', 'r', encoding='utf-8-sig') as f:
    all_data = json.load(f)

# Read knowledge base
with open('js/anb-complete-knowledge-base.json', 'r', encoding='utf-8-sig') as f:
    kb = json.load(f)

# Extract sezioni details from allData.json
sezioni_dettagli = {}

for sigla, province_info in PROVINCE_MAP.items():
    province_name = province_info['nome']
    
    if sigla not in all_data:
        print(f"[!] {sigla.upper()} non trovata in allData.json")
        continue
    
    province_data = all_data[sigla]
    table_data = province_data.get('tableData', [])
    
    sezioni_dettagli[province_name] = []
    
    # Extract sezioni from tableData
    # Skip header rows: row 0 = 'PROVINCIA NAME', row 1 = column headers
    for row in table_data[2:]:
        if isinstance(row, list) and len(row) >= 5:
            # Skip if this looks like a header row
            if row[0].upper() in ['SEZIONE', 'PROVINCIA'] or row[1] in ['Iscritt', 'Iscritti']:
                continue
            
            # Header structure: [nome, iscritti, presidio, responsabile, email]
            try:
                nome = row[0].strip()
                iscritti = int(row[1]) if isinstance(row[1], str) and row[1].isdigit() else row[1]
                presidio = row[2] if len(row) > 2 else None
                responsabile = row[3] if len(row) > 3 else None
                email = row[4] if len(row) > 4 else None
                
                # Skip se troppo vuoto
                if not nome or nome in ['SEZIONE', 'Iscritt']:
                    continue
                
                sezione = {
                    'nome': nome,
                    'iscritti': iscritti,
                    'presidio': presidio,
                    'responsabile': responsabile,
                    'email': email,
                    'provincia': province_name,
                    'sigla_provincia': PROVINCE_MAP[sigla]['sigla'],
                }
                sezioni_dettagli[province_name].append(sezione)
            except (ValueError, IndexError) as e:
                # Skip righe malformate
                pass
    
    print(f"[OK] {province_name}: {len(sezioni_dettagli[province_name])} sezioni estratte")

# Update knowledge base with detailed sezioni
kb['sezioni_complete'] = {
    'metadata': {
        'source': 'allData.json',
        'note': 'Dettaglio completo di tutte le sezioni per provincia',
        'data_aggiornamento': '2026-05-05'
    },
    'per_provincia': sezioni_dettagli
}

# Save updated knowledge base
with open('js/anb-complete-knowledge-base.json', 'w', encoding='utf-8') as f:
    json.dump(kb, f, indent=2, ensure_ascii=False)

print("\n[DONE] Knowledge Base aggiornato con sezioni_complete!")
print(f"[INFO] Totale sezioni: {sum(len(sezioni) for sezioni in sezioni_dettagli.values())}")
