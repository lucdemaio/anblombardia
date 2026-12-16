#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""
Server Flask per generare PDF dei eventi ANB Lombardia 2026 dinamicamente
"""

import json
import io
import sys
from pathlib import Path
from datetime import datetime
from collections import defaultdict
from flask import Flask, send_file, jsonify, send_from_directory
from reportlab.lib.pagesizes import A4
from reportlab.lib.styles import getSampleStyleSheet, ParagraphStyle
from reportlab.lib.units import cm
from reportlab.platypus import SimpleDocTemplate, Table, TableStyle, Paragraph, Spacer, PageBreak
from reportlab.lib.colors import HexColor, white
from reportlab.lib.enums import TA_CENTER, TA_LEFT
from reportlab.platypus.tableofcontents import TableOfContents

# Configurazione
app = Flask(__name__, static_folder=str(Path(__file__).parent), static_url_path='')
WORKSPACE_PATH = Path(__file__).parent
JSON_FILE = WORKSPACE_PATH / 'events_data_complete.json'

# Colori
COLOR_CREMISI = HexColor('#C41E3A')
COLOR_CREMISI_DARK = HexColor('#8B1726')
COLOR_LIGHT_GRAY = HexColor('#f5f5f5')
COLOR_WHITE = white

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

def get_month_name(month_num):
    """Restituisce il nome del mese in italiano"""
    months = {
        1: 'gennaio', 2: 'febbraio', 3: 'marzo', 4: 'aprile',
        5: 'maggio', 6: 'giugno', 7: 'luglio', 8: 'agosto',
        9: 'settembre', 10: 'ottobre', 11: 'novembre', 12: 'dicembre'
    }
    return months.get(month_num, '')

def format_full_date(day, month_num):
    """Formatta la data per intero (es: 4 gennaio 2026)"""
    day_str = format_day(day)
    month_name = get_month_name(month_num)
    return f"{day_str} {month_name} 2026"

def extract_band_name(description):
    """Estrae il nome della fanfara dalla descrizione"""
    parts = description.split(' - ')
    if len(parts) > 0:
        last_part = parts[-1]
        if 'Fanfar' in last_part:
            return last_part.strip()
    return "altri eventi"

def create_title_with_background(title_text, bg_color, fg_color=COLOR_WHITE):
    """Crea un titolo con sfondo colorato usando una Table"""
    title_para = Paragraph(title_text, ParagraphStyle(
        'TitleBg',
        fontSize=14,
        textColor=fg_color,
        fontName='Helvetica-Bold',
        alignment=TA_CENTER
    ))
    
    title_table = Table([[title_para]], colWidths=[18*cm])
    title_table.setStyle(TableStyle([
        ('BACKGROUND', (0, 0), (-1, -1), bg_color),
        ('TEXTCOLOR', (0, 0), (-1, -1), fg_color),
        ('ALIGN', (0, 0), (-1, -1), 'CENTER'),
        ('VALIGN', (0, 0), (-1, -1), 'MIDDLE'),
        ('FONTNAME', (0, 0), (-1, -1), 'Helvetica-Bold'),
        ('FONTSIZE', (0, 0), (-1, -1), 14),
        ('LEFTPADDING', (0, 0), (-1, -1), 8),
        ('RIGHTPADDING', (0, 0), (-1, -1), 8),
        ('TOPPADDING', (0, 0), (-1, -1), 6),
        ('BOTTOMPADDING', (0, 0), (-1, -1), 6),
        ('BOTTOMMARGIN', (0, 0), (-1, -1), 12),
    ]))
    
    return title_table

def generate_pdf_all_data():
    """Genera PDF con tutti gli eventi - Layout ordinato senza tabelle"""
    all_events = load_events()
    
    pdf_buffer = io.BytesIO()
    doc = SimpleDocTemplate(
        pdf_buffer,
        pagesize=A4,
        rightMargin=1*cm,
        leftMargin=1*cm,
        topMargin=1.2*cm,
        bottomMargin=1*cm
    )
    
    styles = getSampleStyleSheet()
    
    title_style = ParagraphStyle(
        'CustomTitle',
        parent=styles['Heading1'],
        fontSize=18,
        textColor=COLOR_CREMISI,
        spaceAfter=6,
        alignment=TA_CENTER,
        fontName='Helvetica-Bold'
    )
    
    month_heading = ParagraphStyle(
        'MonthHeading',
        parent=styles['Heading2'],
        fontSize=14,
        textColor=COLOR_WHITE,
        backgroundColor=COLOR_CREMISI,
        spaceAfter=8,
        spaceBefore=12,
        fontName='Helvetica-Bold',
        leftIndent=8,
        rightIndent=8,
        topPadding=6,
        bottomPadding=6
    )
    
    event_style = ParagraphStyle(
        'Event',
        parent=styles['Normal'],
        fontSize=9,
        textColor='#333333',
        spaceAfter=8,
        leftIndent=12,
        rightIndent=12,
        leading=12
    )
    
    event_abroad_style = ParagraphStyle(
        'EventAbroad',
        parent=styles['Normal'],
        fontSize=9,
        textColor=HexColor('#D35400'),
        spaceAfter=8,
        leftIndent=12,
        rightIndent=12,
        leading=12,
        fontName='Helvetica-Bold'
    )
    
    elements = []
    
    # Titolo
    elements.append(Paragraph("Eventi 2026 - ANB Regione Lombardia", title_style))
    
    # Data
    creation_date = datetime.now().strftime("%d/%m/%Y")
    date_para = Paragraph(f"<i>Generato il {creation_date}</i>", 
                         ParagraphStyle('Date', fontSize=8, alignment=TA_CENTER, textColor='#666'))
    elements.append(date_para)
    elements.append(Spacer(1, 0.5*cm))
    
    # Eventi per mese
    for month_num in range(1, 13):
        month_key = str(month_num)
        if month_key in all_events:
            month_data = all_events[month_key]
            events = month_data['events']
            
            if events:
                month_name = month_data['month']
                emoji = get_month_emoji(month_num)
                
                # Intestazione mese
                month_title = f"{emoji} {month_name.upper()} 2026"
                elements.append(Paragraph(month_title, month_heading))
                
                # Eventi del mese
                for event in events:
                    full_date = format_full_date(event['day'], month_num)
                    description = event['description']
                    band = extract_band_name(description)
                    is_abroad = event.get('is_abroad', False)
                    
                    # Formatta l'evento
                    if is_abroad:
                        event_text = f"<b>{full_date}</b> - {description}<br/><b style='color=#D35400'>🌍 EVENTO ALL'ESTERO</b>"
                        elements.append(Paragraph(event_text, event_abroad_style))
                    else:
                        event_text = f"<b>{full_date}</b> - {description}"
                        elements.append(Paragraph(event_text, event_style))
                
                elements.append(Spacer(1, 0.3*cm))
    
    elements.append(Spacer(1, 0.5*cm))
    
    # Footer con data aggiornamento
    footer = Paragraph(
        "<b>Creato da ANBLombardia</b><br/><i>Aggiornato al 22-04-2026</i>",
        ParagraphStyle('Footer', fontSize=8, alignment=TA_CENTER, textColor=COLOR_CREMISI)
    )
    elements.append(footer)
    
    doc.build(elements)
    pdf_buffer.seek(0)
    
    # Salva il file fisicamente
    with open(WORKSPACE_PATH / 'events_pdf_all.pdf', 'wb') as f:
        f.write(pdf_buffer.getvalue())
    
    return pdf_buffer

def generate_pdf_by_month_data():
    """Genera PDF organizzato per mese - Layout ordinato"""
    all_events = load_events()
    
    pdf_buffer = io.BytesIO()
    doc = SimpleDocTemplate(
        pdf_buffer,
        pagesize=A4,
        rightMargin=1*cm,
        leftMargin=1*cm,
        topMargin=1.2*cm,
        bottomMargin=1*cm
    )
    
    styles = getSampleStyleSheet()
    
    title_style = ParagraphStyle(
        'CustomTitle',
        parent=styles['Heading1'],
        fontSize=18,
        textColor=COLOR_CREMISI,
        spaceAfter=6,
        alignment=TA_CENTER,
        fontName='Helvetica-Bold'
    )
    
    month_heading = ParagraphStyle(
        'MonthHeading',
        parent=styles['Heading2'],
        fontSize=14,
        textColor=COLOR_WHITE,
        backgroundColor=COLOR_CREMISI,
        spaceAfter=8,
        spaceBefore=12,
        fontName='Helvetica-Bold',
        leftIndent=8,
        rightIndent=8,
        topPadding=6,
        bottomPadding=6
    )
    
    event_style = ParagraphStyle(
        'Event',
        parent=styles['Normal'],
        fontSize=9,
        textColor='#333333',
        spaceAfter=8,
        leftIndent=12,
        rightIndent=12,
        leading=12
    )
    
    event_abroad_style = ParagraphStyle(
        'EventAbroad',
        parent=styles['Normal'],
        fontSize=9,
        textColor=HexColor('#D35400'),
        spaceAfter=8,
        leftIndent=12,
        rightIndent=12,
        leading=12,
        fontName='Helvetica-Bold'
    )
    
    elements = []
    
    # Titolo
    elements.append(Paragraph("Eventi 2026 per Mese - ANB Regione Lombardia", title_style))
    creation_date = datetime.now().strftime("%d/%m/%Y")
    date_para = Paragraph(f"<i>Generato il {creation_date}</i>", 
                         ParagraphStyle('Date', fontSize=8, alignment=TA_CENTER, textColor='#666'))
    elements.append(date_para)
    elements.append(Spacer(1, 0.5*cm))
    
    # Eventi per mese
    for month_num in range(1, 13):
        month_key = str(month_num)
        if month_key in all_events:
            month_data = all_events[month_key]
            events = month_data['events']
            
            if events:
                month_name = month_data['month']
                emoji = get_month_emoji(month_num)
                
                # Spazio bianco prima del titolo mese
                elements.append(Spacer(1, 0.5*cm))
                
                # Intestazione mese con sfondo cremisi
                month_title = f"{month_name.upper()} 2026"
                month_title_table = create_title_with_background(month_title, COLOR_CREMISI)
                elements.append(month_title_table)
                
                # Eventi del mese
                for event in events:
                    full_date = format_full_date(event['day'], month_num)
                    description = event['description']
                    band = extract_band_name(description)
                    is_abroad = event.get('is_abroad', False)
                    
                    # Formatta l'evento
                    if is_abroad:
                        event_text = f"<b>{full_date}</b> - {description}<br/><b>Fanfara:</b> {band}<br/><b style='color=#D35400'>🌍 EVENTO ALL'ESTERO</b>"
                        elements.append(Paragraph(event_text, event_abroad_style))
                    else:
                        event_text = f"<b>{full_date}</b> - {description}<br/><b>Fanfara:</b> {band}"
                        elements.append(Paragraph(event_text, event_style))
                
                elements.append(Spacer(1, 0.3*cm))
    
    elements.append(Spacer(1, 0.5*cm))
    
    # Footer con data aggiornamento
    footer = Paragraph(
        "<b>Creato da ANBLombardia</b><br/><i>Aggiornato al 22-04-2026</i>",
        ParagraphStyle('Footer', fontSize=8, alignment=TA_CENTER, textColor=COLOR_CREMISI)
    )
    elements.append(footer)
    
    doc.build(elements)
    pdf_buffer.seek(0)    
    # Salva il file fisicamente
    with open(WORKSPACE_PATH / 'events_pdf_by_month.pdf', 'wb') as f:
        f.write(pdf_buffer.getvalue())
    
    return pdf_buffer

def generate_pdf_by_band_data():
    """Genera PDF organizzato per fanfara - Layout ordinato"""
    all_events = load_events()
    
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
                full_date = format_full_date(event['day'], month_num)
                description = event['description']
                is_abroad = event.get('is_abroad', False)
                
                bands[band].append({
                    'full_date': full_date,
                    'description': description,
                    'is_abroad': is_abroad
                })
    
    sorted_bands = sorted(bands.keys())
    
    pdf_buffer = io.BytesIO()
    doc = SimpleDocTemplate(
        pdf_buffer,
        pagesize=A4,
        rightMargin=1*cm,
        leftMargin=1*cm,
        topMargin=1.2*cm,
        bottomMargin=1*cm
    )
    
    styles = getSampleStyleSheet()
    
    title_style = ParagraphStyle(
        'CustomTitle',
        parent=styles['Heading1'],
        fontSize=18,
        textColor=COLOR_CREMISI,
        spaceAfter=6,
        alignment=TA_CENTER,
        fontName='Helvetica-Bold'
    )
    
    band_heading = ParagraphStyle(
        'BandHeading',
        parent=styles['Heading2'],
        fontSize=13,
        textColor=COLOR_WHITE,
        backgroundColor=COLOR_CREMISI,
        spaceAfter=8,
        spaceBefore=12,
        fontName='Helvetica-Bold',
        leftIndent=8,
        rightIndent=8,
        topPadding=6,
        bottomPadding=6
    )
    
    event_style = ParagraphStyle(
        'Event',
        parent=styles['Normal'],
        fontSize=9,
        textColor='#333333',
        spaceAfter=8,
        leftIndent=12,
        rightIndent=12,
        leading=12
    )
    
    event_abroad_style = ParagraphStyle(
        'EventAbroad',
        parent=styles['Normal'],
        fontSize=9,
        textColor=HexColor('#D35400'),
        spaceAfter=8,
        leftIndent=12,
        rightIndent=12,
        leading=12,
        fontName='Helvetica-Bold'
    )
    
    elements = []
    
    # Titolo
    elements.append(Paragraph("Eventi 2026 per Fanfara - ANB Regione Lombardia", title_style))
    creation_date = datetime.now().strftime("%d/%m/%Y")
    date_para = Paragraph(f"<i>Generato il {creation_date}</i>", 
                         ParagraphStyle('Date', fontSize=8, alignment=TA_CENTER, textColor='#666'))
    elements.append(date_para)
    elements.append(Spacer(1, 0.5*cm))
    
    # Fanfare
    for band_name in sorted_bands:
        band_events = bands[band_name]
        
        # Spazio bianco prima del titolo fanfara
        elements.append(Spacer(1, 0.5*cm))
        
        # Intestazione fanfara con sfondo cremisi
        band_title = f"{band_name}"
        band_title_table = create_title_with_background(band_title, COLOR_CREMISI)
        elements.append(band_title_table)
        
        # Eventi della fanfara
        for event in band_events:
            full_date = event['full_date']
            description = event['description']
            is_abroad = event['is_abroad']
            
            # Formatta l'evento
            if is_abroad:
                event_text = f"<b>{full_date}</b> - {description}<br/><b style='color=#D35400'>🌍 EVENTO ALL'ESTERO</b>"
                elements.append(Paragraph(event_text, event_abroad_style))
            else:
                event_text = f"<b>{full_date}</b> - {description}"
                elements.append(Paragraph(event_text, event_style))
        
        elements.append(Spacer(1, 0.3*cm))
    
    elements.append(Spacer(1, 0.5*cm))
    
    # Footer con data aggiornamento
    footer = Paragraph(
        "<b>Creato da ANBLombardia</b><br/><i>Aggiornato al 22-04-2026</i>",
        ParagraphStyle('Footer', fontSize=8, alignment=TA_CENTER, textColor=COLOR_CREMISI)
    )
    elements.append(footer)
    
    doc.build(elements)
    pdf_buffer.seek(0)
    
    # Salva il file fisicamente
    with open(WORKSPACE_PATH / 'events_pdf_by_band.pdf', 'wb') as f:
        f.write(pdf_buffer.getvalue())
    
    return pdf_buffer

@app.route('/api/generate_pdf_all', methods=['GET'])
def generate_pdf_all():
    """Genera e ritorna il PDF completo"""
    try:
        pdf_buffer = generate_pdf_all_data()
        return send_file(
            pdf_buffer,
            mimetype='application/pdf',
            as_attachment=True,
            download_name='Eventi_ANB_Lombardia_2026.pdf'
        )
    except Exception as e:
        return jsonify({'error': str(e)}), 500

@app.route('/api/generate_pdf_by_month', methods=['GET'])
def generate_pdf_by_month():
    """Genera e ritorna il PDF per mese"""
    try:
        pdf_buffer = generate_pdf_by_month_data()
        return send_file(
            pdf_buffer,
            mimetype='application/pdf',
            as_attachment=True,
            download_name='Eventi_per_Mese_2026.pdf'
        )
    except Exception as e:
        return jsonify({'error': str(e)}), 500

@app.route('/api/generate_pdf_by_band', methods=['GET'])
def generate_pdf_by_band():
    """Genera e ritorna il PDF per fanfara"""
    try:
        pdf_buffer = generate_pdf_by_band_data()
        return send_file(
            pdf_buffer,
            mimetype='application/pdf',
            as_attachment=True,
            download_name='Eventi_per_Fanfara_2026.pdf'
        )
    except Exception as e:
        return jsonify({'error': str(e)}), 500

@app.route('/', methods=['GET'])
def index():
    """Serve la pagina principale"""
    return send_from_directory(str(WORKSPACE_PATH), 'fanfare_eventi.html')

@app.route('/fanfare_eventi.html', methods=['GET'])
def eventi_page():
    """Serve la pagina degli eventi"""
    return send_from_directory(str(WORKSPACE_PATH), 'fanfare_eventi.html')

@app.route('/css/<path:filename>', methods=['GET'])
def css_files(filename):
    """Serve file CSS"""
    return send_from_directory(str(WORKSPACE_PATH / 'css'), filename)

@app.route('/js/<path:filename>', methods=['GET'])
def js_files(filename):
    """Serve file JavaScript"""
    return send_from_directory(str(WORKSPACE_PATH / 'js'), filename)

@app.route('/images/<path:filename>', methods=['GET'])
def image_files(filename):
    """Serve file immagini"""
    return send_from_directory(str(WORKSPACE_PATH / 'images'), filename)

@app.route('/img/<path:filename>', methods=['GET'])
def img_files(filename):
    """Serve file img"""
    return send_from_directory(str(WORKSPACE_PATH / 'img'), filename)

@app.route('/api/health', methods=['GET'])
def health():
    """Endpoint di controllo dello stato del server"""
    return jsonify({'status': 'ok'})

if __name__ == '__main__':
    # Non eseguire in debug mode e fare attenzione al threading
    app.run(host='127.0.0.1', port=5000, debug=False, threaded=True)
