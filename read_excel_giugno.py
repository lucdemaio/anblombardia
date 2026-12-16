import zipfile
import xml.etree.ElementTree as ET
from datetime import datetime

# Apri il file XLSX come ZIP
xlsx_path = r'documenti/Calendario2026 03-06 11 giugno.xlsx'

try:
    with zipfile.ZipFile(xlsx_path, 'r') as zip_ref:
        # Leggi il file XML principale
        with zip_ref.open('xl/worksheets/sheet1.xml') as xml_file:
            tree = ET.parse(xml_file)
            root = tree.getroot()
            
            # Namespace per Excel
            ns = {
                'ss': 'http://schemas.openxmlformats.org/spreadsheetml/2006/main'
            }
            
            # Estrai tutte le righe
            rows = root.findall('.//ss:row', ns)
            
            giugno_rows = []
            
            # Salta l'header (prima riga)
            for row_idx, row in enumerate(rows[1:], start=2):
                cells = row.findall('.//ss:c', ns)
                
                if len(cells) < 4:
                    continue
                
                # Estrai i valori dalle celle
                row_data = []
                for cell in cells[:4]:  # Prendi solo le prime 4 colonne
                    value_elem = cell.find('.//ss:v', ns)
                    if value_elem is not None:
                        row_data.append(value_elem.text)
                    else:
                        row_data.append('')
                
                # Se la riga ha dati
                if any(row_data):
                    data = row_data[0]  # Data
                    evento = row_data[1]  # Evento
                    luogo = row_data[2]  # Luogo
                    fanfara = row_data[3]  # Fanfara
                    
                    # Controlla se è giugno (data contiene "giugno" o è tra 1-30 giugno)
                    if data and ('giugno' in str(data).lower() or (data.isdigit() and 1 <= int(data) <= 30)):
                        giugno_rows.append((data, evento, luogo, fanfara))
            
            # Stampa il risultato
            print("GIUGNO EVENTS:")
            print("=" * 100)
            for data, evento, luogo, fanfara in giugno_rows:
                print(f"{data:5} | {evento:40} | {luogo:30} | {fanfara}")
                
except Exception as e:
    print(f"Errore: {e}")
    import traceback
    traceback.print_exc()
