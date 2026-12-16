# PDF Server - Istruzioni di Utilizzo

## Cosa è cambiato
I PDF degli eventi sono ora **generati automaticamente al momento del download** invece di essere precaricati. Questo garantisce che i dati siano sempre attuali e rifletta gli ultimi aggiornamenti.

## Come funziona
1. **Flask Server**: Un server locale genera i PDF quando richiesti
2. **3 Formati PDF disponibili**:
   - **Completo**: Tutti gli eventi di tutti i mesi
   - **Per Mese**: Eventi organizzati per mese (con separazione pagine)
   - **Per Fanfara**: Eventi organizzati per fanfara

## Avvio del Server

### Opzione 1: PowerShell (Consigliato)
```powershell
cd "c:\Users\Luca\Desktop\anblombardia1"
.\.venv\Scripts\python.exe app_pdf_server.py
```

### Opzione 2: Command Prompt
```cmd
cd c:\Users\Luca\Desktop\anblombardia1
.venv\Scripts\python.exe app_pdf_server.py
```

### Opzione 3: Doppio Click
Creare un file `.bat` con il seguente contenuto:
```batch
@echo off
cd /d "c:\Users\Luca\Desktop\anblombardia1"
.venv\Scripts\python.exe app_pdf_server.py
pause
```

## Accesso al sito
Una volta avviato il server, accedere a:
- **http://localhost:5000** - Pagina evento interattiva
- **http://localhost:5000/fanfare_eventi.html** - URL alternativa

## Download PDF
Sulla pagina sono disponibili 4 pulsanti nel header:
- **📥 Scarica Calendario** - Download CSV/Excel (se implementato)
- **📄 PDF Completo** - Tutti gli eventi
- **📆 PDF per Mese** - Organizzato per mese
- **🎵 PDF per Fanfara** - Organizzato per fanfara

## Cosa fare se i download non funzionano
1. Verifica che il server sia avviato (dovrebbe vedere un messaggio tipo "Running on http://127.0.0.1:5000")
2. Controlla il browser sulla console del server per eventuali errori
3. Assicurati che il file `events_data_complete.json` esista nella cartella principale

## Note Tecniche
- **Endpoint API**:
  - `GET /api/health` - Controlla stato server
  - `GET /api/generate_pdf_all` - Genera PDF completo
  - `GET /api/generate_pdf_by_month` - Genera PDF per mese
  - `GET /api/generate_pdf_by_band` - Genera PDF per fanfara

- **File coinvolti**:
  - `app_pdf_server.py` - Server Flask principale
  - `events_data_complete.json` - Dati degli eventi
  - `fanfare_eventi.html` - Pagina web
  - `.venv/` - Ambiente virtuale Python con dipendenze installate

## Installazione dipendenze (se necessario)
```powershell
python -m pip install flask python-dotenv reportlab
```

## Chiusura del server
Nel terminale dove il server è attivo: `Ctrl + C`

---

**Data creazione**: 19 Aprile 2026
**Server**: Flask (Produzione con Python)
**Template**: ReportLab (Generazione PDF)
