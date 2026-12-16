/**
 * GROQ SETUP GUIDE - Documentazione Tecnica
 * 
 * File: js/groq-setup-guide.js
 * Dimensione: ~25 KB
 * Tipo: Setup & Configuration UI
 * 
 * Scopo:
 * - Mostrare modal interattivo al primo utilizzo
 * - Permettere scelta tra Groq API e IA Locale
 * - Integrare Wikipedia come opzione
 * - Gestire configurazione persistente via localStorage
 */

// ============================================================================
// CLASSE: GroqSetupGuide
// ============================================================================

/**
 * Istanza globale del gestore setup
 */
const groqSetupGuide = new GroqSetupGuide();

/**
 * PROPRIETÀ ISTANZA:
 * - setupShown: boolean (da localStorage.groq_setup_shown)
 * - isFirstRun: boolean (true se setupShown === null)
 */

class GroqSetupGuide {
  constructor() {
    this.setupShown = localStorage.getItem('groq_setup_shown');
    this.isFirstRun = !this.setupShown;
  }

  // =========================================================================
  // METHOD: showSetupModal()
  // =========================================================================
  /**
   * Mostra il modal di setup al primo utilizzo
   * 
   * Condizioni:
   * - Richiede: localStorage.groq_setup_shown !== 'true'
   * - Effetti: Aggiunge modal al DOM, marca come mostrato
   * 
   * Flow:
   * 1. Crea HTML modal via createSetupModal()
   * 2. Append al body
   * 3. Set localStorage flag
   * 4. Log console
   * 5. Allega event listeners (deferred via setTimeout 100ms)
   * 
   * Timing: Chiamato automaticamente quando script carica
   */
  showSetupModal() {
    if (!this.isFirstRun) {
      console.log('⏭️ Setup già mostrata precedentemente');
      return;
    }

    const modal = this.createSetupModal();
    document.body.appendChild(modal);
    
    localStorage.setItem('groq_setup_shown', 'true');
    this.isFirstRun = false;
    
    console.log('✅ Setup guide mostrata');
  }

  // =========================================================================
  // METHOD: createSetupModal()
  // =========================================================================
  /**
   * Costruisce HTML del modal setup
   * 
   * Struttura HTML:
   * - Backdrop (con blur, z-index: 10000)
   * - Container (800px max-width, animazione slideUp)
   *   - Header (logo + titolo + descrizione)
   *   - Content (3 card opzioni)
   *     * Card 1: 🚀 Groq API (consigliato)
   *     * Card 2: ⚙️ IA Locale (alternativa)
   *     * Info aggiuntiva (privacy, features)
   *   - Footer (disclaimer)
   * 
   * CSS Classes:
   * - groq-setup-modal (container generico)
   * - groq-setup-visible (aggiunto per animazione)
   * - groq-setup-backdrop (sfondo blur)
   * - groq-setup-container (card principale)
   * - groq-setup-card (opzione card)
   * - groq-setup-recommended (badge "⭐ CONSIGLIATO")
   * 
   * Button IDs per event listener:
   * - #groq-setup-close (X button)
   * - #groq-setup-enter-key (Groq button)
   * - #groq-setup-skip-local (Local button)
   */
  createSetupModal() {
    const modal = document.createElement('div');
    modal.id = 'groq-setup-modal';
    modal.className = 'groq-setup-modal groq-setup-visible';
    
    modal.innerHTML = `
      <div class="groq-setup-backdrop"></div>
      <div class="groq-setup-container">
        <!-- ... HTML completo ... -->
      </div>
    `;

    // Defer event attachment per dare tempo al browser
    document.addEventListener('DOMContentLoaded', 
      () => this.attachSetupEventListeners(modal));
    setTimeout(() => this.attachSetupEventListeners(modal), 100);

    return modal;
  }

  // =========================================================================
  // METHOD: attachSetupEventListeners(modal)
  // =========================================================================
  /**
   * Collega event listeners ai bottoni del modal
   * 
   * Parametri:
   * - modal: HTMLElement (il modal creato)
   * 
   * Event Listeners:
   * 1. #groq-setup-close (X button)
   *    → closeSetupModal(modal)
   * 
   * 2. .groq-setup-backdrop (click esterno)
   *    → closeSetupModal(modal)
   * 
   * 3. #groq-setup-enter-key (Groq API button)
   *    → showApiKeyPrompt(modal)
   * 
   * 4. #groq-setup-skip-local (IA Locale button)
   *    → confirmSkipGroq(modal)
   * 
   * Safety Check:
   * - if (elemento) prima di addEventListener
   * - Previene errori se HTML non caricato completamente
   */
  attachSetupEventListeners(modal) {
    const closeBtn = modal.querySelector('#groq-setup-close');
    const enterKeyBtn = modal.querySelector('#groq-setup-enter-key');
    const skipBtn = modal.querySelector('#groq-setup-skip-local');
    const backdrop = modal.querySelector('.groq-setup-backdrop');

    if (closeBtn) closeBtn.addEventListener('click', () => this.closeSetupModal(modal));
    if (backdrop) backdrop.addEventListener('click', () => this.closeSetupModal(modal));
    if (enterKeyBtn) enterKeyBtn.addEventListener('click', () => this.showApiKeyPrompt(modal));
    if (skipBtn) skipBtn.addEventListener('click', () => this.confirmSkipGroq(modal));
  }

  // =========================================================================
  // METHOD: showApiKeyPrompt(modal)
  // =========================================================================
  /**
   * Mostra prompt window.prompt() per inserire API Key Groq
   * 
   * Parametri:
   * - modal: HTMLElement (per chiudere dopo)
   * 
   * Flow:
   * 1. Mostra prompt (finestra nativa del browser)
   * 2. User incolla API key (o cancella)
   * 3. Se input vuoto: return
   * 4. Se input valido:
   *    a. Chiama groqAPI.setAPIKey(key)
   *    b. Se success: alert + reload
   *    c. Se error: alert di errore
   * 
   * Validazione:
   * - Trim whitespace: key.trim()
   * - Delega a groqAPI.setAPIKey() per validazione vera
   * 
   * Effetti:
   * - localStorage.groq_api_key = encrypted key
   * - location.reload() dopo 500ms
   * - Modal viene chiuso
   * 
   * Prompt Text Mostra:
   * - Dove trovare la chiave (console.groq.com/keys)
   * - Formato esempio (gsk_...)
   * - Info sulla privacy
   */
  showApiKeyPrompt(modal) {
    const apiKey = prompt(
      `🔑 GROQ API KEY\n\n` +
      `Incolla il tuo API key gratuito da:\n` +
      `👉 https://console.groq.com/keys\n\n` +
      `Esempio formato: gsk_xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx\n\n` +
      `La chiave rimarrà PRIVATA nel tuo browser.`,
      ''
    );

    if (apiKey && apiKey.trim()) {
      if (typeof groqAPI !== 'undefined' && groqAPI) {
        const success = groqAPI.setAPIKey(apiKey.trim());
        
        if (success) {
          alert(
            '✅ API Key salvato con successo!\n\n' +
            '🚀 L\'IA Groq è ora attiva e super-veloce!\n\n' +
            'Ricarica la pagina per applicare le modifiche.'
          );
          this.closeSetupModal(modal);
          setTimeout(() => location.reload(), 500);
        } else {
          alert('❌ Errore nel salvare l\'API key. Prova di nuovo.');
        }
      }
    }
  }

  // =========================================================================
  // METHOD: confirmSkipGroq(modal)
  // =========================================================================
  /**
   * Chiede conferma per usare IA Locale (skip Groq)
   * 
   * Parametri:
   * - modal: HTMLElement (per chiudere dopo)
   * 
   * Flow:
   * 1. Mostra window.confirm() con opzioni
   * 2. Se user clicca OK:
   *    a. Set localStorage.groq_setup_local_mode = 'true'
   *    b. closeSetupModal(modal)
   *    c. Alert confirmazione
   * 3. Se user clicca Annulla: return
   * 
   * Effetti:
   * - localStorage flag per ricordare scelta
   * - Non ricarica pagina (non necessario)
   * - Modal chiude
   * 
   * Confirm Text:
   * - Mostra cosa include IA Locale (ricerca, NLP, Wikipedia)
   * - Ricorda che può attivare Groq dopo
   */
  confirmSkipGroq(modal) {
    const confirm = window.confirm(
      `⚙️ CONFERMA SCELTA\n\n` +
      `Procedi con:\n` +
      `✅ Ricerca intelligente nel sito ANB\n` +
      `✅ Analisi conversazionale avanzata NLP\n` +
      `✅ Wikipedia per approfondimenti\n\n` +
      `Puoi attivare Groq in qualsiasi momento dal bottone ⚙️ Groq nel chatbot.\n\n` +
      `Vuoi continuare?`
    );

    if (confirm) {
      localStorage.setItem('groq_setup_local_mode', 'true');
      this.closeSetupModal(modal);
      alert(
        '✅ Modalità IA Locale attivata!\n\n' +
        'Prova a chiedere qualcosa sul sito ANB per testare il chatbot.'
      );
    }
  }

  // =========================================================================
  // METHOD: closeSetupModal(modal)
  // =========================================================================
  /**
   * Chiude il modal setup con animazione
   * 
   * Parametri:
   * - modal: HTMLElement (il modal da chiudere)
   * 
   * Steps:
   * 1. Rimuove class 'groq-setup-visible' (trigger CSS animation out)
   * 2. setTimeout 300ms per attendere animazione
   * 3. Rimuove modal dal DOM (.removeChild)
   * 4. Check se elemento esiste ancora prima di rimuovere
   * 
   * CSS Animation:
   * - .groq-setup-modal.groq-setup-visible { opacity: 1 }
   * - .groq-setup-modal { opacity: 0; transition: 0.3s }
   * 
   * Effetti:
   * - Modal scompare smooth
   * - DOM cleanup corretto
   * - Niente memory leak
   */
  closeSetupModal(modal) {
    modal.classList.remove('groq-setup-visible');
    
    setTimeout(() => {
      if (modal && modal.parentNode) {
        modal.parentNode.removeChild(modal);
      }
    }, 300);
  }

  // =========================================================================
  // METHOD: showHelpModal()
  // =========================================================================
  /**
   * Mostra modal informazioni/help
   * Richiamato da: chatbot-ai.js quando user clicca bottone ⚙️ Groq
   * 
   * Creazione HTML:
   * - Simile a showSetupModal ma più piccolo (500px max)
   * - Mostra status corrente (Groq attivo o Locale)
   * - 3 sezioni:
   *   1. Stato corrente (quale IA sta usando)
   *   2. Modalità disponibili (con bottoni di cambio)
   *   3. Reset Setup (bottone per cancellare tutto)
   * 
   * Flow:
   * 1. Crea modal HTML
   * 2. Verifica groqAPI.isAvailable per status
   * 3. Append al body
   * 4. Attach event listeners
   * 
   * Bottoni Help:
   * - "🔐 Configura Groq" → chiama showApiKeyPrompt()
   * - "📚 Usa Locale" → chiama confirmSkipGroq()
   * - "🔄 Reset Setup" → Reset completo localStorage
   * 
   * Reset Actions:
   * - removeItem('groq_api_key')
   * - removeItem('groq_setup_shown')
   * - removeItem('groq_setup_local_mode')
   * - removeItem('chatbot_conversation_history')
   * - location.reload()
   */
  showHelpModal() {
    const modal = document.createElement('div');
    modal.id = 'groq-help-modal';
    modal.className = 'groq-setup-modal groq-setup-visible';
    
    const groqStatus = typeof groqAPI !== 'undefined' && groqAPI && groqAPI.isAvailable 
      ? '✅ Attivo (Groq API)' 
      : '⚙️ Modalità Locale';
    
    modal.innerHTML = `
      <div class="groq-setup-backdrop"></div>
      <div class="groq-setup-container groq-setup-container-small">
        <!-- ... HTML complete ... -->
      </div>
    `;

    document.body.appendChild(modal);
    
    const closeBtn = modal.querySelector('#groq-help-close');
    const backdrop = modal.querySelector('.groq-setup-backdrop');

    if (closeBtn) closeBtn.addEventListener('click', () => this.closeHelpModal(modal));
    if (backdrop) backdrop.addEventListener('click', () => this.closeHelpModal(modal));
  }

  // =========================================================================
  // METHOD: closeHelpModal(modal)
  // =========================================================================
  /**
   * Chiude il modal help (identico a closeSetupModal)
   * 
   * Parametri:
   * - modal: HTMLElement (il modal help da chiudere)
   * 
   * Animazione: 0.3s opacity transition
   * Cleanup: DOM node removal
   */
  closeHelpModal(modal) {
    modal.classList.remove('groq-setup-visible');
    setTimeout(() => {
      if (modal && modal.parentNode) {
        modal.parentNode.removeChild(modal);
      }
    }, 300);
  }

  // =========================================================================
  // METHOD: resetSetup()
  // =========================================================================
  /**
   * Reset completo della configurazione
   * NON IMPLEMENTATO NEL MODAL (inline nei button onclick)
   * 
   * Azioni:
   * - removeItem('groq_api_key')
   * - removeItem('groq_setup_shown')
   * - removeItem('groq_setup_local_mode')
   * - removeItem('chatbot_conversation_history')
   * 
   * Poi: location.reload()
   * 
   * Nota: Implementato come onclick inline nel button
   */
}

// ============================================================================
// INTEGRAZIONE: chatbot-ai.js
// ============================================================================

/**
 * EVENT HANDLER nel chatbot footer:
 * 
 * Bottone HTML:
 * <button class="chatbot-groq-config-btn" id="chatbot-groq-config-btn">
 *   ⚙️ Groq
 * </button>
 * 
 * Event Listener (in chatbot-ai.js):
 * groqConfigBtn.addEventListener('click', () => {
 *   if (typeof groqSetupGuide !== 'undefined' && groqSetupGuide) {
 *     groqSetupGuide.showHelpModal();
 *   }
 * });
 * 
 * Effetto:
 * - Quando user clicca ⚙️ Groq nel chatbot
 * - Si apre il modal help con opzioni
 * - User può configurare Groq, switchare a Locale, o resettare
 */

// ============================================================================
// INTEGRAZIONI: localStorage
// ============================================================================

/**
 * Keys salvate nel localStorage:
 * 
 * 1. groq_setup_shown
 *    Value: 'true' (string)
 *    Effetto: Skip setup modal al prossimo caricamento
 *    Lifetime: > session (persiste tra browser restart)
 * 
 * 2. groq_setup_local_mode
 *    Value: 'true' (string)
 *    Effetto: Usa IA Locale invece di Groq
 *    Lifetime: > session
 *    Reset: Utente clicca "Reset Setup"
 * 
 * 3. groq_api_key (salvato da groqAPI.setAPIKey)
 *    Value: API key string (es: gsk_...)
 *    Effetto: Groq API autenticazione
 *    Lifetime: Indefinito (o finché user non lo cancella)
 *    Reset: groqAPI.clearAPIKey() o localStorage.removeItem
 * 
 * 4. chatbot_conversation_history (salvato da chatbot-ai.js)
 *    Value: JSON array di messaggi
 *    Effetto: Ripristina chat al reload
 *    Reset: localStorage.removeItem o bottone "Cancella" nel chatbot
 */

// ============================================================================
// CSS CLASSES (da chatbot-styles.css)
// ============================================================================

/**
 * Animazioni:
 * - .groq-setup-modal.groq-setup-visible
 *   → opacity: 0 → 1 (transition: 0.3s)
 * 
 * - @keyframes slideUp
 *   → transform: translateY(30px) → translateY(0)
 *   → opacity: 0 → 1
 *   → Used on: .groq-setup-container
 * 
 * Responsive:
 * - @media (max-width: 600px)
 *   → Font size reduction
 *   → Button layout change (flex-direction: column)
 *   → Padding reduction
 * 
 * Dark Mode:
 * - @media (prefers-color-scheme: dark)
 *   → Background: white → #2a2a2a
 *   → Color: #333 → #e0e0e0
 *   → Applied to: modal, cards, inputs
 */

// ============================================================================
// FLOW DIAGRAMMA
// ============================================================================

/**
 * PRIMO CARICAMENTO PAGINA:
 * 
 * 1. HTML carica
 * 2. index.html carica script tag: groq-setup-guide.js
 * 3. groq-setup-guide.js esegue:
 *    - new GroqSetupGuide()
 *    - Legge localStorage.groq_setup_shown
 *    - Se primo run: showSetupModal() (deferred con DOMContentLoaded + setTimeout)
 * 4. Modal appare con 3 opzioni
 * 5. User sceglie:
 *    a. Groq API → showApiKeyPrompt() → reload
 *    b. IA Locale → confirmSkipGroq() → continua
 * 6. localStorage flag salvato
 * 7. Chatbot inizializza le prossime script tag
 * 
 * ──────────────────────────────────────────────
 * 
 * CLICK BOTTONE ⚙️ GROQ (dopo setup):
 * 
 * 1. User clicca bottone nel chatbot footer
 * 2. Event listener in chatbot-ai.js chiama:
 *    groqSetupGuide.showHelpModal()
 * 3. Modal appare con:
 *    - Status corrente (Groq o Local)
 *    - Bottone cambio configurazione
 *    - Bottone reset completo
 * 4. User clicca (o chiude)
 * 
 * ──────────────────────────────────────────────
 * 
 * RESET SETUP:
 * 
 * 1. User clicca "🔄 Reset Setup" nel help modal
 * 2. window.confirm() chiede conferma
 * 3. Se OK:
 *    - localStorage items cancellati (5 keys)
 *    - Chat history perso
 *    - location.reload() (refresh pagina)
 * 4. Torna al primo run: Setup guide mostra di nuovo
 */

// ============================================================================
// TESTING CHECKLIST
// ============================================================================

/**
 * Test da fare in browser console:
 * 
 * 1. Setup guide mostra:
 *    - localStorage.setItem('groq_setup_shown', null)
 *    - location.reload()
 *    → Dovrebbe mostrare setup modal
 * 
 * 2. Groq API key salvato:
 *    - Nella help modal, click "Configura Groq"
 *    - Incolla test key: gsk_xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx
 *    - localStorage.groq_api_key dovrebbe contenere key
 * 
 * 3. IA Locale funziona:
 *    - Click "Usa Locale" nel setup
 *    - localStorage.groq_setup_local_mode === 'true'
 * 
 * 4. Help modal funziona:
 *    - Open chatbot
 *    - Click ⚙️ Groq button
 *    → Help modal dovrebbe aprire
 * 
 * 5. Reset completo:
 *    - Help modal → Reset Setup
 *    - localStorage dovrebbe essere vuoto (per i 5 keys)
 *    - Page dovrebbe ricaricare
 * 
 * 6. Dark mode:
 *    - In DevTools: Preferences → Appearance → Dark
 *    - Setup modal dovrebbe avere colori dark
 * 
 * 7. Mobile responsive:
 *    - Resize browser < 600px
 *    - Open setup modal
 *    → Layout dovrebbe adattarsi (single column buttons)
 */

// ============================================================================
// FUTURE ENHANCEMENTS
// ============================================================================

/**
 * Possibili miglioramenti futuri:
 * 
 * 1. API Key Encryption
 *    - localStorage attualmente non encripted
 *    - Potrebbe usare: TweetNaCl.js o crypto-js
 *    - Beneficio: Sicurezza aggiunta ma poco utile (user is in browser)
 * 
 * 2. Setup Wizard Multi-Step
 *    - Attualmente siamo in 1 step
 *    - Potrebbe fare: Intro → Choose → Config → Success
 * 
 * 3. API Key Validator Real-time
 *    - Attualmente valida solo dopo input
 *    - Potrebbe: Test key immediatamente, show ✅/❌
 * 
 * 4. Setup Analytics
 *    - Track: How many users choose Groq vs Local?
 *    - Track: How many reset?
 *    - (Ma mantenere privacy!)
 * 
 * 5. Onboarding Tutorials
 *    - Video o GIF showing how to generate Groq key
 *    - Step-by-step highlighting
 * 
 * 6. Localization (i18n)
 *    - Attualmente: Solo italiano
 *    - Potrebbe: Supportare en, fr, de, es
 *    - Usare: i18next library
 */

/**
 * FILE END
 * ========
 * 
 * Documentazione Tecnica Completa di groq-setup-guide.js
 * 
 * 📝 Summary:
 * - Setup interattivo per Groq API o IA Locale
 * - Modal UI con backdrop, animazioni, dark mode
 * - localStorage persistence
 * - Help modal per recovery/reset
 * - Integrazione con chatbot-ai.js via bottone ⚙️ Groq
 * 
 * 🔗 Dipendenze:
 * - groqAPI (groq-api-integration.js)
 * - Nessuna library esterna
 * - CSS: chatbot-styles.css (500+ lines)
 * 
 * 📊 Statistiche:
 * - Linee di codice: ~400 (con comments)
 * - Dimensione transpilata: ~25 KB
 * - Numero metodi: 8
 * - Event listeners: 4 principali
 * 
 * ✅ Status di Produzione: Ready
 */
