# 🤖 Guida Configurazione IA - ANB Lombardia

> **Assistente Intelligente ANB Lombardia 2026**

---

## 📌 Indice Veloce

1. [Introduzione](#introduzione)
2. [Groq API (Ultra-Veloce)](#groq-api-ultra-veloce)
3. [IA Locale](#ia-locale)
4. [Wikipedia](#wikipedia)
5. [Confronto Modalità](#confronto-modalità)
6. [FAQ](#domande-frequenti)
7. [Troubleshooting](#risoluzione-problemi)

---

## Introduzione

Benvenuto! L'**Assistente IA** sul sito ANB Lombardia offre tre modalità di intelligenza:

| Modalità | Descrizione | Consigliato per |
|----------|-------------|-----------------|
| 🚀 **Groq API** | IA velocissima e potente | Uso frequente |
| ⚙️ **IA Locale** | Ricerca + NLP + Wikipedia | Privacy totale, offline |
| 📚 **Wikipedia** | Integrato in entrambe | Approfondimenti storici |

---

## 🚀 Groq API (Ultra-Veloce)

### Cos'è Groq API?

**Groq** è un servizio **gratuito** che fornisce accesso ai migliori modelli di intelligenza artificiale del momento. Le risposte arrivano in **millisecondi** anziché secondi.

**Caratteristiche:**
- ✅ **Completamente gratuito** - Nessuna carta di credito richiesta
- ✅ **Ultra-veloce** - 500 token al secondo
- ✅ **Potente** - Modelli LLM avanzati (Llama 3.3, GPT-like)
- ✅ **Senza limiti** per l'uso personale

### Step-by-Step: Come Configurare Groq

#### Passo 1: Visita il sito Groq
```
https://console.groq.com/keys
```

#### Passo 2: Crea account gratuito
- Clicca "Sign Up"
- Registrati con la tua email
- **No carta di credito richiesta**

#### Passo 3: Genera l'API Key
1. Accedi alla console Groq
2. Vai a "API Keys"
3. Clicca "Create New Secret Key"
4. Copia la chiave (inizia con `gsk_`)

⚠️ **La chiave è visibile UNA SOLA VOLTA!** Se la perdi, generane un'altra.

#### Passo 4: Configura nel sito ANB
1. Apri il chatbot sul sito ANB (bottone in basso a destra)
2. Clicca il bottone **⚙️ Groq** nel footer
3. Seleziona "🔐 Inserisci API Key"
4. Incolla la chiave copiata
5. Clicca OK

#### Passo 5: Ricarica la pagina
- Premi **F5** o **Ctrl+R**
- L'IA Groq sarà ora attiva! 🚀

### ✅ Configurazione Completata

Se vedi il messaggio:
```
✅ API Key salvato con successo!
```

Allora la tua Groq API è pronta. Prova a fare una domanda nel chatbot!

### 🔒 Sicurezza & Privacy

La tua **API Key è salvata SOLO nel browser locale** (localStorage). 
- ❌ Non viene salvata su server
- ❌ Non viene condivisa con nessuno
- ✅ È completamente al sicuro

---

## ⚙️ IA Locale

### Come Funziona

Se non vuoi usare Groq o preferisci un approccio locale, il sistema usa automaticamente:

1. 🔍 **Ricerca intelligente** nel database ANB Lombardia
2. 🧠 **Analisi NLP avanzata** (natural language processing)
3. 📚 **Integrazione Wikipedia** per approfondimenti storici
4. ⚡ **Completamente offline** - Non dipende da internet (per la ricerca locale)

### Come Attivare IA Locale

#### Opzione 1: Skip durante il setup iniziale
Quando apri il chatbot, vedi la guida setup. Clicca "⏭️ Usa IA Locale".

#### Opzione 2: Cambia da Groq a Locale
1. Clicca il bottone **⚙️ Groq** nel chatbot
2. Seleziona "📚 Usa IA Locale"
3. Conferma

### Vantaggi
- ✅ No account richiesto
- ✅ Privacy totale
- ✅ Funziona offline (per ricerca)
- ✅ Immediato (nessuna API esterna)

### Limitazioni
- ⚠️ Risposte più semplici rispetto a Groq
- ⚠️ Dipende dai contenuti del sito ANB

---

## 📚 Wikipedia

### Integrazione Automatica

Wikipedia è **automaticamente integrata** in entrambe le modalità (Groq e Locale). Fornisce approfondimenti storici quando il database ANB non ha informazioni specifiche.

### Come Funziona

```
Domanda dell'utente
       ↓
Ricerca nel sito ANB Lombardia
       ↓
Se risultati trovati? → Rispondi
       ↓
Se NO → Attendi 1.5 sec
       ↓
Ricerca Wikipedia (con filtri)
       ↓
Se risultati → Aggiungi come supplemento
```

### Argomenti Permessi su Wikipedia

Wikipedia è filtrata solo per argomenti rilevanti:
- 📜 Storia italiana
- 🎖️ Bersaglieri e storia militare
- 🏛️ Reggimenti italiani
- 🗺️ Province e città della Lombardia
- 👤 Personaggi storici rilevanti

### Esempi di Ricerche

**Prova:**
- "Chi era Goffredo Mameli?" → Troverà Wikipedia
- "Cosa c'è a Cremona?" → Cercherà nel sito, poi Wikipedia
- "Quali reggimenti ANB?" → Principalmente database ANB

### Privacy su Wikipedia

- ✅ Servizio pubblico gratuito
- ✅ Nessun tracciamento
- ✅ Nessuna informazione personale registrata

---

## 📊 Confronto Modalità

| Caratteristica | 🚀 Groq API | ⚙️ IA Locale |
|---|---|---|
| **Velocità** | Ultra-veloce (ms) | Veloce (secondi) |
| **Qualità risposte** | Molto alta | Alta |
| **Costo** | Gratuito | Gratuito |
| **Account richiesto** | Sì (Groq) | No |
| **Internet richiesto** | Sì | No (ricerca locale) |
| **Setup difficoltà** | Facile (5 min) | Immediato |
| **Wikipedia integrata** | Sì | Sì |
| **LLM/NLP** | Claude-like | NLP locale |
| **Consigliato per** | Uso frequente | Privacy/Offline |

---

## ❓ Domande Frequenti (FAQ)

### P: La Groq API è veramente gratuita?

**R:** Sì! Groq offre accesso gratuito per uso personale. Non è richiesta carta di credito. C'è un limite di velocità (rate limit) generoso per l'uso casuale, più che sufficiente per chatare.

### P: Cosa succede se non inserisco l'API Key Groq?

**R:** Il chatbot si attiva automaticamente in modalità **IA Locale**. Puoi fare domande comunque, ma le risposte saranno basate sulla ricerca locale del sito e non sulla potenza della IA Groq.

### P: La mia API Key è al sicuro?

**R:** Sì! La chiave è salvata **SOLO nel tuo browser** usando localStorage. Non viene mai inviata a server terzi (tranne a Groq quando fai una domanda, che è il suo scopo).

**Flusso di comunicazione:**
```
Browser (tu) → Groq API (processo domanda)
                  ↓
              Risposta generata
                  ↓
Browser (tu) riceve risposta
```

### P: Posso cambiare modalità in qualsiasi momento?

**R:** Sì! Clicca il bottone **⚙️ Groq** nel chatbot per cambiare tra Groq API e IA Locale in qualsiasi momento. I cambiamenti sono istantanei.

### P: Come cancello il mio API Key?

**R:** Clicca il bottone **⚙️ Groq**, seleziona "ℹ️ Info", e poi "🔄 Reset Setup". Verranno cancellati:
- API Key Groq
- Preferenze di modalità
- Cronologia chat

### P: Quali lingue supporta il chatbot?

**R:** Il chatbot è configurato per l'**italiano**. Puoi fare domande in italiano e riceverai risposte in italiano.

### P: Posso usare il chatbot da telefono?

**R:** Sì! Il chatbot è completamente responsive e funziona perfettamente su:
- 📱 Smartphone
- 📱 Tablet
- 💻 Desktop

### P: Il chatbot sa tutto del sito ANB?

**R:** Il chatbot ha accesso a:
- ✅ 290+ pagine indicizzate del sito
- ✅ Informazioni su fanfare, reggimenti, province
- ✅ Documenti e archivi disponibili
- ✅ Cronologia e storia ANB

Ma come ogni IA, a volte potrebbe perdere dettagli specifici. Se non trova una risposta, Wikipedia può aiutare.

### P: Cosa succede con la cronologia chat?

**R:** La cronologia è salvata **SOLO localmente** nel tuo browser:
- ✅ Non viene mai inviata a server
- ✅ Se cancelli i dati del browser, sparisce
- ✅ Puoi cancellarla manualmente col bottone "Cancella"

---

## 🔧 Risoluzione Problemi (Troubleshooting)

### ❌ Problema: "API Key non valida"

**Soluzione:**
1. Verifica di aver copiato l'**INTERA** chiave (incluso il prefisso `gsk_`)
2. Assicurati di non avere spazi vuoti prima/dopo
3. Se persa, rigenera una nuova chiave su https://console.groq.com/keys
4. Prova di nuovo con la nuova chiave

**Debug:**
```
Chiave giusta: gsk_xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx
Chiave sbagliata: gsk_ xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx (nota lo spazio!)
```

### ❌ Problema: "La risposta è molto lenta"

**Soluzione:**
1. Controlla la tua connessione internet
2. Se usi IA Locale, è normale che sia un po' più lenta (5-10 secondi)
3. Prova con Groq API per velocità massima (< 1 secondo)
4. Ricarica la pagina (F5) e riprova

**Benchmark esperato:**
- Groq API: 200-500ms (quasi istantaneo)
- IA Locale: 3-10 secondi (dipende da complessità)
- Wikipedia: 1.5 secondi aggiuntivi (asincrono)

### ❌ Problema: "Il chatbot non risponde"

**Soluzione passo-passo:**
1. **Apri Console**: Premi **F12** e vai al tab "Console"
2. **Cerca errori**: Se vedi errori rossi, screenshottali
3. **Ricarica**: Premi **F5** e riprova
4. **Cancella Cache**: Premi **Ctrl+Shift+Del**, seleziona "Cache", cancella
5. **Reset Completo**: Clicca **⚙️ Groq** → "Info" → "🔄 Reset Setup"

### ❌ Problema: "Wikipedia non mostra risultati"

**Soluzione:**
1. Wikipedia è filtrata solo per argomenti rilevanti (storia, Bersaglieri, etc.)
2. Se chiedi di argomenti non correlati, Wikipedia non mostra nulla
3. Prova con domande su:
   - 📜 Storia italiana
   - 👤 Personaggi storici
   - 🗺️ Geografia della Lombardia
   - 🎖️ Argomenti militari

**Argomenti bloccati:**
- ❌ Ricette di cucina
- ❌ Tutorial tech generici
- ❌ Gossip/intrattenimento non rilevante

### ❌ Problema: "Quando clicco ⚙️ Groq non succede nulla"

**Soluzione:**
1. Assicurati che il chatbot sia aperto (clicca il bottone chat)
2. Attendi che il chatbot finisca di caricarsi (vedi lo spinner)
3. Ricarica la pagina (F5)
4. Se persiste, cancella la cache (Ctrl+Shift+Del)
5. Apri Console (F12) per eventuali errori

---

## 💡 Consigli e Best Practice

### ✅ Come ottenere le migliori risposte

1. **Sii specifico**
   ```
   ❌ Scarso: "Chi sono?"
   ✅ Buono: "Chi sono i Bersaglieri?"
   ✅ Ottimo: "Qual è la storia dei Bersaglieri in Lombardia?"
   ```

2. **Fai domande in italiano**
   - Il chatbot è ottimizzato per l'italiano
   - Altre lingue potrebbero dare risultati peggiori

3. **Aiuta il chatbot**
   - Se non capisce, riformula la domanda
   - Prova con parole diverse
   - Aggiungi contesto

4. **Approfitta di Wikipedia**
   - Domande su storia e argomenti generali avranno più risultati
   - Il chatbot integra Wikipedia automaticamente

5. **Usa Groq quando possibile**
   - Le risposte saranno migliori e più veloci
   - Setup richiede solo 5 minuti

### 🎯 Funzionalità Speciali

| Función | Come Usare | Risultato |
|---------|-----------|----------|
| **Help** | Chiedi "Che domande mi puoi fare?" | Vedi 40+ domande di esempio |
| **Cronologia** | La chat è automaticamente salvata | Apri il chatbot, storia è lì |
| **Cancella Chat** | Bottone "Cancella" nel footer | Chat resettata, cronologia persa |
| **Mobile** | Apri da smartphone | Tutto funziona perfettamente |
| **Modalità Scura** | Browser in dark mode | Chatbot si adatta automaticamente |

---

## 📞 Supporto e Contatti

### 💬 Hai bisogno di aiuto?

1. **Chiedi al chatbot stesso!**
   - Il chatbot conosce il sito ANB
   - Prova: "Come funziona il chatbot?"

2. **Leggi questa guida**
   - Apribile da: `GUIDA_CONFIGURAZIONE_IA.html`
   - Disponibile anche online

3. **Contatta ANB Lombardia**
   - Visita la sezione "Chi Siamo" nel sito principale
   - Troverai i contatti ufficiali

4. **Segnala un bug**
   - Se trovi un errore, contatta l'webmaster
   - Allega una screenshot della Console (F12)

---

## 🔄 Aggiornamenti Recenti

**Maggio 2026 - Versione 3.0**
- ✅ Groq API integrato (modelli May 2026)
- ✅ Wikipedia API integrata con filtri
- ✅ Setup guide interattiva
- ✅ Link filtering (solo link interni)
- ✅ NLP avanzato con sentiment analysis
- ✅ 40+ esempio di domande suggerite

---

## 📝 Note Legali e Privacy

### Dati Personali
- ✅ Nessun dato personale è raccolto
- ✅ La conversazione è salvata SOLO localmente
- ✅ Nessun tracking o analytics

### API Terze
- **Groq**: API pubblica gratuita, leggi privacy su https://groq.com
- **Wikipedia**: Servizio pubblico gratuito, dati pubblici

### Termini d'Uso
Usando il chatbot, accetti di:
- 📝 Usarlo per scopi legittimi
- 🔒 Non tentare di hacker l'applicazione
- 🚫 Non usarlo per spam o attacchi

---

## 🙏 Ringraziamenti

Grazie per aver usato l'Assistente IA di ANB Lombardia!

Se hai suggerimenti per miglioramenti, contatta:
- 📧 **Webmaster ANB Lombardia**
- 💬 **Fai una domanda al chatbot stesso!**

**Buona chiacchierata! 🤖**

---

**© 2026 ANB Regione Lombardia - Associazione Nazionale Bersaglieri**

*Ultimo aggiornamento: Maggio 2026*
