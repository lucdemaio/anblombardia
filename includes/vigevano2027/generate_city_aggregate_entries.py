#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""
Generate city aggregate entries for raduni queries like "a Bergamo ci sono stati dei raduni?"
"""

import re
import json

# Extract all city aggregates from Knowledge Base
with open('js/rag-knowledge-base.js', 'r', encoding='utf-8') as f:
    kb_content = f.read()

# Find all raduni entries with year and city
raduni_pattern = r'id:\s*"raduno_anno_(\d+)_([a-z_]+)".*?answer:\s*"([^"]+)"'
raduni_matches = re.findall(raduni_pattern, kb_content)

# Build city aggregates
city_data = {}  # city -> [(year, roman_numeral, answer_text), ...]

for year, city, answer in raduni_matches:
    if city not in city_data:
        city_data[city] = []
    
    # Extract Roman numeral from answer
    roman_match = re.search(r'(I{1,3}|IV|V|VI{1,3}|IX|X|XL|L|XC|C|CD|CM|M)°', answer)
    if roman_match:
        roman = roman_match.group(1) + '°'
        city_data[city].append({
            'year': year,
            'roman': roman,
            'answer': answer
        })

print(f"Found {len(city_data)} cities with raduni")

# Generate aggregate entries for each city
entries = []

for city in sorted(city_data.keys()):
    raduni_list = sorted(city_data[city], key=lambda x: int(x['year']))
    
    if len(raduni_list) == 0:
        continue
    
    # Build answer text
    raduni_text = ", ".join([f"{r['roman']} nel {r['year']}" for r in raduni_list])
    count = len(raduni_list)
    
    answer = f"A {city.replace('_', ' ').title()} si sono svolti {count} Raduni Nazionali dei Bersaglieri: {raduni_text}."
    
    # Generate 4 variant entries for each city
    city_display = city.replace('_', ' ').title()
    
    entries.append({
        'id': f"raduno_ci_sono_stati_{city}",
        'question': f"a {city.replace('_', ' ')} ci sono stati dei raduni",
        'keywords': city.replace('_', ' ').lower().split() + ["raduni", "ci", "sono", "stati"],
        'answer': answer,
        'category': "raduni_storici"
    })
    
    entries.append({
        'id': f"raduno_quanti_{city}",
        'question': f"quanti raduni a {city.replace('_', ' ')}",
        'keywords': ["quanti", "raduni"] + city.replace('_', ' ').lower().split() + ["numero"],
        'answer': answer,
        'category': "raduni_storici"
    })
    
    entries.append({
        'id': f"raduno_storia_{city}",
        'question': f"{city.replace('_', ' ')} raduni storia",
        'keywords': city.replace('_', ' ').lower().split() + ["raduni", "storia"],
        'answer': answer,
        'category': "raduni_storici"
    })
    
    entries.append({
        'id': f"raduno_quali_anni_{city}",
        'question': f"raduni {city.replace('_', ' ')} quali anni",
        'keywords': ["raduni"] + city.replace('_', ' ').lower().split() + ["anni", "quali"],
        'answer': answer,
        'category': "raduni_storici"
    })

print(f"Generated {len(entries)} city aggregate entries")

# Format as JavaScript
js_output = "// ========== CITY AGGREGATE ENTRIES (Generated) ==========\n"
js_output += "// One entry per city for queries like 'a Bergamo ci sono stati dei raduni?'\n\n"

for entry in entries:
    keywords_str = ', '.join([f'"{k}"' for k in entry['keywords']])
    js_output += f"    {{ id: \"{entry['id']}\", question: \"{entry['question']}\", keywords: [{keywords_str}], answer: \"{entry['answer']}\", category: \"{entry['category']}\" }},\n"

# Write output
with open('city_aggregate_entries.txt', 'w', encoding='utf-8') as f:
    f.write(js_output)

print(f"✅ Generated {len(entries)} entries")
print(f"Output written to: city_aggregate_entries.txt")

# Show sample
print("\nSample entries:")
for entry in entries[:8]:
    print(f"  {entry['id']}: {entry['answer'][:80]}...")
