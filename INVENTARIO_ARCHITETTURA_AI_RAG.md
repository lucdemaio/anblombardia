# 📊 INVENTARIO ARCHITETTURA AI & RAG - ANB Lombardia
**Data:** Maggio 2026 | **Workspace:** `C:\Users\Luca\Desktop\anblombardia1`

---

## 1️⃣ FILE JAVASCRIPT - AI/CHATBOT/RICERCA
Localizzazione: `js/`

### Core Chatbot Engine
| File | Percorso | Descrizione | Priorità |
|------|---------|-------------|----------|
| **chatbot-ai.js** | `js/chatbot-ai.js` | **Motore principale del chatbot** - Orchestratore centrale che gestisce l'intero flusso di conversazione, integra ricerca/Groq/Wikipedia, applica link policy interna, filtra risposte | ⭐⭐⭐ |
| **chatbot-ai-advanced.js** | `js/chatbot-ai-advanced.js` | **Sistema NLP avanzato** - Analisi del messaggio con intelligenza artificiale, riconoscimento intenti conversazionali, semantic understanding | ⭐⭐⭐ |
| **chatbot-knowledge.js** | `js/chatbot-knowledge.js` | **Base di conoscenza ANB** - Accesso ai dati interni del sito, integrazione con search engine, funzioni di ricerca intelligente nel sito, response templates | ⭐⭐⭐ |

### API & Integrazioni
| File | Percorso | Descrizione | Priorità |
|------|---------|-------------|----------|
| **groq-api-integration.js** | `js/groq-api-integration.js` | **Integrazione Groq LLM** - Wrapper per API Groq (llama-3.3-70b), gestione quota TPM (6 msg max), trimming messaggi, fallback su modelli alternativi | ⭐⭐⭐ |
| **groq-setup-guide.js** | `js/groq-setup-guide.js` | **Configurazione Groq** - Documentazione setup API key e configurazione LLM, guide su limiti free tier | ⭐ |
| **wikipedia-integration.js** | `js/wikipedia-integration.js` | **API Wikipedia** - Integrazione Wikipedia per arricchire risposte quando non trovate in ANB, filtro topic (Bersaglieri, storia, militare), niente link esterni | ⭐⭐ |

### Motore di Ricerca
| File | Percorso | Descrizione | Priorità |
|------|---------|-------------|----------|
| **search-index.js** | `js/search-index.js` | **Indice ricerca completo** - 290+ elementi indicizzati (pagine, fanfare, province, documenti), whitelist pagine linkate da index.html, keywords e contenuti, categorie organizzate | ⭐⭐⭐ |
| **search-engine.js** | `js/search-engine.js` | **Motore di ricerca** - Algoritmo ricerca full-text, ranking risultati per relevanza, supporto query multiple e sinonimi | ⭐⭐⭐ |
| **search-ui.js** | `js/search-ui.js` | **Interfaccia ricerca** - UI per barra ricerca, autocomplete, visualizzazione risultati, integrazione con chatbot | ⭐⭐ |

### Utility
| File | Percorso | Descrizione | Priorità |
|------|---------|-------------|----------|
| **chatbot-search-enhancer.js** | `js/chatbot-search-enhancer.js` | **Espansione query** - Sinonimi, varianti terminologiche, espansione query per ricerche più accurate | ⭐⭐ |
| **chatbot-examples.js** | `js/chatbot-examples.js` | **Sistema Help** - 40+ categorie di domande di esempio, guida all'uso del chatbot | ⭐⭐ |
| **chatbot-diagnostic.js** | `js/chatbot-diagnostic.js` | **Debug & Diagnostica** - Strumenti per testare chatbot, logging delle chiamate API, troubleshooting | ⭐ |

---

## 2️⃣ FILE PYTHON - ELABORAZIONE DATI
Localizzazione: Root directory

### Estrazione Dati
| File | Percorso | Funzione |
|------|---------|---------|
| **extract_all_events.py** | `extract_all_events.py` | Estrae TUTTI gli eventi da Excel 2026 (Calendario2026_08-04.xlsm), genera JSON con mese/giorno/descrizione/location |
| **extract_docx.py** | `extract_docx.py` | Estrae testo da file DOCX (circolari, organigramma, raduni), usa python-docx |
| **extract_organigramma.py** | `extract_organigramma.py` | Estrae dati organigramma da `doc/organigramma1.docx`, nomi dirigenti e ruoli |
| **extract_dates.py** | `extract_dates.py` | Estrae e normalizza date da testi, parsing formati vari |
| **extract_emails.ps1** | `extract_emails.ps1` | Script PowerShell per estrarre email da documenti (backup estrazione) |

### Generazione Output
| File | Percorso | Funzione |
|------|---------|---------|
| **generate_html.py** | `generate_html.py` | Genera pagina HTML `News.html` da `events_data.json`, layout moderno con layout responsivo |
| **generate_pdf_events.py** | `generate_pdf_events.py` | Genera PDF calendario eventi da Excel, report mensile |
| **regenerate_events_clean.py** | `regenerate_events_clean.py` | Rigenerazione dati eventi da Excel pulendo/normalizzando i dati |

### Analisi
| File | Percorso | Funzione |
|------|---------|---------|
| **analyze_excel.py** | `analyze_excel.py` | Analizza struttura Excel, conta fogli/righe/colonne |
| **analyze_openpyxl.py** | `analyze_openpyxl.py` | Analizza Excel con libreria openpyxl, estrae metadati completi |

### Utility
| File | Percorso | Funzione |
|------|---------|---------|
| **read_excel.ps1** | `read_excel.ps1` | PowerShell - legge Excel e stampa content |
| **read_excel_zip.py** | `read_excel_zip.py` | Python - estrae e legge file Excel in .zip |

---

## 3️⃣ DOCUMENTI UFFICIALI PDF/HTML
Localizzazione: `doc/` (e cartelle correlate)

### 📋 Documenti Istituzionali
| Documento | Formato | Note | Ubicazione |
|-----------|---------|------|-----------|
| **Organigramma Regionale** | DOCX/HTML | Struttura amministrativa ANB Lombardia 2026 | `doc/organigramma1.docx`, `doc/_Organigramma_modern.html` |
| **Circolari 1-5** | DOCX/PDF/HTML | Comunicazioni ufficiali regione (1^-5^ circolare) | `doc/1^ Circolare rev 2-1.docx`, `doc/2^ CIRCOLARE_rev2.docx`, ecc. |
| **Raduni Nazionale 2026** | DOCX/HTML | Raduno nazionale bersaglieri Lignano Sabbiadoro | `doc/Raduni Nazionale.docx`, `doc/Raduni_Nazionale_2026_Modern.html` |
| **Raduni Regione Lombardia 2026** | DOCX/HTML | Raduni regionali calendario completo | `doc/Raduni Regione Lombardia.docx` |
| **Fanfare - Raduni Regionali** | DOCX/HTML | Dettagli fanfare nei raduni regionali | `doc/FANFARE_RADUNO_REGIONALI.docx` |
| **Tabella Fanfare 2024** | DOCX/PDF/HTML | Elenco storicha fanfare | `doc/TABELLA FANFARE.docx` |
| **Manifestazioni Italia Nord** | DOCX | Eventi ANB Italia del Nord 2026 | `doc/MANIFESTAZIONI ANB ITALIA DEL NORD 2026.docx` |
| **Commissariamento Lombardia** | DOCX/PDF/HTML | Documento ufficiale commissariamento | `doc/Commissariamento Lombardia. Let. CR.docx` |
| **Rinnovo Consiglio Lombardia** | DOCX/PDF/HTML | Elezioni rinnovo organi dirigenti | `doc/Rinnovo Consiglio Lombardia.docx` |

### 📄 Versioni HTML Moderne (Static Rendered)
```
doc/Circolare_1_Modern.html
doc/Circolare_2_Modern.html
doc/Circolare_3_Modern.html
doc/Circolare_4_Modern.html
doc/Circolare_5_Modern.html
doc/_Organigramma_modern.html
doc/Raduni_Nazionale_2026_Modern.html
doc/Raduni_Regione_Lombardia_2026_Modern.html
doc/Fanfare_Raduni_Regionali_Modern.html
doc/Commissariamento_Lombardia_Modern.html
doc/Rinnovo_Consiglio_Lombardia_Modern.html
```

### 📊 File Dati Supporto
```
doc/Calendario2026 08-04.xlsm         ← FUENTE PRIMARIA EVENTI 2026
doc/TABELLA FANFARE.html              ← Fanfare con storici risultati
doc/MAVM Bersaglieri Lombardi.htm      ← Medaglie storiche
```

---

## 4️⃣ STRUTTURA KNOWLEDGE BASE JSON

### 🔍 JSON EVenti (IMPORTANZA MASSIMA per RAG)

#### **A) events_data_complete.json** (Full)
**Path:** `events_data_complete.json`  
**Dimensione:** ~150 KB | **Struttura:** Mesi + array eventi

```javascript
{
  "1": {  // Gennaio
    "month": "Gennaio",
    "events": [
      {
        "day": 16,
        "description": "BREMA (Germania) - Tattoo Militare - Fanfara di BEDIZZOLE",
        "is_abroad": true
      },
      { ... }
    ]
  },
  "2": { ... },  // Febbraio
  // ... mesi 3-12
}
```
**Utilizzo:** Base dati completa per calendario annuale  
**Per RAG:** ✅ **PERFETTO** - Contiene descrizioni naturali in italiano

---

#### **B) events_data.json** (Versione compatta)
**Path:** `events_data.json`  
**Utilizzo:** Versione principale usata da generate_html.py

---

### 📍 JSON Sezioni & Province

#### **C) allData.json** (TABELLA DATI COMPLETA)
**Path:** `img/allData.json`  
**Struttura:** Organizzato per provincia (cr, bs, bg, etc.)

```javascript
{
  "cr": {  // Cremona
    "tableData": [
      ["PROVINCIA CREMONA"],
      ["SEZIONE", "Iscritti", "Ord. e Ben.", "Presidente", "mail"],
      [
        "CASALBUTTANO ED UNITI",
        "38",
        "31",
        "BERS. CHIODELLIILVANO",
        "gandolfigiuliano46@libero.it"
      ],
      // ... altre sezioni Cremona
    ]
  },
  "bs": { ... },  // Brescia
  "bg": { ... },  // Bergamo
  // ... altre province
}
```
**Contenuto:** 
- Nome sezione
- Numero iscritti
- Ordinamenti e beneficiari
- Presidente sezione
- Email contatto

**Per RAG:** ✅ **CRITICO** - 290+ sezioni enumerate

---

### 📁 Altre Strutture Dati
- `CHATBOT_FANFARE_ACTION.txt` - Azioni specifiche chatbot per fanfare
- `CHATBOT_KNOWLEDGE_SYSTEM.md` - Documentazione sistema conoscenza
- Vari file `.txt` con contenuti estratti da province

---

## 5️⃣ PRIORITY CHAIN ATTUALE (Response)

```
1. ✅ HELP SYSTEM  
   → 40+ categorie domande di esempio (chatbot-examples.js)

2. ✅ ANB KNOWLEDGE BASE  
   → Search Engine (290+ item)
   → chatbot-knowledge.js + search-index.js
   → Advanced NLP (chatbot-ai-advanced.js)

3. ✅ GROQ API  
   → llama-3.3-70b LLM
   → Max 6 messaggi (TPM limit)
   → Max 256 token risposta

4. ✅ WIKIPEDIA API  
   → Solo se niente trovato in ANB
   → Filtro topic autorizzate
   → No link esterni

5. ✅ FALLBACK LOCALE  
   → Risposte predefinite per storia, fanfare, province, comuni
```

---

## 6️⃣ ARCHITETTURA SEARCH INDEX (290+ Items)

**Struttura:** 13 categorie + 16 province

```javascript
SEARCH_INDEX = {
  pages: [16 pagine principal]        // home, chi-siamo, province, fanfare, etc.
  fanfare: [23 fanfare]               // BEDIZZOLE, VERGIATE, ORZINUOVI, etc.
  regimenti: [11 reggimenti]          // 1°, 3°, 6°, 7°, 8°, 11° Bersaglier
  province: [10 province]             // Bergamo, Brescia, Como, Cremona, etc.
  sezioni: [200+ sezioni]             // Una per provincia
  province_details: [10 dettagli]     // Info aggiuntive per provincia
  documenti: [30+ documenti]          // Organigramma, circolari, raduni, etc.
  fanfare_index: [23 fanfare ref]     // Riferimento fanfare
  raduni: [20+ raduni]                // Raduni regionali e nazionali
  storia: [15 temi storia]            // Bersaglieri storia, ruolo, tradizioni
}
```

**Whitelist Pagine (LINKATE DA INDEX.HTML):**
- index.html, ChiSiamo.html, Province.html, Fanfare.html, etc. (16 totali)

---

## 7️⃣ FLUSSO ATTUALE vs PROPOSTO

### 🔴 LIMITE ATTUALE
- Search index **statico** (non aggiornamento da PDF/DOCX)
- Knowledge base **manuale** in JS/JSON
- Nessun RAG reale - solo fuzzy matching
- Groq con limiti severi TPM

### 🟢 PROPOSTA RAG (Da implementare)
```
EXCEL/DOCX/PDF 
    ↓ [Python extraction]
    ↓
VECTOR DB (Embeddings)
    ↓ [e.g., FAISS/Chroma]
    ↓
SEMANTIC SEARCH + GROQ
    ↓
RESPONSE CHAIN:
  1. Ricerca documentale (RAG)
  2. LLM generation + context
  3. Link policy filtering
  4. Cache per performance
```

---

## 📊 SUMMARY TABELLA RIEPILOGATIVA

| Componente | File | LOC | Ruolo | Criticità |
|-----------|------|-----|-------|-----------|
| **Chatbot Core** | chatbot-ai.js | 400+ | Orchestratore | ⭐⭐⭐ |
| **Conocenza** | chatbot-knowledge.js | 300+ | Knowledge retrieval | ⭐⭐⭐ |
| **NLP** | chatbot-ai-advanced.js | 250+ | Intent analysis | ⭐⭐⭐ |
| **Search** | search-index.js + engine | 500+ | Full-text + ranking | ⭐⭐⭐ |
| **LLM** | groq-api-integration.js | 200+ | LLM wrapper | ⭐⭐⭐ |
| **Wikipedia** | wikipedia-integration.js | 150+ | Enrichment API | ⭐⭐ |
| **Estrazione** | extract_*.py | 800+ | Data pipeline | ⭐⭐⭐ |
| **Events JSON** | events_data_complete.json | ~500 voci | Source data | ⭐⭐⭐ |
| **Sezioni JSON** | img/allData.json | ~290 sezioni | Reference data | ⭐⭐⭐ |
| **Documenti** | doc/*.docx/pdf | 50+ files | Official docs | ⭐⭐ |

---

## 🎯 PROSSIMI STEP PER RAG SYSTEM

1. **Parser DOCX/PDF** → Estrattore per `doc/*.docx`
2. **Vector DB Setup** → FAISS/Chroma per embeddings
3. **Chunking Strategy** → Segmentazione documenti per RAG
4. **Semantic Router** → Query → Categoria documenti rilevanti
5. **Cache Layer** → Redis per risultati frequenti
6. **Link Policy Engine** → Filtraggio link in RAG responses

---

**Creato:** 2026-05-05 | **Versione:** 1.0 | **Tool:** Analisi automatica workspace
