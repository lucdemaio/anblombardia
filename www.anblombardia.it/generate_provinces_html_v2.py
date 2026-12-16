#!/usr/bin/env python3
# -*- coding: utf-8 -*-

import re

def parse_provinces_data():
    """Parse del file provinces_data.txt"""
    
    with open(r'C:\Users\Luca\Desktop\Bersaglieri\anblombardia\provinces_data.txt', 'r', encoding='utf-8') as f:
        content = f.read()
    
    # Split per ogni provincia
    provinces_raw = re.split(r'=+\nPROVINCIA:', content)
    
    provinces_data = {}
    
    for block in provinces_raw[1:]:  # Skip il primo che è before prima provincia
        lines = block.strip().split('\n')
        
        if not lines:
            continue
        
        # Prendi il nome della provincia
        prov_name = lines[0].strip()
        
        # Estrai le righe dati
        prov_lines = lines[1:]
        
        # Parse delle sezioni
        sections = []
        i = 0
        
        # Salta intestazione (PROVINCIA NOME, SEZIONE, Iscritti, etc)
        while i < len(prov_lines) and ('SEZIONE' not in prov_lines[i] and 'Iscritt' not in prov_lines[i]):
            i += 1
        i += 2  # Salta SEZIONE e i
        
        # Leggi tutte le sezioni finché non trovi un numero grande (totale)
        current_section = None
        while i < len(prov_lines):
            line = prov_lines[i].strip()
            i += 1
            
            if not line:
                continue
            
            # Check se è una riga di totale (data o numero grande)
            if '/' in line and len(line.split('/')) == 3:  # È una data
                break
            
            # Se è un numero a 4 cifre da solo, è il totale iscritti
            if line.isdigit() and len(line) >= 3:
                if i < len(prov_lines):
                    next_line = prov_lines[i].strip()
                    if next_line.isdigit():  # È il beneficiari
                        # Abbiamo il totale
                        total_iscritti = int(line)
                        total_beneficiari = int(next_line)
                        i += 2  # Salta la data
                        break
                continue
            
            # È una sezione se contiene una capitale (maiuscolo)
            if line[0].isupper() and not line.startswith('BERS'):
                if current_section:
                    sections.append(current_section)
                current_section = {
                    'name': line,
                    'iscritti': '',
                    'beneficiari': '',
                    'presidente': '',
                    'email': ''
                }
            elif current_section and line.isdigit():
                if not current_section['iscritti']:
                    current_section['iscritti'] = line
                elif not current_section['beneficiari']:
                    current_section['beneficiari'] = line
            elif current_section and line.startswith('BERS'):
                current_section['presidente'] = line
            elif current_section and '@' in line:
                current_section['email'] = line
        
        if current_section and current_section.get('email'):
            sections.append(current_section)
        
        if sections:
            provinces_data[prov_name] = {
                'sections': sections,
                'total_iscritti': total_iscritti if 'total_iscritti' in locals() else 0,
                'total_beneficiari': total_beneficiari if 'total_beneficiari' in locals() else 0
            }
    
    return provinces_data

# Parse
provinces = parse_provinces_data()

# Generate HTML
html_output = []

province_map = {
    'BERGAMO': 'bg',
    'BRESCIA': 'bs',
    'COMO': 'co',
    'CREMONA': 'cr',
    'LECCO': 'lc',
    'MILANO': 'mi',
    'MANTOVA': 'mn',
    'PAVIA': 'pv',
    'SONDRIO': 'so',
    'VARESE': 'va'
}

for prov_name in ['BRESCIA', 'COMO', 'CREMONA', 'LECCO', 'MILANO', 'MANTOVA', 'PAVIA', 'SONDRIO', 'VARESE']:
    if prov_name in provinces:
        data = provinces[prov_name]
        sections = data['sections']
        
        # Calcola totali
        total_isc = sum(int(s.get('iscritti', '0') or '0') for s in sections if s.get('iscritti'))
        total_ben = sum(int(s.get('beneficiari', '0') or '0') for s in sections if s.get('beneficiari'))
        
        code = province_map[prov_name]
        
        html = f'''                <!-- {prov_name.upper()} -->
                <section id="{code}" class="province-section fade-in">
                    <h2>📍 {prov_name.title()}</h2>
                    <div class="provincia-info">{len(sections)} sezioni | {total_isc} iscritti | {total_ben} beneficiari</div>
                    <table class="sezioni-table">
                        <thead>
                            <tr>
                                <th>Sezione / Città</th>
                                <th class="numero">Iscritti</th>
                                <th class="numero">Beneficiari</th>
                                <th>Responsabile Sezione</th>
                                <th>Contatti</th>
                            </tr>
                        </thead>
                        <tbody>
'''
        
        for sec in sections:
            city = sec['name'].title()
            isc = sec.get('iscritti', '')
            ben = sec.get('beneficiari', '')
            pres = sec.get('presidente', '')
            email = sec.get('email', '')
            
            html += f'''                            <tr><td>{city}</td><td class="numero">{isc}</td><td class="numero">{ben}</td><td class="responsabile">{pres}</td><td><a href="mailto:{email}">{email}</a></td></tr>
'''
        
        html += f'''                            <tr style="background: rgba(220, 20, 60, 0.1); font-weight: bold;"><td>TOTALE</td><td class="numero">{total_isc}</td><td class="numero">{total_ben}</td><td colspan="2" style="text-align: center; font-size: 0.9rem;">Aggiornato 31/12/2025</td></tr>
                        </tbody>
                    </table>
                </section>

'''
        html_output.append(html)

# Salva
with open(r'C:\Users\Luca\Desktop\Bersaglieri\anblombardia\provinces_html_v2.txt', 'w', encoding='utf-8') as f:
    f.write(''.join(html_output))

print("✓ HTML generato per le province:")
for prov in ['BRESCIA', 'COMO', 'CREMONA', 'LECCO', 'MILANO', 'MANTOVA', 'PAVIA', 'SONDRIO', 'VARESE']:
    if prov in provinces:
        print(f"  ✓ {prov}: {len(provinces[prov]['sections'])} sezioni")

print(f"\nFile salvato: C:\\Users\\Luca\\Desktop\\Bersaglieri\\anblombardia\\provinces_html_v2.txt")
