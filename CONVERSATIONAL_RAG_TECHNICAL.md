## 🎯 SYSTEM CONVERSATIONAL RAG - Technical Documentation

### Overview
The **Conversational RAG System** is a hybrid architecture that combines precise data retrieval with fluent, conversational AI responses. It represents the final evolution of the ANB Lombardia chatbot system.

### Architecture

```
User Query
    ↓
AIAssistant.sendMessage()
    ↓
AIAssistant.getAIResponse()
    ├─ PRIORITY 0: RAG V3 Retrieval (Official Data)
    │   ├─ Search in: 23 fanfare, 167 sezioni, 113+ events
    │   ├─ If found → Return exact data (confidence 1.0, temp=0)
    │   └─ If not found → Continue to next priority
    │
    ├─ PRIORITY 0.5: Conversational RAG
    │   ├─ processQuery(userMessage)
    │   │   ├─ RAG retrieval (again, with context)
    │   │   ├─ Build adaptive prompt
    │   │   ├─ Try Ollama (if available)
    │   │   ├─ Fallback to Groq API
    │   │   └─ Return fluent response
    │   │
    │   └─ Response type:
    │       ├─ If RAG found: "Sulla base dei nostri dati..."
    │       ├─ If RAG not found: "In generale, i bersaglieri..."
    │       └─ Always: "Hai altre domande?"
    │
    ├─ PRIORITY 1: Knowledge System (chatbotKnowledge)
    ├─ PRIORITY 2: Groq API (Fallback)
    └─ PRIORITY 3-4: Fallback responses

Response → UI Chat
```

### Key Classes

#### ConversationalRAG
**File:** `js/conversational-rag.js`

**Constructor:**
```javascript
new ConversationalRAG(ragSystem, ollamaAI, groqAPI)
```

**Parameters:**
- `ragSystem`: ANBRAGSystemV3 instance
- `ollamaAI`: OllamaAI instance (optional)
- `groqAPI`: GroqAPI instance (for fallback)

**Key Methods:**

1. **processQuery(userMessage)** - Main entry point
   - Adds message to history
   - Calls RAG retrieval
   - Builds adaptive prompt
   - Attempts Ollama first
   - Falls back to Groq if needed
   - Returns: `{ text, ragFound, confidenceLevel, aiSource }`

2. **buildPrompt(userMessage, ragResult)** - Constructs AI prompt
   - If RAG found: "Based on these official data..."
   - If not found: "Please respond generally about..."
   - Includes context data directly in prompt

3. **getSystemPrompt(ragResult)** - Adaptive system prompt
   - Returns contextual instructions for AI
   - Emphasizes accuracy when RAG data available
   - Includes ANB domain knowledge

4. **addToHistory(role, content)** - Conversation memory
   - Maintains up to 10 messages for context
   - Enables multi-turn conversations
   - Respects token limits

#### OllamaAI
**File:** `js/ollama-integration.js`

**Key Properties:**
- `endpoint`: "http://127.0.0.1:11434"
- `model`: "mistral" (default), can be "llama2", "neural-chat"
- `isAvailable`: Boolean, auto-detected on init
- `temperature`: 0.2 (default, low for accuracy)
- `maxTokens`: 512 (default)

**Key Methods:**

1. **checkAvailability()** - Async
   - Pings Ollama endpoint
   - Sets `isAvailable` accordingly
   - Called automatically on init

2. **generateResponse(prompt, systemPrompt, options)** - Async
   - Sends request to Ollama
   - Supports model, temperature, maxTokens override
   - Returns: `{ text, model, tokens, duration }`
   - Falls back to null if timeout/error

#### ANB_SYSTEM_PROMPT
**File:** `js/anb-system-prompt.js`

Contains detailed system instructions for conversational AI:
- **Identity:** ANALFEO (Assistente Nazionale Amichevole Lombardi Fanfare E Organizzazione)
- **Knowledge domains:** 23 fanfare, 167 sezioni, 113+ events, 6 reggimenti
- **Response rules:** Accuracy, tone, error handling
- **Emoji usage:** 🎺 fanfare, 🎖️ history, 📍 provinces
- **Emergency contacts:** Email fallback

### Data Flow Example

**User:** "Parlami della fanfara di Lecco"

```javascript
// Step 1: sendMessage() called
// Step 2: getAIResponse() starts
// Step 3: RAG V3 retrieval
retrievalResult = window.ragSystemV3.retrieve("Parlami della fanfara di Lecco")
// ✅ Found: { 
//   found: true, 
//   confidence: 1.0,
//   data: { nome: "Lecco", sezione: "Lecco", provincia: "Lecco", ... }
// }

// Step 4: Formatted response returned
return window.ragSystemV3.generateResponse(userMessage, retrievalResult)
// "La Fanfara di Lecco 🎺 è la sezione musicale di Lecco con X musicisti... Contatti: ..."

// Result: User sees exact data (confidence 100%, no AI needed)
```

**User:** "Raccontami la storia dei bersaglieri"

```javascript
// Step 1: sendMessage() called
// Step 2: getAIResponse() starts
// Step 3: RAG V3 retrieval
retrievalResult = window.ragSystemV3.retrieve("Raccontami la storia dei bersaglieri")
// ⚠️ Not found precisely (too general)
// confidence: 0.3

// Step 4: NOT returned by RAG, continue...
// Step 5: ConversationalRAG.processQuery() called
conversationalResult = await window.conversationalRAG.processQuery(userMessage)

// Step 5a: Build prompt with system context
prompt = "Rispondi in modo amichevole e informativo... [RAG context se disponibile]"

// Step 5b: Try Ollama (if available)
if (window.ollamaAI?.isAvailable) {
  // Ollama available → use local AI
  response = await window.ollamaAI.generateResponse(prompt, systemPrompt)
  // "I Bersaglieri sono una tradizione militare italiana dal 1836... [fluent narrative]"
  return response.text
}

// OR Step 5c: Fallback to Groq
response = await groqAPI.sendMessage([...history], systemPrompt)
// Same fluent response from cloud API

// Result: User sees natural, conversational response about history
```

### Integration Points

#### In chatbot-ai.js

1. **Constructor initialization (lines 25-37):**
   ```javascript
   // Automatically loads ANB_SYSTEM_PROMPT when script loads
   this.systemPrompt = this.getSystemPrompt();
   ```

2. **initializeChatbot() method (lines 96-130):**
   ```javascript
   // Initialize Ollama
   if (typeof OllamaAI !== 'undefined' && !window.ollamaAI) {
     window.ollamaAI = new OllamaAI();
   }
   
   // Initialize ConversationalRAG
   if (typeof ConversationalRAG !== 'undefined' && !window.conversationalRAG) {
     window.conversationalRAG = new ConversationalRAG(
       window.ragSystemV3,
       window.ollamaAI,
       typeof groqAPI !== 'undefined' ? groqAPI : null
     );
   }
   ```

3. **getAIResponse() method (lines 365-375):**
   ```javascript
   // PRIORITY 0.5: Conversational RAG
   if (typeof ConversationalRAG !== 'undefined' && window.conversationalRAG) {
     const conversationalResult = await window.conversationalRAG.processQuery(userMessage);
     if (conversationalResult?.text) {
       return conversationalResult.text;
     }
   }
   ```

#### In index.html

Script loading order (critical):
1. `anb-kb-loader.js` - Load KB first
2. `anb-rag-system.js` - Old system (compat)
3. `anb-rag-system-v3-completo.js` - **V3 (primary)**
4. `anb-rag-diagnostic.js` - Diagnostics
5. `ollama-integration.js` - **Ollama support** (NEW)
6. `anb-system-prompt.js` - **System context** (NEW)
7. `conversational-rag.js` - **Conversational logic** (NEW)
8. `chatbot-ai-advanced.js` - Advanced features
9. `chatbot-ai.js` - Main chatbot (uses all above)

---

### Configuration

#### Ollama Configuration
Default configuration in `ollama-integration.js`:

```javascript
this.endpoint = 'http://127.0.0.1:11434';
this.model = 'mistral';  // or 'llama2', 'neural-chat'
this.temperature = 0.2;  // Low = deterministic, High = creative
this.maxTokens = 512;
this.timeout = 20000;  // 20 seconds before timeout
```

User can override at runtime:
```javascript
window.ollamaAI.model = 'llama2';
window.ollamaAI.temperature = 0.5;
window.ollamaAI.maxTokens = 1024;
```

#### System Prompt Customization
Edit `js/anb-system-prompt.js`:
- `ANB_SYSTEM_PROMPT` - Main context
- `ANB_SAFETY_GUIDELINES` - Accuracy rules
- Change emoji, tone, knowledge domains, emergency contacts

---

### Error Handling

**Ollama unavailable:**
```
→ System logs warning
→ Falls back to Groq API
→ User sees response (may be slower)
```

**Groq API failed:**
```
→ System logs warning
→ Falls back to chatbotKnowledge
→ Returns best-effort response
```

**All systems failed:**
```
→ System logs error
→ Returns generic fallback: "Non ho trovato informazioni..."
```

---

### Performance Metrics

**Expected latencies:**
- RAG V3 retrieval: **50-200ms** (local, instant)
- Ollama response: **3-10 seconds** (local AI, first request slower)
- Groq API response: **1-2 seconds** (cloud, very fast)
- Fallback: **<50ms** (pre-computed responses)

**Memory footprint:**
- ConversationalRAG: ~50KB
- OllamaAI: ~100KB
- System prompts: ~30KB
- **Total addition: ~180KB**

---

### Testing Checklist

**Unit Tests:**
- [ ] `OllamaAI.checkAvailability()` detects Ollama correctly
- [ ] `ConversationalRAG.processQuery()` returns valid response
- [ ] `ConversationalRAG.buildPrompt()` adapts based on RAG result
- [ ] Fallback chain works (Ollama → Groq → Fallback)

**Integration Tests:**
- [ ] Chatbot initializes all 3 systems (RAG, Ollama, ConversationalRAG)
- [ ] Query flow: User message → RAG → Conversational → Response
- [ ] Multi-turn conversations maintain context (5+ messages)

**Manual Tests (Browser Console):**
```javascript
// Check systems are loaded
console.log('RAG:', window.ragSystemV3 ? '✅' : '❌')
console.log('Ollama:', window.ollamaAI ? '✅' : '❌')
console.log('Conversational:', window.conversationalRAG ? '✅' : '❌')

// Check Ollama availability
console.log('Ollama available:', window.ollamaAI?.isAvailable)

// Test manual query
window.conversationalRAG.processQuery("Ciao").then(r => console.log(r))

// Check conversation history
console.log(window.conversationalRAG.getHistory())
```

**User Acceptance Tests:**
1. "Parlami della fanfara di Lecco" → Exact data from RAG
2. "Chi sono i bersaglieri?" → Fluent narrative from Ollama/Groq
3. "Quali sono i 6 reggimenti?" → Exact list from RAG
4. "Raccontami un aneddoto storico" → Creative response from Ollama/Groq
5. Offline test (Ollama off) → System falls back to Groq

---

### Future Enhancements

1. **UI Indicator:** Add timestamp showing which AI generated response
2. **Model Selector:** Allow users to change Ollama model dynamically
3. **Response Rating:** Let users rate response quality (feedback loop)
4. **Conversation Export:** Allow users to save chat as PDF
5. **Voice Integration:** Ollama can support voice input/output
6. **Analytics:** Track which queries use RAG vs AI
7. **Multi-language:** Extend to English, German, French
8. **Streaming Responses:** Show response generation in real-time

---

### Troubleshooting Guide

| Problem | Cause | Solution |
|---------|-------|----------|
| Ollama not detected | Server not running | `ollama serve` |
| Slow response time | Large model (llama2 8B) | Switch to `neural-chat` |
| Generic responses | RAG not found | Add data to KB |
| Errors in console | Script load order wrong | Check index.html order |
| Memory issues | Many messages in history | History auto-trims at 10 msgs |

---

**Status:** ✅ Production Ready
**Last Updated:** Maggio 2026
**Maintained by:** ANB Tech Team
