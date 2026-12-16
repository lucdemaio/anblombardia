import zipfile
import xml.etree.ElementTree as ET
import os
import shutil
from pathlib import Path

# Cartella con i file provincia
province_folder = r'C:\Users\Luca\Desktop\Bersaglieri\anblombardia\province\dettaglio sezioni'
output_file = r'C:\Users\Luca\Desktop\Bersaglieri\anblombardia\provinces_data.txt'

# Mapping codici provincia
province_names = {
    'bg': 'Bergamo',
    'bs': 'Brescia',
    'co': 'Como',
    'cr': 'Cremona',
    'lc': 'Lecco',
    'mi': 'Milano',
    'mn': 'Mantova',
    'pv': 'Pavia',
    'so': 'Sondrio',
    'va': 'Varese'
}

def extract_text_from_docx(docx_path):
    """Estrae il testo da un file DOCX"""
    try:
        with zipfile.ZipFile(docx_path, 'r') as zip_ref:
            # Leggi document.xml
            xml_content = zip_ref.read('word/document.xml').decode('utf-8')
            
            # Parse XML
            root = ET.fromstring(xml_content)
            
            # Estrai tutti i paragrafi
            namespaces = {'w': 'http://schemas.openxmlformats.org/wordprocessingml/2006/main'}
            paragraphs = []
            
            # Estrai testo dai paragrafi
            for para in root.findall('.//w:p', namespaces):
                para_text = ''
                for text in para.findall('.//w:t', namespaces):
                    if text.text:
                        para_text += text.text
                if para_text:
                    paragraphs.append(para_text.strip())
            
            return paragraphs
    except Exception as e:
        print(f"Errore nell'estrazione di {docx_path}: {e}")
        return []

# Estrai dati da tutti i file
print("Estrazione dati da province...")
results = {}

for code, name in province_names.items():
    docx_file = os.path.join(province_folder, f'provincia-{code}.ocr.docx')
    if os.path.exists(docx_file):
        print(f"Elaborazione {name}...")
        text_lines = extract_text_from_docx(docx_file)
        results[code] = {
            'name': name,
            'data': text_lines
        }
    else:
        print(f"File non trovato: {docx_file}")

# Salva risultati
with open(output_file, 'w', encoding='utf-8') as f:
    for code in province_names.keys():
        if code in results:
            f.write(f"\n{'='*60}\n")
            f.write(f"PROVINCIA: {results[code]['name'].upper()}\n")
            f.write(f"{'='*60}\n\n")
            for line in results[code]['data']:
                f.write(f"{line}\n")
        else:
            f.write(f"\n{'='*60}\n")
            f.write(f"PROVINCIA: {province_names[code].upper()} - NON TROVATO\n")
            f.write(f"{'='*60}\n\n")

print(f"✓ Dati salvati in: {output_file}")
print("\nSintesi:")
for code in province_names.keys():
    status = "✓" if code in results else "✗"
    print(f"  {status} {province_names[code]}")
