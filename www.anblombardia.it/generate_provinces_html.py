import re

# Leggi il file dati estratti
with open(r'C:\Users\Luca\Desktop\Bersaglieri\anblombardia\provinces_data.txt', 'r', encoding='utf-8') as f:
    data = f.read()

# Parse dei dati per ogni provincia
provinces = {}
current_province = None
current_data = []

for line in data.split('\n'):
    if line.startswith('PROVINCIA:'):
        if current_province:
            provinces[current_province] = current_data
        current_province = line.split('PROVINCIA:')[1].strip()
        current_data = []
    elif line and not line.startswith('=') and current_province:
        current_data.append(line)

if current_province:
    provinces[current_province] = current_data

# Mappa provincia->codice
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

def parse_province_data(lines):
    """Parse dei dati di una provincia dalla lista di righe"""
    rows = []
    i = 0
    
    # Salta l'header
    while i < len(lines) and 'SEZIONE' not in lines[i]:
        i += 1
    
    if i >= len(lines):
        return rows, "0", "0"
    
    # Salta la riga di header
    i += 1
    
    # Leggi le righe fino al totale
    current_row = []
    for line in lines[i:]:
        line = line.strip()
        if not line:
            continue
        
        # Check se è una riga di totale (numero singolo elevato o data)
        if line.isdigit() and len(line) <= 6:
            # Potrebbe essere iscritti o beneficiari totali
            if current_row and len(current_row) >= 4:
                rows.append(current_row)
                current_row = []
            # Se trovato un numero da solo, probabilmente è il totale
            if len(rows) > 0:
                break
        elif '/' in line and len(line) == 10:  # Data formato GG/MM/AAAA
            break
        else:
            # È parte di una riga di dati
            if '@' in line:  # È un'email
                current_row.append(line)
            elif current_row and len(current_row) == 4:  # Completa la riga
                rows.append(current_row)
                current_row = [line]
            else:
                current_row.append(line)
    
    # Calcola totali
    total_iscritti = 0
    total_beneficiari = 0
    
    for row in rows:
        if len(row) >= 2 and row[1].isdigit() and len(row) >= 3 and row[2].isdigit():
            try:
                total_iscritti += int(row[1])
                total_beneficiari += int(row[2])
            except:
                pass
    
    return rows, str(total_iscritti), str(total_beneficiari)

# Genera HTML per ogni provincia
html_sections = {}

for prov_name in ['BRESCIA', 'COMO', 'CREMONA', 'LECCO', 'MILANO', 'MANTOVA', 'PAVIA', 'SONDRIO', 'VARESE']:
    if prov_name in provinces:
        rows, total_iscritti, total_beneficiari = parse_province_data(provinces[prov_name])
        
        html = f'''                <!-- {prov_name.upper()} -->
                <section id="{province_map[prov_name]}" class="province-section fade-in">
                    <h2>📍 {prov_name.title()}</h2>
                    <div class="provincia-info">{len(rows)} sezioni | {total_iscritti} iscritti | {total_beneficiari} beneficiari</div>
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
        
        for row in rows:
            if len(row) >= 5:
                city = row[0].title()
                iscritti = row[1]
                beneficiari = row[2]
                responsabile = row[3]
                email = row[4]
                
                html += f'''                            <tr><td>{city}</td><td class="numero">{iscritti}</td><td class="numero">{beneficiari}</td><td class="responsabile">{responsabile}</td><td><a href="mailto:{email}">{email}</a></td></tr>
'''
        
        html += f'''                            <tr style="background: rgba(220, 20, 60, 0.1); font-weight: bold;"><td>TOTALE</td><td class="numero">{total_iscritti}</td><td class="numero">{total_beneficiari}</td><td colspan="2" style="text-align: center; font-size: 0.9rem;">Aggiornato 31/12/2025</td></tr>
                        </tbody>
                    </table>
                </section>
'''
        
        html_sections[prov_name] = html

# Salva il codice HTML in un file
with open(r'C:\Users\Luca\Desktop\Bersaglieri\anblombardia\provinces_html.txt', 'w', encoding='utf-8') as f:
    for prov in ['BRESCIA', 'COMO', 'CREMONA', 'LECCO', 'MILANO', 'MANTOVA', 'PAVIA', 'SONDRIO', 'VARESE']:
        if prov in html_sections:
            f.write(html_sections[prov])
            f.write('\n\n')

print("✓ HTML generato per le province:")
for prov in html_sections.keys():
    code = province_map[prov]
    print(f"  ✓ {prov}")

print(f"\nFile salvato in: C:\\Users\\Luca\\Desktop\\Bersaglieri\\anblombardia\\provinces_html.txt")
