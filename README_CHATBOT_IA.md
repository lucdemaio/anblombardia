# 🤖 Assistente IA - ANB Lombardia 2026

**Sistema intelligente a tre livelli: Groq API, IA Locale, Wikipedia**

---

## 🚀 Quick Start (Inizio Veloce)

### Opzione 1: Setup Groq (Consigliato - 5 minuti)

```
1. Apri il chatbot (bottone in basso a destra)
2. Vedi la guida setup? Clicca "🔐 INSERISCI API KEY"
3. Vai su → https://console.groq.com/keys
4. Registrati GRATUITO (no carta di credito)
5. Genera API Key e copiala
6. Torna al sito e incolla la chiave
7. ✅ Fatto! Usa l'IA Groq velocissima
```

### Opzione 2: IA Locale (Immediato)

```
1. Apri il chatbot
2. Vedi la guida setup? Clicca "⏭️ USA IA LOCALE"
3. ✅ Fatto! Usa ricerca + NLP + Wikipedia
```

---

## 📖 Documenti di Riferimento

| Documento | Tipo | Descrizione |
|-----------|------|-------------|
| **GUIDA_CONFIGURAZIONE_IA.html** | 🌐 HTML | Guida interattiva visuale (apri nel browser) |
| **GUIDA_CONFIGURAZIONE_IA.md** | 📄 Markdown | Documentazione completa in testo |
| **README.md** | 📄 Questo file | Quick reference |

---

## 🎯 Sistema IA a 3 Livelli

### 1️⃣ Livello Groq API (Ultra-veloce)
```
Domanda → Groq LLM (modelli May 2026)
              ↓
          Risposta in ms
              ↓
      Filtro link interni
              ↓
          Utente riceve risposta
```

**Modelli disponibili:**
- `llama-3.3-70b-versatile` (Primary)
- `openai/gpt-oss-120b` (Powerful)
- `llama-3.1-8b-instant` (Fast)
- Fallback automatico se uno non disponibile

**Benefici:**
- ✅ Ultra-veloce (500 tok/sec)
- ✅ Risposte di alta qualità
- ✅ Gratuito (Groq offers it)
- ✅ 6 messaggi max in memoria (evita token overflow)

### 2️⃣ Livello IA Locale (Offline-first)
```
Domanda → Ricerca nel sito ANB (290+ pagine)
              ↓
          Analisis NLP avanzata
          (entity extraction, intent, sentiment)
              ↓
      Integrazione Wikipedia (async)
              ↓
          Utente riceve risposta
```

**Componenti:**
- Search engine con 290+ pagine indicizzate
- NLP avanzato con 7 tipi di intent
- 100+ sinonimi italiani
- 23 nomi di fanfare riconosciuti
- 40+ domande di esempio

**Benefici:**
- ✅ Nessun account richiesto
- ✅ Privacy totale
- ✅ Completamente offline (ricerca locale)
- ✅ Immediato (no dipendenza da API)

### 3️⃣ Livello Wikipedia (Supplementare)
```
Se IA Locale non trova risultati
              ↓
          Attendi 1.5 sec (async)
              ↓
      Ricerca Wikipedia (con filtri)
              ↓
    Aggiungi come approfondimento
              ↓
          Utente vede supplemento
```

**Filtri attivi:**
- Bersaglieri, storia italiana, reggimenti, province, personaggi storici
- 800 caratteri max per excerpt
- Mai mostra link esterni (cita solo)

**Benefici:**
- ✅ Approfondimenti storici automatici
- ✅ Non blocca risposta principale (asincrono)
- ✅ Privacy (servizio pubblico)

---

## ⚙️ Configurazione Attuale

### File JavaScript (in `/js/`)

```
search-index.js (90 KB)
    ↓ (291 indexed items)
search-engine.js (40 KB)
    ↓ (full-text search + ranking)
chatbot-search-enhancer.js (12 KB)
    ↓ (100+ ITN synonyms, fanfare names)
chatbot-ai-advanced.js (25 KB)
    ↓ (NLP: intent, entity, sentiment)
chatbot-examples.js (15 KB)
    ↓ (40+ help examples)
groq-api-integration.js (40 KB) ⭐ TOKEN FIX
    ↓ (trimMessages(6), maxTokens=256, fallback models)
wikipedia-integration.js (30 KB) ✨ NEW
    ↓ (Wikipedia API wrapper with filters)
groq-setup-guide.js (25 KB) ✨ NEW
    ↓ (Interactive setup modal UI)
chatbot-knowledge.js (24 KB)
    ↓ (integration + Wikipedia enrichment)
chatbot-ai.js (25 KB)
    ↓ (link filtering + Wikipedia fallback)
chatbot-diagnostic.js (5 KB)
    ↓
Utente chatbot
```

### File CSS

```
css/chatbot-styles.css
    ├─ Modal chatbot (responsive)
    ├─ Setup guide modal (new)
    ├─ Dark mode support
    └─ Mobile animations
```

### File HTML

```
index.html
    └─ Script tag load order:
        1. search-index.js (data)
        2. search-engine.js (logic)
        3. chatbot-search-enhancer.js
        4. chatbot-ai-advanced.js
        5. chatbot-examples.js
        6. groq-api-integration.js
        7. wikipedia-integration.js
        8. groq-setup-guide.js ✨ NEW
        9. chatbot-knowledge.js
        10. chatbot-ai.js
        11. chatbot-diagnostic.js

js/chatbot-styles.css
    └─ Setup guide styles (500+ lines added)
```

---

## 🔍 Cosa Succede Quando Fai una Domanda

### Flusso Completo (Worst Case)

```
User: "Chi erano i Bersaglieri?"
                    ↓
    ┌───────────────┼───────────────┐
    │ LAYERSTACK    │               │
    │ ACTIVATED     │               │
    ↓               ↓               ↓

[LIVELLO 1]    [LIVELLO 2]    [LIVELLO 3]
  HELP?          LOCAL IA?      GROQ?
  (instant)      (3-10 sec)     (<1 sec)

Help detection:
  "Che domande mi puoi fare?"
  → Suggerisci 40+ esempi ✓

No help? → Try Local IA:
  1. Search 290+ pages in sito
  2. NLP analysis
                    ↓
          Result trovato?
                    ↓
             ✓ YES → Respond
             
             ✗ NO → Try Groq API:
                    1. Send to Groq LLM
                    2. Trim messages (max 6)
                    3. Limit tokens (max 256)
                    4. Try model 1
                       If failed:
                    5. Try model 2
                       If failed:
                    6. Try model 3
                    ↓
                Response ✓
                
                    ↓ (Async after 1.5s)
                Try Wikipedia:
                1. Check whitelist
                2. Search API
                3. Trim excerpt (800 chars)
                4. Append if found
                ↓
        FINAL FILTERED RESPONSE
        (internal links only)
                    ↓
              User sees it!
```

---

## 🛡️ Sicurezza e Privacy

### Token Overflow Fix (Error 413)

**Problema:** Groq API riceveva INTERA conversazione, message overflow

**Soluzione:**
- ✅ `trimMessages(messages, 6)` - Mantiene solo ultimi 6 messaggi
- ✅ `max_tokens: 256` - Ridotto da 1000 (rimaneva sotto limite free tier)
- ✅ Auto-cleanup - History limitata a 20 messaggi localmente
- ✅ Model fallback - Se uno fallisce, prova il prossimo

### Link Filtering

**Problema:** Alcuni link rimandavano fuori dal sito

**Soluzione:**
- ✅ `isInternalLink()` - Verifica se è .html, .pdf, o #anchor
- ✅ `filterExternalLinks()` - Rimuove http://, https://
- ✅ Wikipedia policy - Mai mostra link esterni (cita solo)
- ✅ Response chain - Tutti i livelli filtrano

### API Key Security

- ✅ Salvata **SOLO nel browser** (localStorage)
- ✅ Non inviata a server (tranne a Groq per processo)
- ✅ Resettabile dal bottone ⚙️ Groq → Reset Setup

---

## 📊 Statistiche Sistema

- **Database:** 290+ pagine indicizzate
- **Sinonimi IT:** 100+ parole correlate
- **Fanfare:** 23 nomi riconosciuti
- **Help Examples:** 40+ categorie
- **LLM Models:** 4 fallback chain
- **Wikipedia Topics:** 8 argomenti filtrati
- **Max Message History:** 20 localmente, 6 a Groq
- **Max Response Tokens:** 256
- **Response Time Groq:** <1 sec (typical 200-500ms)
- **Response Time Local:** 3-10 sec (dipende)

---

## 🎨 Esperienze Utente

### Setup Primo Utilizzo
```
Chatbot apre → Setup Guide mostra
              ↓
       Pick Groq o Local?
              ↓
       Configure accordingly
              ↓
       Ready to chat!
```

### Cambio Modalità
```
Utente clicca ⚙️ Groq
          ↓
Setup Help Modal apre
    1. Current status
    2. Edit config
    3. Info help
    4. Reset completo
```

### Dark Mode
- ✅ Rilevamento automatico `prefers-color-scheme: dark`
- ✅ CSS customizzati per dark mode
- ✅ All componenti supportati

---

## 🚨 Troubleshooting Rapido

| Problema | Soluzione |
|----------|-----------|
| Setup guide non appare | Cancella localStorage (F12 → Clear → Storage) |
| "API Key non valida" | Copia INTERA chiave, incluso `gsk_` |
| Chatbot non risponde | F5 ricarica, Ctrl+Shift+Del cache, ⚙️ Reset |
| Risposta lenta | Usa Groq (< 1s) anziché Local (3-10s) |
| Wikipedia non mostra | Solo argomenti bianchi (storia, reggimenti, etc.) |

---

## 📚 Link Utili

| Risorsa | URL |
|---------|-----|
| **Guida HTML** | `GUIDA_CONFIGURAZIONE_IA.html` |
| **Guida Markdown** | `GUIDA_CONFIGURAZIONE_IA.md` |
| **Groq Console** | https://console.groq.com/keys |
| **Groq Docs** | https://console.groq.com/docs |
| **Wikipedia IT** | https://it.wikipedia.org |
| **ANB Sito** | `index.html` (sito principale) |

---

## 🎯 Prossimi Step

1. **Testa Groq API**
   - Setup richiede 5 min
   - Meglio per risposta veloce

2. **Testa IA Locale**
   - No setup, immediato
   - Meglio per privacy

3. **Fai Domande**
   - "Chi sono i Bersaglieri?"
   - "Che cos'è una fanfara?"
   - "Quali province sono in Lombardia?"

4. **Segnala Problemi**
   - F12 Console per errori
   - Condividi screenshot se necessario

---

## 📞 Supporto

- 💬 **Chatbot stesso** - Chiedi al chatbot!
- 📧 **ANB Contatti** - Sezione "Chi Siamo"
- 🐛 **Report Bug** - Webmaster ANB

---

## ✅ Checklist Configurazione

- [ ] Ho letto questa guida
- [ ] Ho scelto tra Groq o IA Locale
- [ ] (Se Groq) Ho generato API Key da console.groq.com
- [ ] (Se Groq) Ho configurato la chiave nel chatbot
- [ ] Ho fatto almeno una domanda di test
- [ ] Tutto funziona correttamente!

---

## 📋 Version History

**v3.0 - Maggio 2026** ✅ CURRENT
- ✅ Groq API May 2026 models
- ✅ Token overflow fix (error 413)
- ✅ External link filtering
- ✅ Wikipedia integration
- ✅ Interactive setup guide
- ✅ Async enrichment

**v2.0 - Febbraio 2026**
- ✅ Advanced NLP with 7 intents
- ✅ Help system with 40+ examples
- ✅ Groq API integration

**v1.0 - Dicembre 2025**
- ✅ Local IA + search
- ✅ Basic chatbot UI
- ✅ Conversational history

---

**© 2026 ANB Regione Lombardia**

Associazione Nazionale Bersaglieri - Intelligent Assistant v3.0

*Ultimo aggiornamento: Maggio 2026*

**🎖️ Viva i Bersaglieri! Viva l'ANB!**
