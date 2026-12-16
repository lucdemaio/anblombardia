import re

# Leggi il file RAG Knowledge Base
with open('js/rag-knowledge-base.js', 'r', encoding='utf-8') as f:
    kb_content = f.read()

# Leggi le entries FAQ (UTF-16 output)
with open('faq_entries_output.txt', 'r', encoding='utf-16') as f:
    faq_entries = f.read()

# Estrai solo gli entry (tra i commenti)
# Cerca la sezione tra "// TOTALE:" e "// Fine FAQ"
start_marker = "// TOTALE:"
end_marker = "// Fine FAQ"

start_idx = faq_entries.find(start_marker)
end_idx = faq_entries.find(end_marker)

if start_idx != -1 and end_idx != -1:
    # Estrai la sezione tra i marcatori, saltando il commento iniziale
    entries_section = faq_entries[faq_entries.find('\n', start_idx) + 1:end_idx]
    entries_section = entries_section.strip()
    
    # Aggiungi le entries prima del marcatore VIGEVANO 2027
    marker = "    // ==================== VIGEVANO 2027 ===================="
    if marker in kb_content:
        # Inserisci le entries FAQ prima del marcatore
        new_content = kb_content.replace(
            marker,
            entries_section + "\n\n" + marker
        )
        
        # Scrivi il file aggiornato
        with open('js/rag-knowledge-base.js', 'w', encoding='utf-8') as f:
            f.write(new_content)
        
        print("✅ SUCCESS: Inserted FAQ entries from ragnuovo.json into Knowledge Base")
        print(f"Old file size: {len(kb_content)} bytes")
        print(f"New file size: {len(new_content)} bytes")
        print(f"Added: {len(new_content) - len(kb_content)} bytes")
    else:
        print("❌ ERROR: Marker not found in Knowledge Base")
else:
    print("❌ ERROR: Could not extract FAQ entries from output file")
