import re

text = """RADUNI REGIONALI LOMBARDIA DAL 2007 IN POIFANFARE PARTECIPANTI AL RADUNO2007 – LONATE POZZOLOFanfare presenti: Bergamo, Lonate, Roccafranca, Settimo Torinese, Vergiate2008 – BORNATO – CAZZANOFanfare presenti: Bergamo, Bedizzole, Brescia, Melzo, Palazzolo, Roccafranca2009 – MARIANO DI DALMINEFanfare presenti: Bergamo, Bedizzole, Palazzolo 2010 – NON EFFETTUATO2011 – MAGENTAFanfare presenti: Bergamo, Lonate, Lecco, Magenta2012 – MARMIROLOFanfare presenti: Bedizzole, Mantova, Viadana2013 – CERNUSCOFanfare presenti: Bergamo, Bedizzole, Magenta, Melzo 2014 – NON EFFETTUATO2015 – COLOGNEFanfare presenti: Bergamo, Bedizzole, Cremona, Melzo, Palazzolo2016 – ABBIATEGRASSOFanfare presenti: Bergamo, Lecco, Lonate, Magenta2017 – CALCINATEFanfare presenti: Bergamo, Bedizzole, Cremona, Magenta, Palazzolo, Roccafranca2018 – CINISELLO BALSAMOFanfare presenti: Bergamo, Lonate, Magenta, Melzo, Milano 2019 – NON EFFETTUATO2020 – NON EFFETTUATO2021 – NON EFFETTUATO2022 – NON EFFETTUATO2023 – ROVATOFanfare presenti: Bergamo, Bedizzole, Lonate, Orzinuovi, Palazzolo, Piume del Garda, Roccafranca, San Donà2024 – VIGEVANOFanfare presenti: Abbiategrasso, Bergamo, Lonate, Lecco, Magenta2025 – MAGENTAFanfare presenti: Abbiategrasso, Bergamo, Legnano, Magenta, Roccafranca"""

# Pulisci il testo
text = text.replace('RADUNI REGIONALI LOMBARDIA DAL 2007 IN POIFANFARE PARTECIPANTI AL RADUNO', '')

# Estrai gli anni e gli eventi
pattern = r'(\d{4})\s*–\s*([^\n]+?)(?=\d{4}\s*–|$)'
matches = re.findall(pattern, text, re.DOTALL)

events = []

# Leggi riga per riga per una migliore parsing
lines = text.strip().split('\n')

current_year = None
current_location = None

for line in text.split('20'):
    if line.startswith('07'):
        parts = line.split('Fanfare presenti:')
        if len(parts) == 2:
            location_year = parts[0].strip().split('–')
            if len(location_year) >= 2:
                year = '20' + location_year[0].strip()
                location = location_year[1].strip()
                fanfare_text = parts[1].strip()
                
                if 'NON EFFETTUATO' not in fanfare_text:
                    fanfare_list = [f.strip() for f in fanfare_text.split(',')]
                    events.append({
                        'year': year,
                        'location': location,
                        'fanfare': fanfare_list
                    })

# Alternativa: parsing manuale
events_manual = []

# Split by year pattern
year_pattern = r'(\d{4})\s*–\s*([^2]*?)(?=\d{4}\s*–|$)'
matches = re.findall(year_pattern, text)

for year, content in matches:
    if 'NON EFFETTUATO' in content:
        events_manual.append({
            'year': year,
            'location': 'NON EFFETTUATO',
            'fanfare': []
        })
    else:
        # Estrai location
        location_match = re.search(r'([A-Z][^F]*?)Fanfare presenti:', content)
        if location_match:
            location = location_match.group(1).strip()
            
            # Estrai fanfare
            fanfare_match = re.search(r'Fanfare presenti:\s*(.+?)$', content, re.DOTALL)
            if fanfare_match:
                fanfare_text = fanfare_match.group(1).strip()
                fanfare_list = [f.strip() for f in fanfare_text.split(',')]
                
                events_manual.append({
                    'year': year,
                    'location': location,
                    'fanfare': fanfare_list
                })

# Stampa i dati
print("PARSED EVENTS:")
print("=" * 100)
for event in events_manual:
    print(f"{event['year']} – {event['location']}")
    if event['fanfare']:
        print(f"  Fanfare: {', '.join(event['fanfare'])}")
    print()
