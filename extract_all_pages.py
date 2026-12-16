#!/usr/bin/env python3
"""
Script per estarre dettagli da tutte le 24 pagine HTML
Legge i file HTML, estrae il contenuto di testo principale e metadata
Salva tutto nel knowledge base JSON per il RAG System
"""

import json
import os
from pathlib import Path
from html.parser import HTMLParser
import re

# HTML Parser class
class TextExtractor(HTMLParser):
    def __init__(self):
        super().__init__()
        self.text_parts = []
        self.skip_content = False
        
    def handle_starttag(self, tag, attrs):
        if tag in ['script', 'style']:
            self.skip_content = True
            
    def handle_endtag(self, tag):
        if tag in ['script', 'style']:
            self.skip_content = False
        elif tag in ['p', 'h1', 'h2', 'h3', 'h4', 'div', 'ul', 'table']:
            self.text_parts.append('\n')
            
    def handle_data(self, data):
        if not self.skip_content:
            text = data.strip()
            if text:
                self.text_parts.append(text)
    
    def get_text(self):
        return ' '.join(self.text_parts)

# Lista di tutte le 24 pagine
PAGES = [
    'ChiSiamo.html',
    'Documenti.html',
    'download_fanfare.html',
    'download_sezioni.html',
    'Download.html',
    'fanfare_eventi.html',
    'fanfare_moduli.html',
    'fanfare_nostre.html',
    'fanfare_raduni.html',
    'Fanfare.html',
    'index.html',
    'Moduli.html',
    'news_2026.html',
    'Organigramma_2026.html',
    'Organigramma_Modern.html',
    'Province_HTML.html',
    'raduni_italia_nord.html',
    'Raduni_Lombardia_2026.html',
    'Raduno_Nazionale_2026.html',
    'Reggimenti.html',
    'sezioni.html',
    'storia_bersaglieri.html',
    'Storia.html',
    'Storia_Modern.html',
]

def extract_text_from_html(filepath):
    """Estrae il testo principale da un file HTML"""
    try:
        with open(filepath, 'r', encoding='utf-8', errors='ignore') as f:
            html_content = f.read()
        
        parser = TextExtractor()
        parser.feed(html_content)
        text = parser.get_text()
        
        # Limpa whitespace multiplo
        text = re.sub(r'\s+', ' ', text).strip()
        
        # Limita a 3000 caratteri (estratto principale)
        return text[:3000] if text else ""
    except Exception as e:
        print(f"[ERR] Errore lettura {filepath}: {e}")
        return ""

def get_page_title(filepath):
    """Estrae il titolo dalla pagina"""
    try:
        with open(filepath, 'r', encoding='utf-8', errors='ignore') as f:
            content = f.read()
        
        # Cerca <title>
        title_match = re.search(r'<title[^>]*>([^<]+)</title>', content, re.IGNORECASE)
        if title_match:
            return title_match.group(1).strip()
        
        # Fallback: nome del file
        return Path(filepath).stem
    except:
        return Path(filepath).stem

# Read knowledge base
print("[1/3] Caricamento Knowledge Base...")
with open('js/anb-complete-knowledge-base.json', 'r', encoding='utf-8-sig') as f:
    kb = json.load(f)

# Estrai informazioni da tutte le pagine
print("[2/3] Estrazione da 24 pagine HTML...")
page_contents = {}

for page in PAGES:
    filepath = os.path.join('.', page)
    if os.path.exists(filepath):
        title = get_page_title(filepath)
        text = extract_text_from_html(filepath)
        
        with open(filepath, 'r', encoding='utf-8', errors='ignore') as f:
            html_size = len(f.read())
        
        page_contents[page] = {
            'title': title or page,
            'size_bytes': html_size,
            'text_preview': text[:1000],
            'full_text': text
        }
        print(f"  [OK] {page}: {len(text)} caratteri estratti")
    else:
        print(f"  [!] {page} NON TROVATO")

# Aggiungi al KB
kb['pagine_html_complete'] = {
    'metadata': {
        'source': 'Lettura diretta da 24 pagine HTML',
        'numero_pagine': len(page_contents),
        'data_aggiornamento': '2026-05-05',
        'note': 'Contenuto testuale completo di ogni pagina del sito ANB'
    },
    'pagine': page_contents
}

# Salva KB aggiornato
print("\n[3/3] Salvataggio Knowledge Base...")
with open('js/anb-complete-knowledge-base.json', 'w', encoding='utf-8') as f:
    json.dump(kb, f, indent=2, ensure_ascii=False)

print(f"\n[DONE] Knowledge Base aggiornato!")
print(f"  - Pagine elaborate: {len(page_contents)}")
print(f"  - Caratteri totali: {sum(len(p.get('full_text', '')) for p in page_contents.values())}")
