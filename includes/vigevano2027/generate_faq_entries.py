import json
import sys

sys.stdout.reconfigure(encoding='utf-8')

# Leggi il JSON
with open('ragnuovo.json', 'r', encoding='utf-8') as f:
    faq_data = json.load(f)

# Genera entries RAG
entries = []

for faq in faq_data:
    categoria = faq['categoria']
    domanda_principale = faq['domanda_principale']
    risposta = faq['risposta_corretta']
    varianti = faq['varianti']
    
    # Entry principale dalla domanda principale
    keywords_main = domanda_principale.lower().split()[:5]  # Prime 5 parole
    keywords_main.extend(categoria.lower().split()[:3])
    
    entry_main = {
        "id": f"faq_{faq['id']}_main",
        "question": domanda_principale,
        "keywords": keywords_main,
        "answer": risposta,
        "category": "faq_bersaglieri"
    }
    entries.append(entry_main)
    
    # Entries dalle varianti
    for idx, variante in enumerate(varianti):
        keywords_var = variante.lower().split()[:6]
        keywords_var.extend(categoria.lower().split()[:2])
        
        entry_var = {
            "id": f"faq_{faq['id']}_var{idx+1}",
            "question": variante,
            "keywords": keywords_var,
            "answer": risposta,
            "category": "faq_bersaglieri"
        }
        entries.append(entry_var)

# Stampa entries in formato JavaScript
print(f"// ========== FAQ BERSAGLIERI DAL FILE ragnuovo.json ==========")
print(f"// TOTALE: {len(entries)} entries da 12 FAQ\n")

for entry in entries:
    keywords_json = json.dumps(entry['keywords'])
    # Escape special characters in answer
    answer_safe = entry['answer'].replace('"', '\\"').replace('\n', ' ')
    print(f'    {{ id: "{entry["id"]}", question: "{entry["question"]}", keywords: {keywords_json}, answer: "{answer_safe}", category: "{entry["category"]}" }},')

print(f"\n// Fine FAQ - {len(entries)} entries generate")
