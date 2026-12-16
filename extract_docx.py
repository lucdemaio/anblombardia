from docx import Document
import os

# Directory dei file OCR
ocr_dir = r'C:\Users\User\Desktop\anblombardia1\img'

# Lista di province con codici
province = [
    ('bg', 'Bergamo'),
    ('bs', 'Brescia'),
    ('co', 'Como'),
    ('cr', 'Cremona'),
    ('lc', 'Lecco'),
    ('lo', 'Lodi'),
    ('mb', 'Monza'),
    ('mi', 'Milano'),
    ('mn', 'Mantova'),
    ('pv', 'Pavia'),
    ('so', 'Sondrio'),
    ('va', 'Varese'),
]

for code, nome in province:
    docx_file = os.path.join(ocr_dir, f'provincia-{code}.ocr.docx')
    
    if not os.path.exists(docx_file):
        print(f"SKIPPED {nome}: File not found")
        continue
    
    try:
        doc = Document(docx_file)
        
        print(f"\n{'='*80}")
        print(f"PROVINCIA {nome.upper()} ({code})")
        print(f"{'='*80}")
        
        # Estrai testo dai paragrafi
        print("\nPARAGRAPHI:")
        found_text = False
        for para in doc.paragraphs:
            if para.text.strip():
                print(para.text)
                found_text = True
        
        if not found_text:
            print("(No text in paragraphs)")
        
        # Estrai tabelle
        if len(doc.tables) > 0:
            print(f"\n\nTABELLES: {len(doc.tables)}")
            for t_idx, table in enumerate(doc.tables):
                print(f"\n--- Table {t_idx + 1} ---")
                for row_idx, row in enumerate(table.rows[:10]):
                    cells_text = [cell.text.strip() for cell in row.cells]
                    print(" | ".join(cells_text))
        else:
            print("\n(No tables found)")
            
    except Exception as e:
        print(f"ERROR in {nome}: {e}")

print("\n" + "="*80)
print("EXTRACTION COMPLETE")
