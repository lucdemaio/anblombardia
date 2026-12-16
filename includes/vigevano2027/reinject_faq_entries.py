#!/usr/bin/env python3
# -*- coding: utf-8 -*-
import re

# Read the KB
with open('js/rag-knowledge-base.js', 'r', encoding='utf-8') as f:
    kb = f.read()

# Read the new FAQ entries
with open('faq_entries_output.txt', 'r', encoding='utf-8', errors='ignore') as f:
    faq_output = f.read()

# Extract the FAQ block from output (between the header comment and first entry)
faq_start = faq_output.find('    { id: "faq_1_main"')
if faq_start == -1:
    print("❌ Could not find FAQ entries in output file")
    exit(1)

# Find the end of FAQ section (look for line starting with another major section)
# We'll extract until we hit something that's not FAQ
faq_block = faq_output[faq_start:]

# Now we need to remove ALL old faq entries from the KB and replace with new ones
# Find the marker for start of FAQ section
kb_faq_start_marker = '{ id: "faq_1_main"'
kb_faq_end_marker = '{ id: "faq_12_var3"'

faq_start_idx = kb.find(kb_faq_start_marker)
faq_end_idx = kb.find(kb_faq_end_marker)

if faq_start_idx > 0 and faq_end_idx > 0:
    # Find the end of faq_12_var3 entry (look for },\n)
    answer_end = kb.find('\n', faq_end_idx + len(kb_faq_end_marker))
    answer_end = kb.find('\n', answer_end + 1)  # Find the closing },
    
    # Extract the complete old FAQ section
    old_faq_section = kb[faq_start_idx:answer_end+2]
    
    # Replace with new FAQ block (ensure it ends with comma and newline)
    new_faq_block = faq_block.rstrip() + ',\n\n'
    
    kb = kb.replace(old_faq_section, new_faq_block)
    
    with open('js/rag-knowledge-base.js', 'w', encoding='utf-8') as f:
        f.write(kb)
    
    print('✅ Updated FAQ entries with corrected dates')
else:
    print("❌ Could not find FAQ section in KB")
