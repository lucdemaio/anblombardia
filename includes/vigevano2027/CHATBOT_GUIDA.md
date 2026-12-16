# 🤖 Chatbot AI - Guida all'uso e configurazione

## Cosa è stato creato

Un **sistema di chatbot intelligente RAG** (Retrieval Augmented Generation) completamente integrato nel tuo sito Bersaglieri 2027.

### File creati:
1. **`js/rag-knowledge-base.js`** - Knowledge Base (archivio domande/risposte)
2. **`js/chatbot-ai.js`** - Logica del chatbot 
3. **`css/chatbot.css`** - Stili CSS del chatbot (mobile-friendly)

---

## 🎯 Come funziona

1. **Utente pone una domanda** → Il chatbot ricerca nel Knowledge Base
2. **Algoritmo RAG** → Trova la risposta migliore usando keyword matching
3. **Risposta intelligente** → Il bot risponde con confidence score

---

## 📝 Come aggiungere domande e risposte

Apri il file **`js/rag-knowledge-base.js`** e aggiungi le tue domande nel formato:

### Aggiungere una nuova domanda

```javascript
{
  id: "identificatore_unico",
  question: "come è formulata la domanda",
  keywords: ["parola1", "parola2", "parola3"],
  answer: "La risposta completa che il bot darà"
}
```

### Esempio pratico

Aggiungi questo nel **`general`** array:

```javascript
{
  id: "vigevano_castello",
  question: "dov'è il castello sforzesco vigevano",
  keywords: ["castello", "sforzesco", "vigevano", "piazza", "architettura"],
  answer: "Il Castello Sforzesco di Vigevano si trova nel cuore della città ed è uno dei simboli dell'architettura rinascimentale. Oggi ospita importanti mostre e manifestazioni culturali."
}
```

---

## 📂 Categorie disponibili

Nel Knowledge Base troverai queste categorie:

### 1. **general** - Informazioni generali
```javascript
general: [
  { id: "...", question: "...", keywords: [...], answer: "..." }
]
```

### 2. **program** - Programma evento
```javascript
program: [
  { id: "...", question: "...", keywords: [...], answer: "..." }
]
```

### 3. **traditions** - Simboli e tradizioni
```javascript
traditions: [
  { id: "...", question: "...", keywords: [...], answer: "..." }
]
```

### 4. **contact** - Contatti e logistica
```javascript
contact: [
  { id: "...", question: "...", keywords: [...], answer: "..." }
]
```

---

## 🎨 Personalizzare i suggerimenti rapidi

I bottoni suggerimenti si trovano nel file **`js/chatbot-ai.js**:

Cerca questa sezione:
```html
<div class="chatbot-suggestions" id="chatbotSuggestions">
  <button class="suggestion-btn" data-question="Quando si svolge il raduno?">📅 Data</button>
  <button class="suggestion-btn" data-question="Dove si svolge il raduno?">📍 Luogo</button>
  <button class="suggestion-btn" data-question="Come partecipare?">🎯 Partecipa</button>
  <button class="suggestion-btn" data-question="Chi contatto?">📧 Contatti</button>
</div>
```

Modifica il testo del bottone e la `data-question` che farà scattare.

---

## 💡 Aggiungi dinamicamente nuove domande (JavaScript)

Nel browser console puoi aggiungere nuove domande al volo:

```javascript
window.bersaglieriChatbot.addKnowledgeEntry('general', {
  id: "nuova_domanda",
  question: "cosa vuoi sapere",
  keywords: ["parola", "chiave"],
  answer: "La tua risposta qui"
});
```

---

## 🎯 Come il bot cerca le risposte

L'algoritmo assegna punteggi basati su:

1. **Keyword match** = +10 punti per keyword trovata
2. **Question match** = +20 punti se la domanda corrisponde
3. **Partial match** = +5 punti per parole parziali

La risposta con il punteggio più alto viene selezionata.

### Esempio:
- Utente: "Quando inizia il raduno?"
- Il bot cerca "quando" in keyword → +10
- Trova "raduno" in keyword → +10
- Total: 20 punti → Risposta trovata!

---

## 🎵 Funzionalità del chatbot

✅ **Apertura/chiusura** - Clicca sul bottone 🤖
✅ **Messaggi** - Scrivi e invia via Enter
✅ **Suggerimenti rapidi** - Clicca i bottoni in basso
✅ **Typing indicator** - Mostra quando sta "pensando"
✅ **Notifiche** - Badge rosso quando c'è una nuova risposta
✅ **Mobile-friendly** - Funziona perfettamente su smartphone
✅ **Dark mode** - Si adatta al tema del dispositivo

---

## 🔧 Personalizzare il colore del chatbot

Nei file CSS/JS, cerca e modifica:

```javascript
--chatbot-primary: #c45b3e;  /* Cambia il colore cremisi */
```

---

## 📊 Ottimizzare le risposte

### Suggerimenti:
- ✅ Usa keywords specifiche e comuni
- ✅ Scrivi domande come le farebbe un utente reale
- ✅ Mantieni le risposte brevi ma informative
- ✅ Aggiungi keyword plurali/singolari
- ✅ Usa sinonimi nei keyword

### Esempio BAD ❌
```javascript
{
  id: "x",
  question: "info raduno",
  keywords: ["info"],
  answer: "Info sul raduno"
}
```

### Esempio GOOD ✅
```javascript
{
  id: "raduno_2027",
  question: "quando si svolge il raduno nazionale bersaglieri 2027",
  keywords: ["quando", "raduno", "2027", "maggio", "data", "vigevano"],
  answer: "Il Raduno Nazionale Bersaglieri 2027 si svolge a Vigevano nel maggio 2027..."
}
```

---

## 📞 Testing

Apri il browser console (F12) e vedrai:
```
✅ RAG Knowledge Base caricato
✅ Chatbot AI inizializzato
```

Se vedi questi messaggi, il chatbot funziona! 🎉

---

## 🚀 Prossimi passi

1. **Aggiungi le tue domande/risposte** nel file `rag-knowledge-base.js`
2. **Testa il chatbot** digitando nel browser
3. **Personalizza i colori** se vuoi
4. **Modifica i suggerimenti rapidi** per il tuo caso d'uso

---

**Domande? Il chatbot stesso può guidarti!** 🤖

Scrivi: "Come si usa il chatbot?" oppure "Come aggiungo domande?"
