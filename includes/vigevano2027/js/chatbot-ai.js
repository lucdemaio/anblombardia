/**
 * Chatbot AI - Sistema conversazionale RAG
 * Integra il Knowledge Base per risposte intelligenti
 */

class AIBersaglieriChatbot {
  constructor() {
    this.isOpen = false;
    this.messages = [];
    this.maxMessages = 50;
    this.conversationHistory = [];
    this.wikipediaFallback = null;
    this.lowConfidenceThreshold = 0.40; // Usa Wikipedia se confidence < 40%
    
    console.log("🤖 Inizializzazione Chatbot AI...");
    
    // Aspetta il caricamento del KB
    if (typeof RAGKnowledgeBase !== 'undefined') {
      this.init();
    } else {
      console.warn("⏳ In attesa del Knowledge Base...");
      setTimeout(() => this.init(), 1000);
    }
  }

  init() {
    if (typeof RAGKnowledgeBase === 'undefined') {
      console.error("❌ Knowledge Base non caricato!");
      return;
    }

    // Inizializza Wikipedia Fallback
    if (typeof WikipediaFallback !== 'undefined') {
      this.wikipediaFallback = new WikipediaFallback();
      this.wikipediaFallback.enableLogging = true;
      console.log("✅ Wikipedia Fallback disponibile");
    } else {
      console.warn("⚠️  Wikipedia Fallback non caricato - continuo senza fallback");
    }

    console.log("✅ Knowledge Base disponibile, inizializzo chatbot...");
    this.createChatbotUI();
    this.attachEventListeners();
    this.addWelcomeMessage();
  }

  createChatbotUI() {
    // Container principale
    const chatbotContainer = document.createElement('div');
    chatbotContainer.id = 'ai-chatbot-container';
    chatbotContainer.className = 'chatbot-container';
    
    chatbotContainer.innerHTML = `
      <!-- Bottone di apertura/chiusura -->
      <div class="chatbot-toggle" id="chatbotToggle" role="button" aria-label="Apri chatbot">
        <div class="chatbot-icon">
          <span class="robot-emoji">🤖</span>
        </div>
        <div class="notification-badge" id="notificationBadge" style="display: none;">1</div>
      </div>

      <!-- Finestra del chatbot -->
      <div class="chatbot-window" id="chatbotWindow">
        <!-- Header -->
        <div class="chatbot-header">
          <div class="header-content">
            <h3>🎖️ Bersaglieri AI</h3>
            <p>Assistente Raduno 2027</p>
          </div>
          <button class="close-btn" id="closeChatbot" aria-label="Chiudi chatbot">×</button>
        </div>

        <!-- Messages Area -->
        <div class="chatbot-messages" id="chatbotMessages">
          <!-- I messaggi verranno aggiunti qui -->
        </div>

        <!-- Input Area -->
        <div class="chatbot-input-area">
          <form id="chatbotForm" class="chatbot-form">
            <input 
              type="text" 
              id="chatbotInput" 
              class="chatbot-input" 
              placeholder="Fai una domanda sul Raduno 2027..." 
              autocomplete="off"
            >
            <button type="submit" class="send-btn" aria-label="Invia messaggio">
              <span>➤</span>
            </button>
          </form>
        </div>

        <!-- Suggerimenti rapidi -->
        <div class="chatbot-suggestions" id="chatbotSuggestions">
          <button class="suggestion-btn" data-question="Quando si svolge il raduno?">📅 Data</button>
          <button class="suggestion-btn" data-question="Dove si svolge il raduno?">📍 Luogo</button>
          <button class="suggestion-btn" data-question="Come partecipare?">🎯 Partecipa</button>
          <button class="suggestion-btn" data-question="Chi contatto?">📧 Contatti</button>
        </div>
      </div>
    `;

    document.body.appendChild(chatbotContainer);
  }

  attachEventListeners() {
    const toggle = document.getElementById('chatbotToggle');
    const closeBtn = document.getElementById('closeChatbot');
    const form = document.getElementById('chatbotForm');
    const input = document.getElementById('chatbotInput');
    const suggestions = document.querySelectorAll('.suggestion-btn');

    // Apri/chiudi chatbot
    toggle.addEventListener('click', () => this.toggleChatbot());
    closeBtn.addEventListener('click', () => this.closeChatbot());

    // Invia messaggio
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const question = input.value.trim();
      if (question) {
        this.sendMessage(question);
        input.value = '';
      }
    });

    // Suggerimenti rapidi
    suggestions.forEach(btn => {
      btn.addEventListener('click', () => {
        const question = btn.getAttribute('data-question');
        this.sendMessage(question);
        input.focus();
      });
    });

    // Focus input quando si apre
    toggle.addEventListener('click', () => {
      setTimeout(() => input.focus(), 300);
    });
  }

  toggleChatbot() {
    const window = document.getElementById('chatbotWindow');
    const toggle = document.getElementById('chatbotToggle');
    
    this.isOpen = !this.isOpen;
    
    if (this.isOpen) {
      window.classList.add('open');
      toggle.classList.add('open');
      this.removeBadge();
    } else {
      window.classList.remove('open');
      toggle.classList.remove('open');
    }
  }

  closeChatbot() {
    const window = document.getElementById('chatbotWindow');
    const toggle = document.getElementById('chatbotToggle');
    
    this.isOpen = false;
    window.classList.remove('open');
    toggle.classList.remove('open');
  }

  addWelcomeMessage() {
    const msg = {
      type: 'bot',
      text: "Ciao! 🎖️ Sono l'assistente AI del Raduno Nazionale Bersaglieri 2027. Puoi chiedermi tutto sul raduno, i simboli bersagliereski, il programma e come partecipare. Come posso aiutarti?",
      timestamp: new Date()
    };
    
    this.messages.push(msg);
    this.renderMessage(msg);
  }

  sendMessage(userQuestion) {
    // Aggiungi messaggio utente
    const userMsg = {
      type: 'user',
      text: userQuestion,
      timestamp: new Date()
    };

    this.messages.push(userMsg);
    this.renderMessage(userMsg);

    // Aggiungi ai conversation history
    this.conversationHistory.push({
      role: 'user',
      content: userQuestion,
      timestamp: new Date()
    });

    // Mostra indicatore di typing
    this.showTypingIndicator();

    // Simula delay di processing
    setTimeout(() => {
      this.generateResponse(userQuestion);
    }, 600);
  }

  generateResponse(userQuestion) {
    // Rimuovi typing indicator
    const typing = document.querySelector('.typing-indicator');
    if (typing) typing.remove();

    // STEP 1: Prova il Knowledge Base RAG
    const ragResult = RAGKnowledgeBase.findAnswer(userQuestion);

    // STEP 2: Se la fiducia è bassa, prova Wikipedia (asincrono)
    if (ragResult.confidence < this.lowConfidenceThreshold && this.wikipediaFallback) {
      this.renderRAGResponseWithWikipediaFallback(userQuestion, ragResult);
    } else {
      // Usa direttamente il risultato RAG
      this.renderBotResponse(ragResult, userQuestion);
    }
  }

  /**
   * Renderizza risposta RAG e cerca Wikipedia in background se fiducia bassa
   */
  renderRAGResponseWithWikipediaFallback(userQuestion, ragResult) {
    // Mostra subito la risposta RAG (o "non trovato")
    this.renderBotResponse(ragResult, userQuestion);

    // Cerca Wikipedia in background
    this.wikipediaFallback.search(userQuestion).then(wikiResult => {
      if (wikiResult.found && wikiResult.confidence > ragResult.confidence) {
        // La risposta Wikipedia è migliore, suggerisci all'utente
        const suggestion = `📚 <strong>Informazioni da Wikipedia:</strong>\n\n<strong>${wikiResult.title}</strong>\n\n${wikiResult.answer}\n\n<a href="${wikiResult.url}" target="_blank">Leggi l'articolo completo →</a>`;
        
        const botMsg = {
          type: 'bot',
          text: suggestion,
          confidence: wikiResult.confidence,
          source: 'wikipedia',
          timestamp: new Date()
        };

        this.messages.push(botMsg);
        this.renderMessage(botMsg);
      }
    }).catch(error => {
      console.warn('Errore nel fallback Wikipedia:', error);
    });
  }

  /**
   * Renderizza una singola risposta bot
   */
  renderBotResponse(result, userQuestion) {
    const botMsg = {
      type: 'bot',
      text: result.answer,
      confidence: result.confidence,
      found: result.found,
      source: result.category || 'rag',
      timestamp: new Date()
    };

    this.messages.push(botMsg);
    this.renderMessage(botMsg);

    // Aggiungi alla history
    this.conversationHistory.push({
      role: 'assistant',
      content: result.answer,
      source: result.found ? 'rag' : 'fallback',
      confidence: result.confidence,
      timestamp: new Date()
    });

    // Gestisci limite messaggi
    if (this.messages.length > this.maxMessages) {
      this.messages = this.messages.slice(-this.maxMessages);
      this.rebuildMessagesUI();
    }

    // Se il chatbot non era aperto, mostra notifica
    if (!this.isOpen) {
      this.showBadge();
    }
  }

  renderMessage(msg) {
    const messagesDiv = document.getElementById('chatbotMessages');
    
    const msgElement = document.createElement('div');
    msgElement.className = `message ${msg.type}-message`;

    let content = '';

    if (msg.type === 'bot') {
      content = `
        <div class="message-content">
          <div class="message-avatar">🤖</div>
          <div class="message-bubble">
            ${this.escapeHtml(msg.text)}
            ${msg.confidence ? `<div class="confidence-indicator" title="Confidenza: ${(msg.confidence * 100).toFixed(0)}%"></div>` : ''}
          </div>
        </div>
      `;
    } else {
      content = `
        <div class="message-content">
          <div class="message-bubble">
            ${this.escapeHtml(msg.text)}
          </div>
          <div class="message-avatar">👤</div>
        </div>
      `;
    }

    msgElement.innerHTML = content;
    messagesDiv.appendChild(msgElement);

    // Scroll in fondo
    messagesDiv.scrollTop = messagesDiv.scrollHeight;
  }

  showTypingIndicator() {
    const messagesDiv = document.getElementById('chatbotMessages');
    
    const typing = document.createElement('div');
    typing.className = 'typing-indicator';
    typing.innerHTML = '<span></span><span></span><span></span>';
    
    messagesDiv.appendChild(typing);
    messagesDiv.scrollTop = messagesDiv.scrollHeight;
  }

  rebuildMessagesUI() {
    const messagesDiv = document.getElementById('chatbotMessages');
    messagesDiv.innerHTML = '';
    this.messages.forEach(msg => this.renderMessage(msg));
  }

  showBadge() {
    const badge = document.getElementById('notificationBadge');
    badge.style.display = 'flex';
  }

  removeBadge() {
    const badge = document.getElementById('notificationBadge');
    badge.style.display = 'none';
  }

  escapeHtml(text) {
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
  }

  // Metodo per aggiungere nuove domande al KB
  addKnowledgeEntry(category, entry) {
    if (typeof RAGKnowledgeBase !== 'undefined') {
      RAGKnowledgeBase.addEntry(category, entry);
      console.log("✅ Knowledge Base aggiornato");
    }
  }

  // Ottieni cronologia conversazione
  getConversationHistory() {
    return this.conversationHistory;
  }
}

// Inizializza il chatbot quando il DOM è pronto
document.addEventListener('DOMContentLoaded', () => {
  window.bersaglieriChatbot = new AIBersaglieriChatbot();
  console.log("✅ Chatbot AI inizializzato");
});

console.log("✅ Script Chatbot AI caricato");
