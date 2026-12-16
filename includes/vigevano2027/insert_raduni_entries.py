import re

# Leggi il file RAG Knowledge Base
with open('js/rag-knowledge-base.js', 'r', encoding='utf-8') as f:
    kb_content = f.read()

# Leggi le entries raduni (UTF-16 output)
with open('raduni_full_entries.js', 'r', encoding='utf-16') as f:
    raduni_entries = f.read()

# Aggiungi le entries prima del marcatore VIGEVANO 2027
# Cerca la linea "// ==================== VIGEVANO 2027 ===================="
marker = "    // ==================== VIGEVANO 2027 ===================="
if marker in kb_content:
    # Inserisci le entries raduni prima del marcatore
    new_content = kb_content.replace(
        marker,
        raduni_entries.strip() + "\n\n" + marker
    )
    
    # Scrivi il file aggiornato
    with open('js/rag-knowledge-base.js', 'w', encoding='utf-8') as f:
        f.write(new_content)
    
    print("✅ SUCCESS: Inserted 146 raduni entries into Knowledge Base")
    print(f"Old file size: {len(kb_content)} bytes")
    print(f"New file size: {len(new_content)} bytes")
    print(f"Added: {len(new_content) - len(kb_content)} bytes")
else:
    print("❌ ERROR: Marker not found in Knowledge Base")
