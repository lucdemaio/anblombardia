import zipfile
import xml.etree.ElementTree as ET

# Apri il file DOCX come ZIP
docx_path = r'documenti/FANFARE AI RADUNO REGIONALI.docx'

try:
    with zipfile.ZipFile(docx_path, 'r') as zip_ref:
        # Leggi il file XML principale
        with zip_ref.open('word/document.xml') as xml_file:
            tree = ET.parse(xml_file)
            root = tree.getroot()
            
            # Estrai tutto il testo
            namespaces = {'w': 'http://schemas.openxmlformats.org/wordprocessingml/2006/main'}
            text_elements = root.findall('.//w:t', namespaces)
            
            full_text = ''.join([elem.text for elem in text_elements if elem.text])
            print(full_text)
            
except Exception as e:
    print(f"Errore: {e}")
    import traceback
    traceback.print_exc()
