# 🤖 Guida Ollama Integration - ANB Lombardia

## 📋 Panoramica

Il sito ANB Lombardia è ora equipaggiato di un **sistema AI ibrido conversazionale** che combina:

1. **RAG System V3** - Recupera dati ufficiali (23 fanfare, 113+ eventi, 167 sezioni)
2. **Ollama (Locale)** - AI gratuita e privata, no account richiesto
3. **Groq API (Fallback)** - API cloud gratuita (llama-3.3-70B) se Ollama non disponibile

## 🎯 Come Funziona

### Flusso Risposta Intelligence:

```
Domanda dell'utente
    ↓
1️⃣ RAG System V3
    ├─ Se trovato → Risposta esatta (confidence 100%)
    └─ Se non trovato → Prosegui
    ↓
2️⃣ Conversational RAG
    ├─ Tenta: Ollama locale (se disponibile)
    │   └─ Se Ollama risponde → Risposta fluida e privata
    ├─ Se Ollama non disponibile → Prosegui
    ├─ Tenta: Groq API (fallback cloud)
    │   └─ Se Groq risponde → Risposta fluida
    └─ Se tutto fallisce → Risposta generic
```

**Vantaggi:**
- ✅ Risposte esatte da fonti ufficiali (zero hallucinations)
- ✅ Conversazioni naturali e fluide per domande generiche
- ✅ Privacy: Ollama locale = zero dati verso cloud
- ✅ Gratuito: Nessun abbonamento AI richiesto
- ✅ Fallback automatico: Se Ollama offline → Groq API

---

## 🚀 Setup Ollama (Opzionale ma Consigliato)

### Passo 1: Installazione

#### Windows
```powershell
# Scarica l'installer da: https://ollama.ai/download
# O usa il link diretto per Windows:
# https://ollama.ai/download/OllamaSetup.exe

# Esegui l'installer e segui le istruzioni
```

#### macOS
```bash
# Scarica da: https://ollama.ai/download
# O installa via Homebrew:
brew install ollama
```

#### Linux
```bash
# Installa via script ufficiale:
curl -fsSL https://ollama.ai/install.sh | sh

# O su Ubuntu:
sudo apt-get install ollama
```

### Passo 2: Verifica Installazione

```bash
# Apri terminale/PowerShell e esegui:
ollama --version

# Output atteso:
# ollama version X.X.X
```

### Passo 3: Scarica un Modello

I modelli consigliati per ANB sono:

#### Opzione A: Mistral 7B (CONSIGLIATO)
```bash
ollama pull mistral
# Scarica ~4GB, ottimo per conversazioni fluide
```

#### Opzione B: Llama 2 7B
```bash
ollama pull llama2
# Scarica ~3.8GB, alternativa buona
```

#### Opzione C: Neural Chat (Ultra-Fast)
```bash
ollama pull neural-chat
# Scarica ~1.3GB, velocissimo ma meno accurato
```

**Tempo di download:** Dipende dalla connessione (5-30 minuti)

### Passo 4: Avvia il Server Ollama

```bash
# Avvia il server Ollama (rimane in background)
ollama serve

# Output atteso:
# 2026/05/15 14:23:45 "Listening on 127.0.0.1:11434"
```

**Nota:** Lascia questa finestra aperta o configura Ollama come servizio di sistema.

Verifica che il server sia attivo aprendo nel browser:
```
http://127.0.0.1:11434/api/tags
```

Dovresti vedere un JSON con i tuoi modelli caricati.

### Passo 5: Testa Ollama Localmente

```bash
# Apri nuovo terminale mentre il server è attivo
ollama run mistral

# Scrivi un test:
# >>> Ciao, chi sei?
# Mistral risponderà...
```

---

## 🔌 Come il Sito Usa Ollama

### Automaticamente Rilevato

Quando visiti [anblombardia.it](https://anblombardia.it):

1. **Pagina carica** → JavaScript verifica se Ollama è disponibile su `127.0.0.1:11434`
2. **Ollama trovato?** 
   - ✅ SÌ → Sistema usa Ollama per conversazioni
   - ❌ NO → Fallback automatico a Groq API
3. **Nessuna configurazione manuale richiesta** - È tutto automatico!

### Indicatore Status

Nel footer del chatbot vedrai uno dei seguenti:
- 🤖 **"Using: Ollama (Mistral)"** - Connesso a Ollama locale
- 🚀 **"Using: Groq API"** - Fallback a cloud
- 📛 **"Using: Fallback"** - Connessione fallita

---

## 🧪 Test della Configurazione

### Nel Browser Console (F12)

```javascript
// Verifica se Ollama è disponibile
console.log(window.ollamaAI);
console.log(window.ollamaAI?.isAvailable);

// Output atteso:
// OllamaAI { isAvailable: true, model: "mistral", ... }
```

### Domande Test nel Chatbot

Prova queste domande:

1. **"Parlami della fanfara di Lecco"**
   - ✅ Atteso: Dati specifici da RAG (esatti)
   - Fonte: RAG System V3

2. **"Come funzionano i bersaglieri?"**
   - ✅ Atteso: Risposta conversazionale fluida
   - Fonte: Ollama (se disponibile) o Groq (fallback)

3. **"Quali sono i 6 reggimenti?"**
   - ✅ Atteso: Lista completa dei reggimenti
   - Fonte: RAG System V3

4. **"Raccontami la storia dei bersaglieri"**
   - ✅ Atteso: Narrazione storica fluida e naturale
   - Fonte: Ollama/Groq (non è un dato specifico)

---

## ⚙️ Configurazione Avanzata

### Cambia Modello Ollama

Se vuoi usare un modello diverso:

```javascript
// Nel browser console (F12):
window.ollamaAI.setModel('llama2');  // Cambia a Llama2
window.ollamaAI.setModel('neural-chat');  // Cambia a Neural Chat
window.ollamaAI.setModel('mistral');  // Torna a Mistral
```

### Regola Temperature (Creatività)

```javascript
// Bassa temperatura = risposte coerenti
window.ollamaAI.temperature = 0.2;

// Alta temperatura = risposte creative
window.ollamaAI.temperature = 0.8;
```

### Imposta Timeout Personalizzato

```javascript
// Se Ollama è lento, aumenta il timeout (ms):
window.ollamaAI.timeout = 30000;  // 30 secondi
```

---

## 🐛 Troubleshooting

### "Ollama non trovato"

**Soluzione:**
1. Verifica che il server Ollama sia avviato (`ollama serve`)
2. Prova il test nel browser: `http://127.0.0.1:11434/api/tags`
3. Se il test fallisce, il server non è running
4. Controlla il firewall (se su rete)

### "Resposta lenta da Ollama"

**Motivi:**
- GPU non disponibile (CPU-only lento)
- Modello troppo grande per il sistema

**Soluzioni:**
- Usa `neural-chat` (1.3GB, veloce)
- O riduci `maxTokens`: `window.ollamaAI.maxTokens = 256`

### "Ollama crasha al caricamento"

**Soluzione:**
- Aumenta RAM disponibile (almeno 8GB)
- Libera memoria chiudendo altre app
- Prova il modello più piccolo: `ollama pull neural-chat`

### "Le risposte sono troppo generiche"

**Soluzione:**
- Assicurati che il RAG System V3 venga caricato prima
- Controlla console (F12) per errori
- Verifica localStorage: `window.localStorage.getItem('anb-kb-completo')`

---

## 🔐 Privacy & Sicurezza

### Quando usi Ollama Locale:
- ✅ ZERO dati verso Internet
- ✅ ZERO tracking
- ✅ Completamente privato
- ✅ Completamente offline (una volta scaricato il modello)

### Quando usa Groq (Fallback):
- 🔒 HTTPS crittografato
- 🔒 Zero storage log (Groq non salva query)
- 🔒 No tracciamento

---

## 📊 Performance Comparison

| Aspetto | Ollama Locale | Groq API |
|---------|---------------|----------|
| **Latenza** | 3-10 sec | 1-2 sec |
| **Costo** | Gratuito | Gratuito |
| **Privacy** | 100% | HTTPS |
| **Internet** | No (offline) | Sì |
| **Configurazione** | Setup manuale | Automatico |
| **Modelli** | 20+ disponibili | Solo Groq |

---

## 📝 Note Finali

- **Consigliato**: Usa Ollama locale per massima privacy
- **Fallback**: Groq API è sempre disponibile automaticamente
- **Best Practice**: RAG System V3 per dati ufficiali, Ollama/Groq per conversazioni generiche
- **Supporto**: Se hai problemi, contatta segreteria@anblombardia.it

---

## 🎯 Prossimi Passi

1. ✅ Installa Ollama
2. ✅ Scarica un modello (mistral consigliato)
3. ✅ Avvia il server (`ollama serve`)
4. ✅ Visita il sito ANB Lombardia
5. ✅ Prova una domanda nel chatbot
6. ✅ Vedi l'indicatore AI in basso che dice "Using: Ollama"

**Hai domande?** Consulta la [documentazione ufficiale Ollama](https://github.com/jmorganca/ollama).

---

**Aggiornato:** Maggio 2026  
**Versione:** 1.0  
**Status:** ✅ Fully Functional
