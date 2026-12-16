#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""
Estrae dati dai file HTML consigli direttivi provincie
"""
import os
import re
from pathlib import Path
from html.parser import HTMLParser

class ConsiglioParser(HTMLParser):
    def __init__(self):
        super().__init__()
        self.data = {
            'province': {},
            'current_province': None,
            'current_section': None,
            'in_contact_name': False,
            'in_contact_details': False,
            'in_section_title': False,
            'buffer': ''
        }
        
    def handle_starttag(self, tag, attrs):
        attrs_dict = dict(attrs)
        if tag == 'div' and 'class' in attrs_dict:
            if 'header-title' in attrs_dict['class']:
                self.in_section_title = True
            elif 'section-title' in attrs_dict['class']:
                self.in_section_title = True
            elif 'contact-name' in attrs_dict['class']:
                self.in_contact_name = True
            elif 'contact-details' in attrs_dict['class']:
                self.in_contact_details = True
    
    def handle_endtag(self, tag):
        if tag == 'div':
            self.in_contact_name = False
            self.in_contact_details = False
            self.in_section_title = False

# Map province filenames to abbreviations and names
provinces_map = {
    'Bergamo': ('bg', 'Bergamo'),
    'Brescia': ('bs', 'Brescia'),
    'Como': ('co', 'Como'),
    'Cremona': ('cr', 'Cremona'),
    'Lecco': ('lc', 'Lecco'),
    'Milano': ('mi', 'Milano'),
    'Mantova': ('mn', 'Mantova'),
    'Pavia': ('pv', 'Pavia'),
    'Sondrio': ('so', 'Sondrio'),
    'Varese': ('va', 'Varese'),
}

consigli_dir = r'C:\Users\Luca\Desktop\Bersaglieri\anblombardia\province\consigli direttivi'

provinces_data = {}

for filename in sorted(os.listdir(consigli_dir)):
    if not filename.endswith('.html'):
        continue
    
    province_name = filename.replace('.html', '')
    if province_name not in provinces_map:
        continue
    
    abbrev, full_name = provinces_map[province_name]
    filepath = os.path.join(consigli_dir, filename)
    
    with open(filepath, 'r', encoding='utf-8') as f:
        content = f.read()
    
    # Extract header title (province name)
    header_match = re.search(r'<div class="header-title">.*?([A-Z]+)</div>', content)
    
    # Extract Presidente section
    presidente_match = re.search(
        r'<div class="section-title">👤 Presidente Provinciale</div>(.*?)(?=<div class="section">|<div class="divider"|$)',
        content,
        re.DOTALL
    )
    
    presidente_data = {}
    if presidente_match:
        pres_section = presidente_match.group(1) if presidente_match.group(1) else ""
        if not pres_section:
            pres_section = ""
        
        # Nome
        nome_match = re.search(r'<div class="contact-name">(.*?)</div>', pres_section)
        if nome_match:
            presidente_data['nome'] = nome_match.group(1).strip()
        
        # Telefono
        telefono_match = re.search(r'📞 <strong>([\d\.\s]+)</strong>', pres_section)
        if telefono_match:
            presidente_data['telefono'] = telefono_match.group(1).strip()
        
        # Email
        email_matches = re.findall(r'<a href="mailto:(.*?)">(.*?)</a>', pres_section)
        if email_matches:
            presidente_data['emails'] = [email[0] for email in email_matches]
    
    # Extract Vicepresidente
    vicepres_match = re.search(
        r'<div class="section-title">🤝 Vicepresidente</div>(.*?)(?=<div class="section">|<div class="divider"|$)',
        content,
        re.DOTALL
    )
    
    vicepresidente = ''
    if vicepres_match and vicepres_match.group(1):
        vicepres_section = vicepres_match.group(1)
        nome_match = re.search(r'<div class="contact-name">(.*?)</div>', vicepres_section)
        if nome_match:
            vicepresidente = nome_match.group(1).strip()
    
    # Extract Consiglieri
    consiglieri_match = re.search(
        r'<div class="section-title">👥 Consiglieri</div>(.*?)(?=<div class="divider"|$)',
        content,
        re.DOTALL
    )
    
    consiglieri = []
    if consiglieri_match and consiglieri_match.group(1):
        consiglieri_section = consiglieri_match.group(1)
        nomi = re.findall(r'<div class="contact-name">(.*?)</div>', consiglieri_section)
        consiglieri = [nome.strip() for nome in nomi]
    
    provinces_data[abbrev] = {
        'name': full_name,
        'presidente': presidente_data,
        'vicepresidente': vicepresidente,
        'consiglieri': consiglieri
    }
    
    print(f"✓ {full_name}: {presidente_data.get('nome', 'N/A')} | Vice: {vicepresidente} | Consiglieri: {len(consiglieri)}")

# Output dei dati in formato leggibile
print("\n=== RIEPILOGO DATI ===\n")
for abbrev in sorted(provinces_data.keys()):
    prov = provinces_data[abbrev]
    print(f"\n{prov['name'].upper()}")
    print(f"  Presidente: {prov['presidente'].get('nome', 'N/A')}")
    if prov['presidente'].get('telefono'):
        print(f"    Tel: {prov['presidente']['telefono']}")
    if prov['presidente'].get('emails'):
        print(f"    Email: {', '.join(prov['presidente']['emails'])}")
    print(f"  Vicepresidente: {prov['vicepresidente']}")
    print(f"  Consiglieri ({len(prov['consiglieri'])}): {', '.join(prov['consiglieri'][:3])}...")

# Save detailed data
import json
with open('consigli_data.json', 'w', encoding='utf-8') as f:
    json.dump(provinces_data, f, ensure_ascii=False, indent=2)

print("\n✓ Dati salvati in consigli_data.json")
