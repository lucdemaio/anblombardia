#!/usr/bin/env python3
# -*- coding: utf-8 -*-
import sys
try:
    from docx import Document
except ImportError:
    import subprocess
    subprocess.check_call([sys.executable, "-m", "pip", "install", "python-docx", "-q"])
    from docx import Document

docx_path = 'doc/organigramma1.docx'
try:
    doc = Document(docx_path)
    print("=== CONTENUTO ORGANIGRAMMA ===\n")
    for para in doc.paragraphs:
        if para.text.strip():
            print(para.text)
except FileNotFoundError:
    print(f"File non trovato: {docx_path}")
except Exception as e:
    print(f"Errore: {e}")
