#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""
Script per generare PDF degli eventi delle fanfare ANB Lombardia 2026
"""

import json
from pathlib import Path
from reportlab.lib.pagesizes import A4
from reportlab.lib.styles import getSampleStyleSheet, ParagraphStyle
from reportlab.lib.units import cm
from reportlab.platypus import SimpleDocTemplate, Table, TableStyle, Paragraph, Spacer, PageBreak, Image
from reportlab.lib.colors import HexColor, black, white
from reportlab.pdfgen import canvas
from reportlab.lib.enums import TA_CENTER, TA_LEFT
from datetime import datetime
from collections import defaultdict

# Configurazione colori
COLOR_CREMISI = HexColor('#C41E3A')
COLOR_CREMISI_DARK = HexColor('#8B1726')
COLOR_ORANGE = HexColor('#FF8C00')
COLOR_LIGHT_GRAY = HexColor('#f5f5f5')
COLOR_WHITE = white

# Path
WORKSPACE_PATH = Path(r'C:\Users\Luca\Desktop\Bersaglieri\anblombardia1')
JSON_FILE = WORKSPACE_PATH / 'events_data_complete.json'
OUTPUT_DIR = WORKSPACE_PATH

def load_events():
    """Carica gli eventi dal file JSON"""
    with open(JSON_FILE, 'r', encoding='utf-8') as f:
        return json.load(f)

def format_day(day):
    """Formatta il giorno"""
    if day is None:
        return "N/A"
    if isinstance(day, str):
        return day
    try:
        return str(int(day))
    except:
        return str(day)

def get_month_emoji(month_num):
    """Restituisce l'emoji corretto per il mese"""
    emoji_map = {
        1: '❄️', 2: '❄️', 3: '🌸', 4: '🌸', 5: '🌸',
        6: '☀️', 7: '☀️', 8: '☀️', 9: '🍂', 10: '🍂',
        11: '🎄', 12: '🎄'
    }
    return emoji_map.get(month_num, '📅')

def extract_band_name(description):
    """Estrae il nome della fanfara dalla descrizione"""
    # Cercare pattern come "Fanfara di NOMECITTÀ", "Fanfare di ...", ecc
    parts = description.split(' - ')
    if len(parts) > 0:
        # L'ultima parte contiene il nome della fanfara
        last_part = parts[-1]
        if 'Fanfar' in last_part:
            return last_part.strip()
    return "N/A"

def is_abroad(description):
    """Controlla se l'evento è all'estero"""
    abroad_countries = ['Germania', 'Francia', 'Grecia', 'Svizzera', 'Austria', 'Slovenia', 'Croazia']
    return any(country in description for country in abroad_countries)

def generate_pdf_all(all_events):
    """Genera PDF con tutti gli eventi"""
    doc = SimpleDocTemplate(
        str(OUTPUT_DIR / 'events_pdf_all.pdf'),
        pagesize=A4,
        rightMargin=1*cm,
        leftMargin=1*cm,
        topMargin=1.5*cm,
        bottomMargin=1*cm
    )
    
    # Stili
    styles = getSampleStyleSheet()
    title_style = ParagraphStyle(
        'CustomTitle',
        parent=styles['Heading1'],
        fontSize=24,
        textColor=COLOR_CREMISI,
        spaceAfter=12,
        alignment=TA_CENTER,
        fontName='Helvetica-Bold'
    )
    
    month_style = ParagraphStyle(
        'MonthTitle',
        parent=styles['Heading2'],
        fontSize=16,
        textColor=COLOR_CREMISI_DARK,
        spaceAfter=12,
        fontName='Helvetica-Bold'
    )
    
    # Elementi del documento
    elements = []
    
    # Titolo
    elements.append(Paragraph("📅 Eventi 2026 - ANB Regione Lombardia", title_style))
    elements.append(Spacer(1, 0.3*cm))
    
    # Data di creazione
    creation_date = datetime.now().strftime("%d/%m/%Y")
    date_para = Paragraph(f"<i>Generato il {creation_date}</i>", styles['Normal'])
    elements.append(date_para)
    elements.append(Spacer(1, 0.5*cm))
    
    # Dati tabella
    table_data = [['Mese', 'Data', 'Evento', 'Fanfara']]
    
    for month_num in range(1, 13):
        month_key = str(month_num)
        if month_key in all_events:
            month_data = all_events[month_key]
            events = month_data['events']
            
            if events:
                month_name = month_data['month']
                emoji = get_month_emoji(month_num)
                
                for event in events:
                    day = format_day(event['day'])
                    description = event['description']
                    band = extract_band_name(description)
                    abroad_marker = " 🌍" if event.get('is_abroad', False) else ""
                    
                    table_data.append([
                        f"{emoji} {month_name}",
                        day,
                        description + abroad_marker,
                        band
                    ])
    
    # Crea tabella
    table = Table(table_data, colWidths=[2*cm, 1.5*cm, 9*cm, 2.5*cm])
    table.setStyle(TableStyle([
        ('BACKGROUND', (0, 0), (-1, 0), COLOR_CREMISI),
        ('TEXTCOLOR', (0, 0), (-1, 0), COLOR_WHITE),
        ('ALIGN', (0, 0), (-1, -1), 'LEFT'),
        ('FONTNAME', (0, 0), (-1, 0), 'Helvetica-Bold'),
        ('FONTSIZE', (0, 0), (-1, 0), 10),
        ('BOTTOMPADDING', (0, 0), (-1, 0), 12),
        ('BACKGROUND', (0, 1), (-1, -1), COLOR_LIGHT_GRAY),
        ('GRID', (0, 0), (-1, -1), 1, COLOR_CREMISI_DARK),
        ('FONTSIZE', (0, 1), (-1, -1), 8),
        ('ROWBACKGROUNDS', (0, 1), (-1, -1), [COLOR_WHITE, COLOR_LIGHT_GRAY]),
        ('VALIGN', (0, 0), (-1, -1), 'TOP'),
        ('WORDWRAP', (0, 0), (-1, -1), True),
    ]))
    
    elements.append(table)
    elements.append(Spacer(1, 1*cm))
    
    # Footer
    footer = Paragraph(
        "<b>Creato da ANBLombardia</b><br/>Associazione Nazionale Bersaglieri - Regione Lombardia",
        ParagraphStyle('Footer', parent=styles['Normal'], fontSize=10, alignment=TA_CENTER, textColor=COLOR_CREMISI)
    )
    elements.append(footer)
    
    # Costruisci il PDF
    doc.build(elements)
    print(f"✅ PDF Completo generato: {OUTPUT_DIR / 'events_pdf_all.pdf'}")

def generate_pdf_by_month(all_events):
    """Genera PDF organizzato per mese"""
    doc = SimpleDocTemplate(
        str(OUTPUT_DIR / 'events_pdf_by_month.pdf'),
        pagesize=A4,
        rightMargin=1*cm,
        leftMargin=1*cm,
        topMargin=1.5*cm,
        bottomMargin=1*cm
    )
    
    styles = getSampleStyleSheet()
    title_style = ParagraphStyle(
        'CustomTitle',
        parent=styles['Heading1'],
        fontSize=24,
        textColor=COLOR_CREMISI,
        spaceAfter=12,
        alignment=TA_CENTER,
        fontName='Helvetica-Bold'
    )
    
    month_style = ParagraphStyle(
        'MonthTitle',
        parent=styles['Heading2'],
        fontSize=14,
        textColor=COLOR_CREMISI,
        spaceAfter=10,
        fontName='Helvetica-Bold',
        borderPadding=8,
        backColor=COLOR_LIGHT_GRAY
    )
    
    elements = []
    
    # Titolo
    elements.append(Paragraph("📅 Eventi 2026 per Mese - ANB Regione Lombardia", title_style))
    elements.append(Spacer(1, 0.3*cm))
    
    # Data
    creation_date = datetime.now().strftime("%d/%m/%Y")
    date_para = Paragraph(f"<i>Generato il {creation_date}</i>", styles['Normal'])
    elements.append(date_para)
    elements.append(Spacer(1, 0.5*cm))
    
    page_count = 0
    
    for month_num in range(1, 13):
        month_key = str(month_num)
        if month_key in all_events:
            month_data = all_events[month_key]
            events = month_data['events']
            
            if events:
                # Aggiungi page break ogni 3 mesi (tranne per il primo)
                if page_count > 0 and page_count % 3 == 0:
                    elements.append(PageBreak())
                
                month_name = month_data['month']
                emoji = get_month_emoji(month_num)
                
                # Titolo del mese
                elements.append(Paragraph(f"{emoji} {month_name} 2026", month_style))
                
                # Tabella per il mese
                table_data = [['Data', 'Evento', 'Fanfara']]
                
                for event in events:
                    day = format_day(event['day'])
                    description = event['description']
                    band = extract_band_name(description)
                    abroad_marker = " 🌍" if event.get('is_abroad', False) else ""
                    
                    table_data.append([
                        day,
                        description + abroad_marker,
                        band
                    ])
                
                table = Table(table_data, colWidths=[1.5*cm, 10*cm, 2.5*cm])
                table.setStyle(TableStyle([
                    ('BACKGROUND', (0, 0), (-1, 0), COLOR_CREMISI),
                    ('TEXTCOLOR', (0, 0), (-1, 0), COLOR_WHITE),
                    ('ALIGN', (0, 0), (-1, -1), 'LEFT'),
                    ('FONTNAME', (0, 0), (-1, 0), 'Helvetica-Bold'),
                    ('FONTSIZE', (0, 0), (-1, 0), 10),
                    ('BOTTOMPADDING', (0, 0), (-1, 0), 10),
                    ('GRID', (0, 0), (-1, -1), 1, COLOR_CREMISI_DARK),
                    ('FONTSIZE', (0, 1), (-1, -1), 8),
                    ('ROWBACKGROUNDS', (0, 1), (-1, -1), [COLOR_WHITE, COLOR_LIGHT_GRAY]),
                    ('VALIGN', (0, 0), (-1, -1), 'TOP'),
                    ('WORDWRAP', (0, 0), (-1, -1), True),
                ]))
                
                elements.append(table)
                elements.append(Spacer(1, 0.5*cm))
                page_count += 1
    
    elements.append(Spacer(1, 1*cm))
    
    # Footer
    footer = Paragraph(
        "<b>Creato da ANBLombardia</b><br/>Associazione Nazionale Bersaglieri - Regione Lombardia",
        ParagraphStyle('Footer', parent=styles['Normal'], fontSize=10, alignment=TA_CENTER, textColor=COLOR_CREMISI)
    )
    elements.append(footer)
    
    doc.build(elements)
    print(f"✅ PDF per Mese generato: {OUTPUT_DIR / 'events_pdf_by_month.pdf'}")

def generate_pdf_by_band(all_events):
    """Genera PDF organizzato per fanfara"""
    # Raccogli gli eventi per fanfara
    bands = defaultdict(list)
    
    for month_num in range(1, 13):
        month_key = str(month_num)
        if month_key in all_events:
            month_data = all_events[month_key]
            events = month_data['events']
            month_name = month_data['month']
            emoji = get_month_emoji(month_num)
            
            for event in events:
                band = extract_band_name(event['description'])
                day = format_day(event['day'])
                description = event['description']
                abroad_marker = " 🌍" if event.get('is_abroad', False) else ""
                
                bands[band].append({
                    'month': f"{emoji} {month_name}",
                    'day': day,
                    'description': description + abroad_marker
                })
    
    # Ordina le fanfare alfabeticamente
    sorted_bands = sorted(bands.keys())
    
    doc = SimpleDocTemplate(
        str(OUTPUT_DIR / 'events_pdf_by_band.pdf'),
        pagesize=A4,
        rightMargin=1*cm,
        leftMargin=1*cm,
        topMargin=1.5*cm,
        bottomMargin=1*cm
    )
    
    styles = getSampleStyleSheet()
    title_style = ParagraphStyle(
        'CustomTitle',
        parent=styles['Heading1'],
        fontSize=24,
        textColor=COLOR_CREMISI,
        spaceAfter=12,
        alignment=TA_CENTER,
        fontName='Helvetica-Bold'
    )
    
    band_style = ParagraphStyle(
        'BandTitle',
        parent=styles['Heading2'],
        fontSize=12,
        textColor=COLOR_CREMISI,
        spaceAfter=8,
        fontName='Helvetica-Bold',
        borderPadding=6,
        backColor=COLOR_LIGHT_GRAY
    )
    
    elements = []
    
    # Titolo
    elements.append(Paragraph("🎵 Eventi 2026 per Fanfara - ANB Regione Lombardia", title_style))
    elements.append(Spacer(1, 0.3*cm))
    
    # Data
    creation_date = datetime.now().strftime("%d/%m/%Y")
    date_para = Paragraph(f"<i>Generato il {creation_date}</i>", styles['Normal'])
    elements.append(date_para)
    elements.append(Spacer(1, 0.5*cm))
    
    page_count = 0
    
    for band_name in sorted_bands:
        band_events = bands[band_name]
        
        # Aggiungi page break ogni 5 fanfare (tranne per la prima)
        if page_count > 0 and page_count % 5 == 0:
            elements.append(PageBreak())
        
        # Titolo della fanfara
        elements.append(Paragraph(f"🎺 {band_name}", band_style))
        
        # Tabella per la fanfara
        table_data = [['Mese', 'Data', 'Evento']]
        
        for event in band_events:
            table_data.append([
                event['month'],
                event['day'],
                event['description']
            ])
        
        table = Table(table_data, colWidths=[2.5*cm, 1.5*cm, 10*cm])
        table.setStyle(TableStyle([
            ('BACKGROUND', (0, 0), (-1, 0), COLOR_CREMISI),
            ('TEXTCOLOR', (0, 0), (-1, 0), COLOR_WHITE),
            ('ALIGN', (0, 0), (-1, -1), 'LEFT'),
            ('FONTNAME', (0, 0), (-1, 0), 'Helvetica-Bold'),
            ('FONTSIZE', (0, 0), (-1, 0), 9),
            ('BOTTOMPADDING', (0, 0), (-1, 0), 8),
            ('GRID', (0, 0), (-1, -1), 1, COLOR_CREMISI_DARK),
            ('FONTSIZE', (0, 1), (-1, -1), 7),
            ('ROWBACKGROUNDS', (0, 1), (-1, -1), [COLOR_WHITE, COLOR_LIGHT_GRAY]),
            ('VALIGN', (0, 0), (-1, -1), 'TOP'),
            ('WORDWRAP', (0, 0), (-1, -1), True),
        ]))
        
        elements.append(table)
        elements.append(Spacer(1, 0.4*cm))
        page_count += 1
    
    elements.append(Spacer(1, 1*cm))
    
    # Footer
    footer = Paragraph(
        "<b>Creato da ANBLombardia</b><br/>Associazione Nazionale Bersaglieri - Regione Lombardia",
        ParagraphStyle('Footer', parent=styles['Normal'], fontSize=10, alignment=TA_CENTER, textColor=COLOR_CREMISI)
    )
    elements.append(footer)
    
    doc.build(elements)
    print(f"✅ PDF per Fanfara generato: {OUTPUT_DIR / 'events_pdf_by_band.pdf'}")

def main():
    """Funzione principale"""
    import sys
    import io
    # Configura encoding UTF-8
    sys.stdout = io.TextIOWrapper(sys.stdout.buffer, encoding='utf-8')
    
    print("="*70)
    print("Generazione PDF Eventi ANB Lombardia 2026")
    print("="*70)
    
    # Carica i dati
    print("\nCaricamento dati...")
    all_events = load_events()
    print(f"Numero di mesi con eventi: {sum(1 for m in all_events.values() if m['events'])}")
    
    # Genera i tre PDF
    print("\nGenerazione PDF...")
    
    print("  1. PDF Completo...")
    generate_pdf_all(all_events)
    
    print("  2. PDF per Mese...")
    generate_pdf_by_month(all_events)
    
    print("  3. PDF per Fanfara...")
    generate_pdf_by_band(all_events)
    
    print("\n" + "="*70)
    print("Generazione completata!")
    print("="*70)

if __name__ == '__main__':
    main()
