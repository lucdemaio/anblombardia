#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""
Integra i dati dal file rag_database totale.txt nel Knowledge Base JSON
Versione 2.0 - Maggio 2026
"""

import json
import os
import re
from pathlib import Path

# Configurazione percorsi
RAG_TXT = r"C:\Users\Luca\Desktop\anblombardia1\rag_database totale.txt"
KB_JSON = r"C:\Users\Luca\Desktop\anblombardia1\js\anb-complete-knowledge-base.json"
OUTPUT_JSON = r"C:\Users\Luca\Desktop\anblombardia1\js\anb-complete-knowledge-base-v2.json"

def parse_rag_database():
    """Parsa il file txt e estrae i dati strutturati"""
    
    data = {
        "sources": {},
        "raw_content": []
    }
    
    try:
        with open(RAG_TXT, 'r', encoding='utf-8') as f:
            content = f.read()
        
        # Divide per sorgenti [SOURCE: ...]
        sources = re.split(r'\[SOURCE: ([^\]]+)\]', content)
        
        # Estrae ogni fonte
        for i in range(1, len(sources), 2):
            source_name = sources[i]
            source_content = sources[i + 1] if i + 1 < len(sources) else ""
            
            # Estrae metadata da source_name
            data["sources"][source_name] = {
                "filename": source_name,
                "content": source_content.strip(),
                "size_bytes": len(source_content.encode('utf-8')),
                "extracted_date": "2026-05-06"
            }
        
        print(f"✅ Estratte {len(data['sources'])} fonti dal file TXT")
        return data
        
    except Exception as e:
        print(f"❌ Errore parsing txt: {e}")
        return None

def load_existing_kb():
    """Carica il Knowledge Base esistente"""
    try:
        with open(KB_JSON, 'r', encoding='utf-8') as f:
            return json.load(f)
    except Exception as e:
        print(f"❌ Errore caricamento KB: {e}")
        return None

def integrate_data(kb, rag_data):
    """Integra i dati dal txt nel Knowledge Base"""
    
    if not kb:
        kb = {"metadata": {}, "sources_raw": {}}
    
    # Aggiorna metadata
    kb["metadata"]["last_rag_integration"] = "2026-05-06T12:00:00"
    kb["metadata"]["rag_database_sources_count"] = len(rag_data["sources"])
    kb["metadata"]["version"] = "3.1-RAG-INTEGRATED"
    
    # Aggiungi sezione per i dati raw dal txt
    if "sources_raw" not in kb:
        kb["sources_raw"] = {}
    
    kb["sources_raw"].update(rag_data["sources"])
    
    # Estrai informazioni strutturate dalle fonti
    extract_provincie(kb, rag_data)
    extract_fanfare(kb, rag_data)
    extract_reggimenti(kb, rag_data)
    extract_raduni(kb, rag_data)
    extract_decorazioni(kb, rag_data)
    
    return kb

def extract_provincie(kb, rag_data):
    """Estrae info province dalle fonti"""
    if "province_enhanced" not in kb:
        kb["province_enhanced"] = {}
    
    # Estrae le province dalle fonti (Bergamo.html, Brescia.html, etc.)
    province_map = {
        "Bergamo.html": "Bergamo",
        "Brescia.html": "Brescia", 
        "Como.html": "Como",
        "Cremona.html": "Cremona",
        "Lecco.html": "Lecco",
        "Milano.html": "Milano",
        "Mantova.html": "Mantova",
        "Pavia.html": "Pavia",
        "Sondrio.html": "Sondrio",
        "Varese.html": "Varese"
    }
    
    for source_file, provincia_name in province_map.items():
        if source_file in rag_data["sources"]:
            content = rag_data["sources"][source_file]["content"]
            # Estrae info dal contenuto
            if provincia_name not in kb["province_enhanced"]:
                kb["province_enhanced"][provincia_name] = {
                    "nome": provincia_name,
                    "raw_content": content,
                    "source": source_file
                }
    
    print(f"✅ Estratte {len(kb['province_enhanced'])} province")

def extract_fanfare(kb, rag_data):
    """Estrae info fanfare dalle fonti"""
    if "fanfare_sources" not in kb:
        kb["fanfare_sources"] = {}
    
    fanfare_files = [f for f in rag_data["sources"].keys() if "fanfare" in f.lower() or "Tabella_Fanfare" in f]
    
    for source_file in fanfare_files:
        content = rag_data["sources"][source_file]["content"]
        kb["fanfare_sources"][source_file] = {
            "filename": source_file,
            "raw_data": content
        }
    
    print(f"✅ Identificate {len(kb['fanfare_sources'])} fonti fanfare")

def extract_reggimenti(kb, rag_data):
    """Estrae info reggimenti dalle fonti"""
    if "reggimenti_enhanced" not in kb:
        kb["reggimenti_enhanced"] = {}
    
    reggimenti_files = [f for f in rag_data["sources"].keys() if "reggimento" in f.lower()]
    
    reggimenti_map = {
        "reggimento_01.html": {"numero": "1", "nome": "1° Reggimento"},
        "reggimento_03.html": {"numero": "3", "nome": "3° Reggimento"},
        "reggimento_06.html": {"numero": "6", "nome": "6° Reggimento"},
        "reggimento_07.html": {"numero": "7", "nome": "7° Reggimento"},
        "reggimento_08.html": {"numero": "8", "nome": "8° Reggimento"},
        "reggimento_11.html": {"numero": "11", "nome": "11° Reggimento"}
    }
    
    for source_file, source_content in [(f, rag_data["sources"][f]["content"]) for f in reggimenti_files]:
        if source_file in reggimenti_map:
            info = reggimenti_map[source_file]
            kb["reggimenti_enhanced"][source_file] = {
                "numero": info["numero"],
                "nome": info["nome"],
                "raw_content": source_content,
                "source_file": source_file
            }
    
    print(f"✅ Estratte info da {len(kb['reggimenti_enhanced'])} reggimenti")

def extract_raduni(kb, rag_data):
    """Estrae info raduni dalle fonti"""
    if "raduni_sources" not in kb:
        kb["raduni_sources"] = {}
    
    raduni_files = [f for f in rag_data["sources"].keys() if "radun" in f.lower() or "Raduno" in f]
    
    for source_file in raduni_files:
        if source_file in rag_data["sources"]:
            content = rag_data["sources"][source_file]["content"]
            kb["raduni_sources"][source_file] = {
                "filename": source_file,
                "raw_data": content
            }
    
    print(f"✅ Identificate {len(kb['raduni_sources'])} fonti raduni/eventi")

def extract_decorazioni(kb, rag_data):
    """Estrae info decorazioni dalle fonti"""
    if "decorazioni_sources" not in kb:
        kb["decorazioni_sources"] = {}
    
    deco_files = [f for f in rag_data["sources"].keys() if "Decor" in f or "MOVM" in f]
    
    for source_file in deco_files:
        if source_file in rag_data["sources"]:
            content = rag_data["sources"][source_file]["content"]
            kb["decorazioni_sources"][source_file] = {
                "filename": source_file,
                "raw_data": content
            }
    
    print(f"✅ Identificate {len(kb['decorazioni_sources'])} fonti decorazioni")

def save_kb(kb, output_path):
    """Salva il Knowledge Base aggiornato"""
    try:
        with open(output_path, 'w', encoding='utf-8') as f:
            json.dump(kb, f, ensure_ascii=False, indent=2)
        print(f"✅ Knowledge Base salvato: {output_path}")
        return True
    except Exception as e:
        print(f"❌ Errore salvataggio KB: {e}")
        return False

def main():
    print("=" * 70)
    print("🔄 INTEGRAZIONE RAG DATABASE IN KNOWLEDGE BASE")
    print("=" * 70)
    
    # 1. Parsa il file txt
    print("\n1️⃣  Parsing file txt...")
    rag_data = parse_rag_database()
    if not rag_data:
        return False
    
    # 2. Carica KB esistente
    print("\n2️⃣  Caricamento Knowledge Base attuale...")
    kb = load_existing_kb()
    
    # 3. Integra i dati
    print("\n3️⃣  Integrazione dei dati...")
    kb = integrate_data(kb, rag_data)
    
    # 4. Salva il nuovo KB
    print("\n4️⃣  Salvataggio Knowledge Base aggiornato...")
    if save_kb(kb, OUTPUT_JSON):
        print("\n" + "=" * 70)
        print("✅ INTEGRAZIONE COMPLETATA CON SUCCESSO!")
        print("=" * 70)
        print(f"\n📊 Statistiche:")
        print(f"   - Fonti estratte dal txt: {len(rag_data['sources'])}")
        print(f"   - Dimensione KB: {len(json.dumps(kb)) / 1024:.1f} KB")
        print(f"   - Versione: {kb.get('metadata', {}).get('version', 'N/A')}")
        print(f"\n💾 File generato: {OUTPUT_JSON}")
        return True
    else:
        print("\n❌ Errore nel salvataggio!")
        return False

if __name__ == "__main__":
    main()
