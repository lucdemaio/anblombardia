#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""
Estrae dati dai file HTML reggimenti
"""
import os
import re
from html.parser import HTMLParser

reggimenti_dir = r'C:\Users\Luca\Desktop\Bersaglieri\anblombardia\documenti\reggimenti'

reggimenti_data = {}

for filename in sorted(os.listdir(reggimenti_dir)):
    if not filename.endswith('.html'):
        continue
    
    match = re.search(r'reggimento_(\d+)', filename)
    if not match:
        continue
    
    num = match.group(1)
    filepath = os.path.join(reggimenti_dir, filename)
    
    with open(filepath, 'r', encoding='utf-8') as f:
        content = f.read()
    
    # Extract title/name
    title_match = re.search(r'<h1>(.*?)</h1>', content)
    title = title_match.group(1).strip() if title_match else f"Reggimento {num}"
    
    # Extract motto
    motto_match = re.search(r'<div class="reggimento-motto">(.*?)</div>', content)
    motto = motto_match.group(1).strip() if motto_match else ""
    
    # Extract Comandante
    comandante_match = re.search(r'<h3>Comandante</h3>.*?<p>(.*?)</p>', content, re.DOTALL)
    comandante = comandante_match.group(1).strip() if comandante_match else ""
    
    # Extract Sede
    sede_match = re.search(r'<h3>Sede</h3>.*?<p>(.*?)</p>', content, re.DOTALL)
    sede = sede_match.group(1).strip() if sede_match else ""
    
    # Extract image path from src
    img_match = re.search(r'<img src="(.*?)"', content)
    img_path = img_match.group(1) if img_match else ""
    
    # Get just the filename for relative path
    if img_path:
        img_filename = os.path.basename(img_path)
    else:
        img_filename = f"rgt_{num.zfill(2)}.png"
    
    reggimenti_data[num] = {
        'title': title,
        'motto': motto,
        'comandante': comandante,
        'sede': sede,
        'image': img_filename,
        'filename': filename
    }
    
    print(f"✓ {title}: {comandante} ({sede})")

print("\n=== REGGIMENTI ESTRATTI ===\n")
for num in sorted(reggimenti_data.keys()):
    rgt = reggimenti_data[num]
    print(f"{num}. {rgt['title']}")
    print(f"   Motto: {rgt['motto']}")
    print(f"   Comandante: {rgt['comandante']}")
    print(f"   Sede: {rgt['sede']}")
    print(f"   Immagine: {rgt['image']}\n")

import json
with open('reggimenti_data.json', 'w', encoding='utf-8') as f:
    json.dump(reggimenti_data, f, ensure_ascii=False, indent=2)

print("✓ Dati salvati in reggimenti_data.json")
