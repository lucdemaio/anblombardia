/**
 * TEMPLATE - Come aggiungere nuove domande e risposte al Chatbot
 * 
 * Copia e incolla questo template nel file rag-knowledge-base.js
 * sostituendo i valori con i tuoi dati
 */

// ============================================================
// TEMPLATE #1: Categoria GENERALE
// ============================================================

/*
{
  id: "identificatore_unico_1",
  question: "come formulerebbe un utente questa domanda",
  keywords: ["parola1", "parola2", "parola3", "parola4"],
  answer: "La risposta completa che darà il chatbot. Può essere lunga e dettagliata."
}

// Aggiungi nel: general: [ ... ]
*/

// ============================================================
// TEMPLATE #2: Categoria PROGRAMMA
// ============================================================

/*
{
  id: "evento_lunedi",
  question: "cosa succede lunedì",
  keywords: ["lunedì", "giorno", "evento", "programma"],
  answer: "Lunedì si svolge... [descrizione completa]"
}

// Aggiungi nel: program: [ ... ]
*/

// ============================================================
// TEMPLATE #3: Categoria TRADIZIONI
// ============================================================

/*
{
  id: "simbolo_nuovo",
  question: "cos'è il [simbolo]",
  keywords: ["simbolo", "tradizione", "storia"],
  answer: "Il [simbolo] è... [descrizione completa]"
}

// Aggiungi nel: traditions: [ ... ]
*/

// ============================================================
// TEMPLATE #4: Categoria CONTATTI
// ============================================================

/*
{
  id: "contatto_telefono",
  question: "quale è il numero di telefono",
  keywords: ["telefono", "numero", "contatti", "call"],
  answer: "Il numero di telefono è... [numero completo]"
}

// Aggiungi nel: contact: [ ... ]
*/

// ============================================================
// ESEMPIO COMPLETO - Copia questo!
// ============================================================

const EXAMPLE_NEW_ENTRIES = {
  
  // Aggiungi nel array "general"
  general_example: {
    id: "vigevano_storia",
    question: "qual è la storia di vigevano",
    keywords: ["vigevano", "storia", "città", "lombardia", "castello"],
    answer: "Vigevano è una storica città della Lombardia con radici medievali. Il Castello Sforzesco e la Piazza Ducale rappresentano capolavori dell'architettura rinascimentale italiana. Vigevano è stata scelta per ospitare il Raduno Nazionale Bersaglieri 2027."
  },

  // Aggiungi nel array "program"
  program_example: {
    id: "cena_bersaglieri",
    question: "c'è una cena storica durante il raduno",
    keywords: ["cena", "pasto", "cucina", "tradizionale", "serata"],
    answer: "Sì! Durante il Raduno si svolgono cene storiche con piatti tradizionali lombardi. Potrai degustare specialità locali insieme ai Bersaglieri da tutta Italia. Contattaci per i dettagli sulle prenotazioni."
  },

  // Aggiungi nel array "traditions"
  traditions_example: {
    id: "fanfare_suono",
    question: "cos'è una fanfara",
    keywords: ["fanfara", "musica", "suono", "trombe", "strumenti"],
    answer: "Una fanfara è una banda musicale che suona trombe, clarinetti e tamburi. Le fanfare storiche dei Bersaglieri eseguono marce tradizionali e il celebre 'Passo di Corsa'. Il loro suono è uno dei momenti più emozionanti del Raduno."
  },

  // Aggiungi nel array "contact"
  contact_example: {
    id: "modulo_iscrizione",
    question: "dove trovo il modulo di iscrizione",
    keywords: ["modulo", "iscrizione", "registrazione", "form"],
    answer: "Il modulo di iscrizione si trova nella pagina Contatti del sito. Compila i tuoi dati e saremo noi a contattarti per confermazione e dettagli logistici."
  }
};

// ============================================================
// COME USARE QUESTO TEMPLATE
// ============================================================

/*

1. Apri il file: js/rag-knowledge-base.js

2. Trova la sezione della categoria dove vuoi aggiungere (general, program, traditions, o contact)

3. Aggiungi una virgola dopo l'ultima voce

4. Copia la tua nuova voce dal template, esempio:

   general: [
     {
       id: "raduno_quando",
       question: "quando si svolge il raduno bersaglieri 2027",
       keywords: ["quando", "data", "raduno", "2027", "maggio"],
       answer: "Il Raduno Nazionale Bersaglieri 2027 si svolge a Vigevano nel maggio 2027..."
     },
     // AGGIUNGI QUI -->
     {
       id: "mia_nuova_domanda",
       question: "quale è la mia domanda",
       keywords: ["parola1", "parola2"],
       answer: "La mia risposta"
     }
   ]

5. Salva il file

6. Aggiorna il browser (F5)

7. Prova il chatbot scrivendo la tua domanda!

*/

// ============================================================
// CHECKLIST DI QUALITÀ
// ============================================================

/*
✅ id - Unique identifier (no spaces, no special chars)
✅ question - Come la farebbe un utente vero?
✅ keywords - Almeno 3-4 parole chiave importanti
✅ answer - Completo e informativo (200-500 caratteri ideale)
✅ Senza errori di sintassi (virgole, parentesi, etc.)
✅ Testo in italiano grammaticalmente corretto

Se il chatbot non capisce la tua domanda:
- Aggiungi più keywords sinonimi
- Riformula la question
- Assicurati che answer sia pertinente

*/

console.log("✅ Template caricato - Usa come guida per aggiungere nuove domande!");
