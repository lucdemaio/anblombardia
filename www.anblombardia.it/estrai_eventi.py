#!/usr/bin/env python3
"""
Estrae gli eventi dal fanfare.html e crea eventi.json
"""
import json
import re
from pathlib import Path

# Mapping mesi
MESI = {
    'gennaio': 1, 'febbraio': 2, 'marzo': 3, 'aprile': 4,
    'maggio': 5, 'giugno': 6, 'luglio': 7, 'agosto': 8,
    'settembre': 9, 'ottobre': 10, 'novembre': 11, 'dicembre': 12,
}

def estrai_eventi():
    """Estrae tutti gli eventi dal fanfare.html"""
    
    html_path = Path(__file__).parent / 'fanfare.html'
    with open(html_path, 'r', encoding='utf-8') as f:
        html = f.read()
    
    eventi = []
    event_id = 1
    
    # Itera per ogni mese
    for mese_name, mese_num in MESI.items():
        # Regex per trovare il section di un mese
        pattern = rf'<div class="month-content[^"]*" data-month="{mese_name}">(.*?)</div>\s*<div class="month-content"'
        match = re.search(pattern, html, re.DOTALL)
        
        if not match:
            # Ultimo mese non ha un div month-content dopo
            pattern = rf'<div class="month-content[^"]*" data-month="{mese_name}">(.*?)</section>'
            match = re.search(pattern, html, re.DOTALL)
        
        if not match:
            continue
        
        content = match.group(1)
        
        # Trova tutte le righe di tabella (con o senza classe)
        rows = re.findall(r'<tr(?:\s+class="([^"]*)")?[^>]*>(.*?)</tr>', content)
        
        for classe, row_html in rows:
            # Estrai le celle
            cells = re.findall(r'<td>(.*?)</td>', row_html)
            
            if len(cells) < 3:
                continue
            
            data = cells[0].strip()
            descrizione = cells[1].strip()
            luogo = cells[2].strip()
            fanfara = cells[3].strip() if len(cells) > 3 else ''
            
            # Salta righe vuote
            if not data or not luogo:
                continue
            
            # Determina il tipo
            tipo = ''
            if classe:
                if 'estero' in classe:
                    tipo = 'estero'
                elif 'fuori-regione' in classe:
                    tipo = 'fuori-regione'
            
            evento = {
                'id': event_id,
                'data': data,
                'descrizione': descrizione,
                'luogo': luogo,
                'fanfara': fanfara,
                'mese': mese_num,
                'tipo': tipo
            }
            
            eventi.append(evento)
            event_id += 1
    
    return eventi

def main():
    """Main function"""
    print("Estrazione eventi dal fanfare.html...")
    
    eventi = estrai_eventi()
    print(f"Trovati {len(eventi)} eventi")
    
    # Salva in JSON
    json_path = Path(__file__).parent / 'eventi.json'
    with open(json_path, 'w', encoding='utf-8') as f:
        json.dump(eventi, f, ensure_ascii=False, indent=2)
    
    print(f"Salvati in {json_path}")
    
    # Stampa i primi 3 eventi come verifica
    print("\nPrimi 3 eventi:")
    for evt in eventi[:3]:
        print(f"  {evt}")

if __name__ == '__main__':
    main()
