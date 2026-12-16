#!/usr/bin/env python3
# -*- coding: utf-8 -*-

import re

# Leggi il file
with open(r'C:\Users\Luca\Desktop\Bersaglieri\anblombardia\provinces_data.txt', 'r', encoding='utf-8') as f:
    content = f.read()

# Split per provincia
blocks = re.split(r'=+\nPROVINCIA:\s*', content)

html_all = []

for block in blocks[1:]:  # Skip il primo (prima della prima provincia)
    lines = block.strip().split('\n')
    
    if not lines or not lines[0]:
        continue
    
    prov_name = lines[0].strip()
    
    # Mappatura codici
    code_map = {
        'BERGAMO': 'bg', 'BRESCIA': 'bs', 'COMO': 'co', 'CREMONA': 'cr',
        'LECCO': 'lc', 'MILANO': 'mi', 'MANTOVA': 'mn', 'PAVIA': 'pv',
        'SONDRIO': 'so', 'VARESE': 'va'
    }
    
    code = code_map.get(prov_name, '')
    if not code:
        continue
    
    # Parse sezioni
    sezioni = []
    i = 0
    
    # Salta intestazione fino a trovare un numero (iscritti della prima sezione)
    while i < len(lines):
        if lines[i].isdigit() and len(lines[i]) <= 3:
            # Trovato il primo numero di iscritti, inizio parsing
            city = lines[i-1].strip()
            break
        i += 1
    
    # Parse sezioni finché non trovi il totale (numeri grandi o data)
    while i < len(lines):
        line = lines[i].strip()
        i += 1
        
        if not line:
            continue
        
        # Check se è la data finale
        if re.match(r'\d{1,2}/\d{1,2}/\d{4}', line):
            break
        
        # Se è un numero a 1-3 cifre, potrebbe essere iscritti
        if line.isdigit() and len(line) <= 3 and i < len(lines):
            iscritti = line
            
            # Prossima riga dovrebbe essere beneficiari
            next_line = lines[i].strip()
            i += 1
            
            if next_line.isdigit():
                beneficiari = next_line
                
                # Prossima riga dovrebbe essere il nome del presidente
                pres_line = lines[i].strip()
                i += 1
                
                # Prossima riga dovrebbe essere l'email
                email_line = lines[i].strip() if i < len(lines) else ''
                i += 1
                
                if pres_line.startswith('BERS') and '@' in email_line:
                    sezioni.append({
                        'city': city if i > 0 else '',
                        'iscritti': iscritti,
                        'beneficiari': beneficiari,
                        'presidente': pres_line,
                        'email': email_line
                    })
                    
                    # Prossima città
                    city = lines[i].strip() if i < len(lines) and not lines[i].isdigit() else ''
                    if city and not city.startswith('BERS'):
                        pass  # Mantieni city per la prossima sezione
                    else:
                        city = ''
        else:
            # È il nome della città per la prossima sezione
            if line and not line.startswith('BERS') and not '@' in line and not line.isdigit():
                city = line
    
    # Calcola totali
    total_isc = sum(int(s['iscritti']) for s in sezioni if s.get('iscritti'))
    total_ben = sum(int(s['beneficiari']) for s in sezioni if s.get('beneficiari'))
    
    # Se nessuna sezione parsata, leggi il file direttamente dal blocco
    if not sezioni and prov_name != 'BERGAMO':  # Bergamo è già nel file HTML
        # Parse alternativo: estrai le coppie di numeri e nomi BERS
        pattern = r'([A-Z][A-Z\s&\(\)-]*)\n(\d+)\n(\d+)\n(BERS[^\n]*)\n([^\n@]*@[^\n]+)'
        matches = re.finditer(pattern, '\n'.join(lines))
        
        for match in matches:
            sezioni.append({
                'city': match.group(1).strip(),
                'iscritti': match.group(2),
                'beneficiari': match.group(3),
                'presidente': match.group(4).strip(),
                'email': match.group(5).strip()
            })
        
        total_isc = sum(int(s['iscritti']) for s in sezioni if s.get('iscritti'))
        total_ben = sum(int(s['beneficiari']) for s in sezioni if s.get('beneficiari'))
    
    # Se nemmeno così, calcola dai numeri finali nel blocco
    if not sezioni:
        # Ultimi numeri sono i totali
        numbers = re.findall(r'\b\d+\b', block)
        if len(numbers) >= 2:
            total_isc = int(numbers[-2])
            total_ben = int(numbers[-1])
    
    # Genera HTML se non è Bergamo
    if prov_name != 'BERGAMO' and sezioni:
        html = f'''                <!-- {prov_name.upper()} -->
                <section id="{code}" class="province-section fade-in">
                    <h2>📍 {prov_name.title()}</h2>
                    <div class="provincia-info">{len(sezioni)} sezioni | {total_isc} iscritti | {total_ben} beneficiari</div>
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
        
        for sez in sezioni:
            html += f'''                            <tr><td>{sez['city'].title()}</td><td class="numero">{sez['iscritti']}</td><td class="numero">{sez['beneficiari']}</td><td class="responsabile">{sez['presidente']}</td><td><a href="mailto:{sez['email']}">{sez['email']}</a></td></tr>
'''
        
        html += f'''                            <tr style="background: rgba(220, 20, 60, 0.1); font-weight: bold;"><td>TOTALE</td><td class="numero">{total_isc}</td><td class="numero">{total_ben}</td><td colspan="2" style="text-align: center; font-size: 0.9rem;">Aggiornato 31/12/2025</td></tr>
                        </tbody>
                    </table>
                </section>

'''
        html_all.append(html)

# Salva
with open(r'C:\Users\Luca\Desktop\Bersaglieri\anblombardia\provinces_html_final.txt', 'w', encoding='utf-8') as f:
    f.write(''.join(html_all))

print("✓ HTML generato")
