import json
import re

# Carica i dati dei servizi
with open('servizi_estratti.json', 'r', encoding='utf-8') as f:
    servizi_per_mese = json.load(f)

# Mesi in ordine
mesi_nomi = ['gennaio', 'febbraio', 'marzo', 'aprile', 'maggio', 'giugno', 
             'luglio', 'agosto', 'settembre', 'ottobre', 'novembre', 'dicembre']

# Genera HTML per tutti i mesi
html_output = ""

for mese in mesi_nomi:
    servizi = servizi_per_mese.get(mese, [])
    
    # Intestazione della sezione mese
    html_output += f'                    <div class="month-content" data-month="{mese}">\n'
    html_output += '                        <table class="events-table">\n'
    html_output += '                            <thead>\n'
    html_output += '                                <tr>\n'
    html_output += '                                    <th>Data</th>\n'
    html_output += '                                    <th>Evento</th>\n'
    html_output += '                                    <th>Luogo</th>\n'
    html_output += '                                    <th>Fanfara</th>\n'
    html_output += '                                </tr>\n'
    html_output += '                            </thead>\n'
    html_output += '                            <tbody>\n'
    
    # Aggiungi le righe dei servizi
    if servizi:
        for s in servizi:
            data = s['data']
            evento_full = s['evento']
            estero = s['estero']
            
            # Parsing della stringa evento
            # Format: "LUOGO - EVENTO - Fanfara di X"
            parts = evento_full.split(' - ')
            
            if len(parts) >= 3:
                luogo = parts[0].strip()
                evento = parts[1].strip()
                fanfara = parts[2].strip()
            else:
                luogo = evento_full
                evento = ""
                fanfara = ""
            
            # Classe per evidenziare estero
            class_attr = ' class="estero"' if estero else ''
            
            html_output += f'                                <tr{class_attr}><td>{data}</td><td>{evento}</td><td>{luogo}</td><td>{fanfara}</td></tr>\n'
    
    html_output += '                            </tbody>\n'
    html_output += '                        </table>\n'
    html_output += '                    </div>\n\n'

# Salva l'output
with open('tabelle_mesi.html', 'w', encoding='utf-8') as f:
    f.write(html_output)

print("Tabelle HTML generate in 'tabelle_mesi.html'")
print(f"Total righe generate: {sum(len(s) for s in servizi_per_mese.values())}")
