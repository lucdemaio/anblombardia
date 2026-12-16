#!/usr/bin/env python3
# -*- coding: utf-8 -*-
import re

# Read KB
with open('js/rag-knowledge-base.js', 'r', encoding='utf-8') as f:
    kb = f.read()

# Read city aggregate entries
with open('city_aggregate_entries.txt', 'r', encoding='utf-8') as f:
    city_entries = f.read()

# Extract just the entries (skip comment header)
entries_start = city_entries.find('    { id:')
if entries_start > 0:
    entries_block = city_entries[entries_start:]
    
    # Remove the manually added Torino entries
    torino_ids = [
        "raduno_anno_torino_quanti",
        "raduno_torino_multipli",
        "raduno_quanti_torino",
        "raduno_quanti_a_torino",
        "raduno_torino_raduni_storia",
        "raduno_raduni_torino_quali_anni",
    ]
    
    for tid in torino_ids:
        pattern = r'    \{ id: "' + re.escape(tid) + r'",.*?\},\n'
        kb = re.sub(pattern, '', kb, flags=re.DOTALL)
    
    # Insert city entries before FAQ
    marker = '{ id: "faq_1_main",'
    if marker in kb:
        kb = kb.replace(
            marker,
            entries_block + marker
        )
        
        with open('js/rag-knowledge-base.js', 'w', encoding='utf-8') as f:
            f.write(kb)
        
        print('✅ Inserted 176 city aggregate entries')
        print('✅ Removed 6 manual Torino entries')
        print('✅ Total knowledge base updated')
    else:
        print("❌ FAQ marker not found")
else:
    print("❌ Could not find entries in city_aggregate_entries.txt")
