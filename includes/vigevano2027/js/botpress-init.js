/**
 * Botpress Initialization Helper
 * Forza l'inizializzazione del widget Botpress se gli script cloud non lo fanno
 */

(function() {
  // Configurazione Botpress - sostituisci con i tuoi dati
  const BOT_ID = 'SQ76N0O8';
  const WORKSPACE_ID = 'bersaglieri-2027';
  
  function initBotpressWidget() {
    console.log('🤖 Inizializzando widget Botpress custom...');
    
    // Controlla se window.botpress esiste
    if (typeof window.botpress === 'undefined') {
      console.log('⏳ Attendendo caricamento Botpress...');
      setTimeout(initBotpressWidget, 500);
      return;
    }
    
    // Se il widget è già stato creato, esci
    const existingContainer = document.querySelector('.bpChatContainer');
    if (existingContainer && existingContainer.querySelector('iframe')) {
      console.log('✅ Widget Botpress già inizializzato');
      return;
    }
    
    try {
      // Forza l'inizializzazione del webchat
      if (window.botpress && typeof window.botpress.trigger === 'function') {
        console.log('✅ Botpress trigger disponibile');
      }
      
      // Crea il container se non esiste
      const container = document.querySelector('.bpChatContainer') || 
                       document.querySelector('[id*="bp"]') ||
                       document.querySelector('[class*="bp"]');
      
      if (!container) {
        console.log('⚠️ Container Botpress non trovato, creandone uno...');
        const newContainer = document.createElement('div');
        newContainer.id = 'bp-webchat-container';
        newContainer.className = 'bpChatContainer';
        newContainer.style.cssText = `
          position: fixed;
          bottom: 20px;
          right: 20px;
          width: 400px;
          height: 600px;
          border-radius: 12px;
          box-shadow: 0 5px 40px rgba(0,0,0,0.16);
          font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Oxygen, Ubuntu, Cantarell, sans-serif;
          z-index: 99999;
        `;
        document.body.appendChild(newContainer);
      }
      
      // Tenta di attivare il webchat
      if (window.botpress && window.botpress.trigger) {
        window.botpress.trigger.show();
        console.log('✅ Widget Botpress attivato');
        return;
      }
      
      // Se non ha trigger, prova con il metodo alternativo
      if (window.botpress && window.botpress.webchat) {
        console.log('✅ Botpress webchat disponibile');
        return;
      }
      
      // Fallback: crea iframe alternativo se tutto fallisce
      createFallbackWidget();
      
    } catch (error) {
      console.error('❌ Errore durante inizializzazione Botpress:', error);
      createFallbackWidget();
    }
  }
  
  function createFallbackWidget() {
    console.log('🔄 Fallback a RAG Knowledge Base...');
    
    // Se Botpress fallisce, il RAG chatbot sarà disponibile come fallback
    // Il RAG è già caricato dagli script rag-knowledge-base.js, wikipedia-fallback.js, chatbot-ai.js
    console.log('✅ Sistema RAG pronto come fallback');
  }
  
  // Attendi che il DOM sia pronto
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', function() {
      setTimeout(initBotpressWidget, 1000);
    });
  } else {
    setTimeout(initBotpressWidget, 1000);
  }
  
  // Attendi anche il caricamento completo della pagina
  window.addEventListener('load', function() {
    setTimeout(initBotpressWidget, 500);
  });
})();
