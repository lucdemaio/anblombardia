/**
 * RAG Query Expander Integration Examples
 * Shows how to integrate with existing chatbot-ai.js
 * 
 * Three approaches:
 * 1. Backend API (Express server)
 * 2. Client-side Node.js (bundled)
 * 3. Hybrid approach
 */

// ========== APPROACH 1: Backend API (RECOMMENDED) ==========

/**
 * Integration with Express API Server
 * Use this when you have a backend server running
 * 
 * Prerequisites:
 * - npm install in backend/
 * - npm start to run Express server
 * - Server listening on localhost:3000
 */

class AIBersaglieriChatbotWithRAGExpander {
  constructor() {
    this.RAG_API_URL = 'http://localhost:3000/api/rag/expand-query';
    this.RAG_STATS_URL = 'http://localhost:3000/api/rag/stats';
    this.useRAGExpander = true; // Toggle expansion on/off
    this.enableLogging = true;
  }

  /**
   * Generate response using RAG expander + knowledge base
   * FLOW: User Query → Expand Query → Search Knowledge Base → Return Answer
   */
  async generateResponse(userQuestion) {
    try {
      // STEP 1: Expand query with FAQ matching (backend)
      let expandedQuery = userQuestion;
      let faqMatch = null;

      if (this.useRAGExpander) {
        const expandResponse = await this.expandQueryViaAPI(userQuestion);
        
        if (expandResponse && expandResponse.success) {
          expandedQuery = expandResponse.normalized;
          faqMatch = expandResponse.matchedFAQ;
          
          this.log(`📍 Query expanded (confidence: ${(expandResponse.confidence * 100).toFixed(1)}%)`);
        }
      }

      // STEP 2: Show typing indicator
      this.renderTypingIndicator();

      // STEP 3: Search knowledge base with expanded query
      const ragResult = window.RAGKnowledgeBase.findAnswer(expandedQuery);

      // STEP 4: Render response with metadata
      this.renderBotMessage(ragResult.answer, {
        confidence: ragResult.confidence,
        faqMatch: faqMatch,
        expandedQuery: expandedQuery !== userQuestion ? expandedQuery : null
      });

      // STEP 5: Log conversation (optional)
      this.logConversationMetrics(userQuestion, expandedQuery, ragResult, faqMatch);

    } catch (error) {
      this.log(`❌ Error in generateResponse: ${error.message}`);
      
      // Fallback to direct search if expansion fails
      this.renderBotMessage(
        "Scusa, ho avuto un problema nel processare la tua domanda. Riprovo...",
        { error: true }
      );

      // Retry with direct search
      const ragResult = window.RAGKnowledgeBase.findAnswer(userQuestion);
      this.renderBotMessage(ragResult.answer);
    }
  }

  /**
   * Call backend API to expand query
   */
  async expandQueryViaAPI(userQuestion) {
    try {
      const response = await fetch(this.RAG_API_URL, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({ query: userQuestion })
      });

      if (!response.ok) {
        throw new Error(`API error: ${response.status}`);
      }

      return await response.json();

    } catch (error) {
      this.log(`⚠️  API call failed: ${error.message} - Using fallback`);
      return null;
    }
  }

  /**
   * Batch expand multiple queries (useful for pre-processing)
   */
  async batchExpandQueries(queries) {
    try {
      const response = await fetch('http://localhost:3000/api/rag/batch-expand', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ queries: queries })
      });

      if (!response.ok) throw new Error(`API error: ${response.status}`);
      return await response.json();

    } catch (error) {
      this.log(`❌ Batch expansion failed: ${error.message}`);
      return null;
    }
  }

  /**
   * Get RAG system statistics
   */
  async getRagStats() {
    try {
      const response = await fetch(this.RAG_STATS_URL);
      if (!response.ok) throw new Error(`API error: ${response.status}`);
      return await response.json();
    } catch (error) {
      this.log(`⚠️  Failed to fetch stats: ${error.message}`);
      return null;
    }
  }

  /**
   * Render bot message with FAQ metadata
   */
  renderBotMessage(answer, metadata = {}) {
    const message = {
      text: answer,
      timestamp: new Date().toISOString(),
      metadata: {
        confidence: metadata.confidence || 0,
        faqMatch: metadata.faqMatch || null,
        expandedQuery: metadata.expandedQuery || null,
        error: metadata.error || false
      }
    };

    // Render with visual indicators
    const html = `
      <div class="message-bubble bot-message">
        <div class="message-content">${this.escapeHtml(answer)}</div>
        ${metadata.confidence ? `<div class="message-confidence">Confidence: ${(metadata.confidence * 100).toFixed(0)}%</div>` : ''}
        ${metadata.faqMatch ? `<div class="message-faq-match">📌 FAQ: ${metadata.faqMatch.categoria}</div>` : ''}
      </div>
    `;

    // Append to messages container
    const messagesContainer = document.querySelector('.chatbot-messages');
    if (messagesContainer) {
      messagesContainer.innerHTML += html;
      messagesContainer.scrollTop = messagesContainer.scrollHeight;
    }
  }

  /**
   * Log conversation metrics for analysis
   */
  logConversationMetrics(originalQuery, expandedQuery, ragResult, faqMatch) {
    if (!window.conversationMetrics) {
      window.conversationMetrics = [];
    }

    window.conversationMetrics.push({
      timestamp: new Date().toISOString(),
      originalQuery: originalQuery,
      expandedQuery: expandedQuery,
      expanded: expandedQuery !== originalQuery,
      ragConfidence: ragResult.confidence,
      faqMatched: faqMatch ? faqMatch.categoria : null,
      found: ragResult.found
    });

    this.log(`📊 Logged conversation metrics (total: ${window.conversationMetrics.length})`);
  }

  /**
   * Export metrics for analysis
   */
  getConversationMetrics() {
    return window.conversationMetrics || [];
  }

  /**
   * Utility: HTML escape
   */
  escapeHtml(text) {
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
  }

  /**
   * Utility: Logging
   */
  log(message) {
    console.log(`[RAGChatbot] ${message}`);
  }

  /**
   * Utility: Render typing indicator
   */
  renderTypingIndicator() {
    const messagesContainer = document.querySelector('.chatbot-messages');
    if (messagesContainer) {
      messagesContainer.innerHTML += `
        <div class="message-bubble bot-message">
          <div class="typing-indicator">
            <span></span><span></span><span></span>
          </div>
        </div>
      `;
      messagesContainer.scrollTop = messagesContainer.scrollHeight;
    }
  }
}

// ========== APPROACH 2: Client-Side Integration ==========

/**
 * If you want to bundle RAG expander with client code
 * Use this when backend isn't available
 * 
 * Note: Requires RAGQueryExpander to be bundled with webpack/browserify
 * Or run Node.js locally for development
 */

class AIBersaglieriChatbotClientSide {
  constructor() {
    // This would require bundling rag-query-expander.js for browser
    // For now, just use the local RAG knowledge base
    this.useLocalExpander = false; // Toggle if available
  }

  async generateResponse(userQuestion) {
    try {
      let expandedQuery = userQuestion;

      // If expander is available client-side
      if (this.useLocalExpander && window.RAGQueryExpander) {
        const expandResult = window.RAGQueryExpander.expandQuery(userQuestion);
        expandedQuery = expandResult.expanded 
          ? expandResult.normalized 
          : expandResult.original;

        console.log(`Expanded: ${expandResult.expanded} (${(expandResult.confidence * 100).toFixed(1)}%)`);
      }

      // Search knowledge base
      const ragResult = window.RAGKnowledgeBase.findAnswer(expandedQuery);
      
      // Render response
      this.renderMessage(ragResult.answer);

    } catch (error) {
      console.error('Error:', error);
      this.renderMessage('Scusa, ho avuto un problema nel rispondere.');
    }
  }

  renderMessage(answer) {
    // Implementation here
    console.log('Message:', answer);
  }
}

// ========== APPROACH 3: Hybrid (BEST OF BOTH) ==========

/**
 * Best approach: Try backend first, fallback to client-side
 * Combines reliability of frontend with intelligence of backend
 */

class AIBersaglieriChatbotHybrid {
  constructor() {
    this.backendAvailable = true;
    this.RAG_API_URL = 'http://localhost:3000/api/rag/expand-query';
    
    // Check backend availability on init
    this.checkBackendHealth();
  }

  async checkBackendHealth() {
    try {
      const response = await fetch('http://localhost:3000/health', { 
        timeout: 2000 
      });
      this.backendAvailable = response.ok;
      console.log(`Backend available: ${this.backendAvailable}`);
    } catch (error) {
      this.backendAvailable = false;
      console.log('Backend unavailable, using client-side only');
    }
  }

  async generateResponse(userQuestion) {
    let expandedQuery = userQuestion;

    if (this.backendAvailable) {
      // Try backend expansion
      try {
        const result = await this.expandViaBackend(userQuestion);
        expandedQuery = result.normalized;
      } catch (error) {
        console.warn('Backend expansion failed, using direct search');
      }
    }

    // Search knowledge base with expanded query
    const ragResult = window.RAGKnowledgeBase.findAnswer(expandedQuery);
    return ragResult.answer;
  }

  async expandViaBackend(query) {
    const response = await fetch(this.RAG_API_URL, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ query: query })
    });

    if (!response.ok) throw new Error('Backend expansion failed');
    return await response.json();
  }
}

// ========== EXAMPLE USAGE ==========

// On page load:
document.addEventListener('DOMContentLoaded', () => {
  // Use this approach:
  window.bersaglieriChatbot = new AIBersaglieriChatbotWithRAGExpander();
  
  // Or hybrid:
  // window.bersaglieriChatbot = new AIBersaglieriChatbotHybrid();

  console.log('🤖 Chatbot initialized with RAG Query Expander');
});

// Export for testing
if (typeof module !== 'undefined' && module.exports) {
  module.exports = {
    AIBersaglieriChatbotWithRAGExpander,
    AIBersaglieriChatbotClientSide,
    AIBersaglieriChatbotHybrid
  };
}
