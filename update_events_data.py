#!/usr/bin/env python3
# -*- coding: utf-8 -*-
import json

# Nuovi dati degli eventi da maggio a dicembre 2026
new_events_data = {
    "5": {
        "month": "Maggio",
        "events": [
            {"day": 1, "description": "CAVEZZO (MO) - Festa dell'Agricoltura - Fanfara di ORZINUOVI", "is_abroad": False},
            {"day": 1, "description": "ROBECCO SUL NAVIGLIO (MI) - Festa di San Majolo - Fanfara di MAGENTA", "is_abroad": False},
            {"day": 1, "description": "PONTI SUL MINCIO (MN) - Anniversario Battaglia di Monte Casale - Fanfara di BEDIZZOLE", "is_abroad": False},
            {"day": 1, "description": "RESCALDINA (MI) - 60° Anniversario ASD Carcor - Fanfara di ABBIATEGRASSO", "is_abroad": False},
            {"day": 2, "description": "MIRANO (VE) - Festa a Mirano - Fanfara di LECCO", "is_abroad": False},
            {"day": 3, "description": "MIRANO (VE) - Festa a Mirano - Fanfara di LECCO", "is_abroad": False},
            {"day": 9, "description": "NOVEGRO (MI) - Apertura Fiera Militalia - Fanfara di MILANO", "is_abroad": False},
            {"day": 9, "description": "ABBIATEGRASSO (MI) - Centro ANFFAS Abbiategrasso - Fanfara di ABBIATEGRASSO", "is_abroad": False},
            {"day": 16, "description": "SORESINA (CR) - Gran Concerto 50° in occasione Giornata del Decorato - Fanfara di ROCCAFRANCA", "is_abroad": False},
            {"day": 16, "description": "ROVATO (BS) - Inaugurazione Sede Associazione per Comune di Rovato - Fanfara di PALAZZOLO", "is_abroad": False},
            {"day": 17, "description": "PIANENGO (CR) - Manif. Sportiva con rappresentanze Francesi e Olandesi - Fanfara di CREMONA", "is_abroad": False},
            {"day": 17, "description": "GERENZAGO (PV) - Sfilata per le vie cittadine - Fanfara di MELZO", "is_abroad": False},
            {"day": 24, "description": "PALAZZOLO (BS) - Concerto festa dello Sport - Fanfara di PALAZZOLO", "is_abroad": False},
            {"day": 24, "description": "SANTO STEFANO TICINO (MI) - Festa Agricoltura - Fanfara di ABBIATEGRASSO", "is_abroad": False},
            {"day": 24, "description": "MONZA (MI) - Lombardia 2026 - Trofeo Ministro della Difesa - FANFARA DI LEGNANO", "is_abroad": False},
            {"day": 24, "description": "CASSANO MAGNAGO (VA) - Esibizione Oratorio San Pietro - Fanfara di LONATE", "is_abroad": False},
            {"day": 26, "description": "MILANO - Palazzo Mezzanotte - Fanfara di LONATE", "is_abroad": False},
            {"day": 29, "description": "LIGNANO SABBIADORO - RADUNO NAZIONALE BERSAGLIERI", "is_abroad": False},
            {"day": 30, "description": "LIGNANO SABBIADORO - RADUNO NAZIONALE BERSAGLIERI", "is_abroad": False},
            {"day": 31, "description": "LIGNANO SABBIADORO - RADUNO NAZIONALE BERSAGLIERI", "is_abroad": False},
        ]
    },
    "6": {
        "month": "Giugno",
        "events": [
            {"day": 2, "description": "LECCO - Festa della Repubblica - Fanfara di LECCO", "is_abroad": False},
            {"day": 2, "description": "SESTO CREMONESE (CR) - Festa della Repubblica - Fanfara di CREMONA", "is_abroad": False},
            {"day": 2, "description": "SAN DONATO MILANESE (MI) - Festa della Repubblica - Fanfara di MILANO", "is_abroad": False},
            {"day": 2, "description": "ROBECCHETTO CON INDUNO (MI) - Festa della Repubblica - Fanfara di LONATE", "is_abroad": False},
            {"day": 6, "description": "RUDIANO (BS) - Serata di Beneficenza - Fanfara di ORZINUOVI", "is_abroad": False},
            {"day": 6, "description": "GRONTARDO (CR) - Concerto - Fanfara di CREMONA", "is_abroad": False},
            {"day": 6, "description": "AMBOISE (FRANCIA) - 30° edizione Open France Brass Band - Fanfara di ABBIATEGRASSO", "is_abroad": True},
            {"day": 7, "description": "AMBOISE (FRANCIA) - 30° edizione Open France Brass Band - Fanfara di ABBIATEGRASSO", "is_abroad": True},
            {"day": 14, "description": "ROCCAFRANCA (BS) - Evento cremisi per 50° Fanfara - Fanfare di ROCCAFRANCA e PIUME DEL GARDA", "is_abroad": False},
            {"day": 14, "description": "MILANO - Manifestazione Bersaglieresca 18 Giugno - Fanfara di MILANO", "is_abroad": False},
            {"day": 18, "description": "VIGEVANO (PV) - Concerto Festa Bersaglieri 18 Giugno - Fanfara di LONATE", "is_abroad": False},
            {"day": 20, "description": "ORTA (NO) - Concerto 90° Anniv. Scomparsa Ben. Gen. Gustavo Fara - Fanfara di LONATE", "is_abroad": False},
            {"day": 20, "description": "CAINO (BS) - Manifestazione calcistica - Fanfara di CREMONA", "is_abroad": False},
            {"day": 20, "description": "BEDIZZOLE (BS) - Raduno Provinciale - Fanfare di BEDIZZOLE, PALAZZOLO, ROCCAFRANCA", "is_abroad": False},
            {"day": 21, "description": "BEDIZZOLE (BS) - Raduno Provinciale - Fanfare di BEDIZZOLE, PALAZZOLO, ROCCAFRANCA", "is_abroad": False},
            {"day": 26, "description": "GUIDIZZOLO (MN) - Concerto - Fanfara di BEDIZZOLE", "is_abroad": False},
            {"day": 27, "description": "MARIANO COMENSE (CO) - 175° Anniversario Corpo Musicale - Fanfara di LECCO", "is_abroad": False},
            {"day": 27, "description": "COLOGNE (BS) - Concerto Carosello 70° Fond. Sezione - Fanfare di LONATE, ORZINUOVI, PIUME DEL GARDA, ROCCAFRANCA", "is_abroad": False},
            {"day": 28, "description": "MONZA (MB) - Raduno Provinciale - Fanfara di PALAZZOLO", "is_abroad": False},
        ]
    },
    "7": {
        "month": "Luglio",
        "events": [
            {"day": 2, "description": "BEDIZZOLE (BS) - Festa del Sorriso - Fanfara di BEDIZZOLE", "is_abroad": False},
            {"day": 4, "description": "MUSCOLINE (BS) - Concerto BersAlpino in memoria Vittime del Covid - Fanfara PIUME DEL GARDA", "is_abroad": False},
            {"day": 4, "description": "VERCURAGO (LC) - Festa del lago - Fanfara di LECCO", "is_abroad": False},
            {"day": 11, "description": "SIRMIONE (BS) - Concerto - Fanfara di BEDIZZOLE", "is_abroad": False},
            {"day": 25, "description": "BARZIO (LC) - Festa Comunale - Fanfara di LECCO", "is_abroad": False},
            {"day": 25, "description": "DESENZANO (BS) - Intrattenimento musicale e sfilata - Fanfara di ROCCAFRANCA", "is_abroad": False},
        ]
    },
    "8": {
        "month": "Agosto",
        "events": [
            {"day": 2, "description": "POLPENAZZE (BS) - Concerto - Fanfara di PALAZZOLO", "is_abroad": False},
        ]
    },
    "9": {
        "month": "Settembre",
        "events": [
            {"day": 6, "description": "SOLAROLO RAINERIO (CR) - Concerto - Fanfara di CREMONA", "is_abroad": False},
            {"day": 12, "description": "VALMADRERA (LC) - Manifestazione Golden Night - Fanfara di LECCO", "is_abroad": False},
            {"day": 12, "description": "CERNUSCO SUL NAVIGLIO (MI) - Madonna del Cammino - Fanfara di LONATE", "is_abroad": False},
            {"day": 12, "description": "GUSSAGO (BS) - Raduno Provinciale Concerto - Fanfara di ORZINUOVI", "is_abroad": False},
            {"day": 13, "description": "GUSSAGO (BS) - Raduno Provinciale - Fanfara di PALAZZOLO", "is_abroad": False},
            {"day": 19, "description": "DAVERIO (VA) - Inaugurazione - Fanfara di LONATE", "is_abroad": False},
            {"day": 19, "description": "CORFU' (Grecia) - Music Parade - Fanfara di BEDIZZOLE", "is_abroad": True},
            {"day": 20, "description": "CORFU' (Grecia) - Music Parade - Fanfara di BEDIZZOLE", "is_abroad": True},
            {"day": 26, "description": "ABBIATEGRASSO (MI) - Raduno Regionale Lombardia - Fanfare di ABBIATEGRASSO, VERGIATE", "is_abroad": False},
            {"day": 27, "description": "ABBIATEGRASSO (MI) - Raduno Regionale Lombardia - Fanfare di ABBIATEGRASSO, LONATE, MAGENTA, ROCCAFRANCA", "is_abroad": False},
        ]
    },
    "10": {
        "month": "Ottobre",
        "events": [
            {"day": 3, "description": "LECCO - Raduno Regionale Lombardia Ass. Caduti e Dispersi in Guerra - Fanfara di LECCO", "is_abroad": False},
            {"day": 10, "description": "VERCURAGO (LC) - Anniversario Santuario Somasca Vercurago - Fanfara di LECCO", "is_abroad": False},
            {"day": 11, "description": "CAVA MANARA (PV) - Manifestazione Ricordo di Leandro Bertuzzo - Fanfara di CAVA MANARA", "is_abroad": False},
            {"day": 17, "description": "BIELLA - Concerto Anniversario Fondazione Corpo - Fanfara di LONATE", "is_abroad": False},
            {"day": 25, "description": "VERONA - Raduno Regionale Veneto - Fanfara di BEDIZZOLE", "is_abroad": False},
        ]
    },
    "11": {
        "month": "Novembre",
        "events": [
            {"day": 1, "description": "BUSTO ARSIZIO (VA) - Festa dell'Unità e delle Forze Armate - Fanfara di LONATE", "is_abroad": False},
            {"day": 4, "description": "ORZINUOVI (BS) - Festa dell'Unità e delle Forze Armate - Fanfara di ORZINUOVI", "is_abroad": False},
            {"day": 8, "description": "OSPITALETTO (BS) - Festa dell'Unità e delle Forze Armate - Fanfara di ORZINUOVI", "is_abroad": False},
            {"day": 8, "description": "CASTELNUOVO (CR) - Festa dell'Unità e delle Forze Armate - Fanfara di CREMONA", "is_abroad": False},
            {"day": 8, "description": "LONATE POZZOLO (VA) - Festa dell'Unità e delle Forze Armate - Fanfara di LONATE", "is_abroad": False},
        ]
    },
    "12": {
        "month": "Dicembre",
        "events": [
            {"day": 5, "description": "LECCO - Concerto di Natale - Fanfara di LECCO", "is_abroad": False},
            {"day": 6, "description": "BUSTO ARSIZIO (VA) - Concerto di Natale - Fanfara di LONATE", "is_abroad": False},
            {"day": 8, "description": "ROCCAFRANCA (BS) - Concerto di Natale - Fanfara di ROCCAFRANCA", "is_abroad": False},
            {"day": 13, "description": "LECCO - Sfilata Chiusura Anno Sociale - Fanfara di LECCO", "is_abroad": False},
        ]
    },
}

# Leggi il file JSON esistente
with open('events_data_complete.json', 'r', encoding='utf-8') as f:
    all_events = json.load(f)

# Aggiorna solo i mesi da maggio a dicembre
for month_key, month_data in new_events_data.items():
    all_events[month_key] = month_data

# Salva il file aggiornato
with open('events_data_complete.json', 'w', encoding='utf-8') as f:
    json.dump(all_events, f, ensure_ascii=False, indent=2)

print("✅ File events_data_complete.json aggiornato con i nuovi eventi!")
