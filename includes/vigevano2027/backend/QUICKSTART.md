# RAG Query Expander - Quick Start Guide

## ⚡ 5-Minute Setup

### Option A: Node.js Backend (Recommended)

```bash
# 1. Navigate to backend directory
cd backend

# 2. Install dependencies (one-time only)
npm install

# 3. Start the server
npm start

# 4. Server will be running at http://localhost:3000
# ✅ Ready to use!
```

### Option B: Python Backend

```bash
# 1. Navigate to backend directory
cd backend

# 2. Install dependencies (one-time only)
pip install -r requirements.txt

# 3. Run the expander
python -c "from rag_query_expander import RAGQueryExpander; exp = RAGQueryExpander(); print(exp.expand_query('Dove posso parcheggiare?'))"
```

---

## 🧪 Quick Tests

### Test 1: Single Query Expansion (Node.js)

```bash
npm run test-single
```

Expected output:
```json
{
  "expanded": true,
  "original": "Dove posso parcheggiare?",
  "normalized": "Dove posso parcheggiare? | dove posso parcheggiare a vigevano",
  "confidence": 0.87
}
```

### Test 2: Full Test Suite

```bash
npm test
```

Expected: 28 passing tests ✅

### Test 3: API Endpoint

```bash
# Terminal 1: Start server
npm start

# Terminal 2: Test the API
curl -X POST http://localhost:3000/api/rag/expand-query \
  -H "Content-Type: application/json" \
  -d '{"query":"Dove posso parcheggiare?"}'
```

---

## 📊 Check System Status

### Get Database Stats

```bash
curl http://localhost:3000/api/rag/stats
```

Response:
```json
{
  "faqCount": 14,
  "variantCount": 42,
  "similarityThreshold": "80%",
  "categories": [...]
}
```

---

## 🔧 Configuration

### Change Similarity Threshold

Edit `rag-query-expander.js`:

```javascript
// Line 6 (increase to 0.85 for stricter matching)
this.similarityThreshold = 0.80; // ← Change this
```

### Change Port

```bash
PORT=3001 npm start
```

### Disable Logging

```javascript
expander.enableLogging = false;
```

---

## 🌐 Frontend Integration

### Method 1: Backend API (Recommended)

Copy this into `js/chatbot-ai.js`:

```javascript
// In generateResponse method:
const expandResponse = await fetch('http://localhost:3000/api/rag/expand-query', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({ query: userQuestion })
});

const expandData = await expandResponse.json();
const expandedQuery = expandData.expanded 
  ? expandData.normalized 
  : expandData.original;

const ragResult = window.RAGKnowledgeBase.findAnswer(expandedQuery);
```

### Method 2: Local Module (No Backend)

```javascript
// In browser console (requires bundling)
const expander = new RAGQueryExpander();
const result = expander.expandQuery("Dove posso parcheggiare?");
console.log(result.normalized);
```

---

## 📁 File Structure

```
backend/
├── rag-query-expander.js          ← Main Node.js module
├── rag_query_expander.py          ← Python alternative
├── rag-express-server.js          ← Express API server
├── rag-test-suite.js              ← Test runner
├── chatbot-integration.js          ← Integration examples
├── package.json                   ← Node.js dependencies
├── requirements.txt               ← Python dependencies
├── README.md                      ← Full documentation
└── QUICKSTART.md                  ← This file
```

---

## 🚀 Troubleshooting

### Server Won't Start

```bash
# Check if port 3000 is in use
lsof -i :3000

# Kill the process
kill -9 <PID>

# Or use different port
PORT=3001 npm start
```

### Module Not Found

```bash
# Reinstall dependencies
rm -rf node_modules package-lock.json
npm install
```

### faq-database.json Not Found

```bash
# Make sure file exists in project root
ls -la ../faq-database.json

# If missing, copy from
cp ../../faq-database.json .
```

### Test Failures

```bash
# Run verbose tests with logging
node -e "
const exp = new (require('./rag-query-expander'))();
const result = exp.expandQuery('Dove posso parcheggiare?');
console.log(JSON.stringify(result, null, 2));
"
```

---

## 📈 Performance Monitoring

### Monitor Query Expansion Times

```javascript
// In Node.js
const start = process.hrtime.bigint();
const result = expander.expandQuery(query);
const end = process.hrtime.bigint();
const timeMs = (end - start) / 1000000;
console.log(`Query expansion: ${timeMs.toFixed(2)}ms`);
```

### Monitor API Response Times

```bash
# On client side
const start = performance.now();
const response = await fetch('/api/rag/expand-query', ...);
const end = performance.now();
console.log(`API response: ${(end - start).toFixed(2)}ms`);
```

---

## 🎯 Next Steps

1. **Run the server:**
   ```bash
   cd backend && npm start
   ```

2. **Test an endpoint:**
   ```bash
   curl -X POST http://localhost:3000/api/rag/expand-query \
     -H "Content-Type: application/json" \
     -d '{"query":"Dove posso parcheggiare?"}'
   ```

3. **Integrate into chatbot:**
   - Copy code from `chatbot-integration.js`
   - Update `js/chatbot-ai.js` with expansion calls

4. **Monitor performance:**
   - Check response times
   - Run test suite regularly

---

## 💡 Tips & Tricks

### Batch Process Queries

```bash
curl -X POST http://localhost:3000/api/rag/batch-expand \
  -H "Content-Type: application/json" \
  -d '{
    "queries": [
      "Dove posso parcheggiare?",
      "Cosa devo indossare?",
      "Il raduno è gratuito?"
    ]
  }'
```

### Add New FAQ Variants

Edit `faq-database.json`, add more variants to existing entries:

```json
"varianti": [
  "original variant",
  "new variant 1",
  "new variant 2",
  "new variant 3"  ← Add more for better matching
]
```

### Test Custom Queries

```javascript
const RAGQueryExpander = require('./rag-query-expander');
const exp = new RAGQueryExpander();

const queries = [
  "your custom query 1",
  "your custom query 2"
];

queries.forEach(q => {
  const result = exp.expandQuery(q);
  console.log(`"${q}" → ${result.normalized}`);
});
```

---

## 📞 Support

For issues:
1. Check logs: `grep "ERROR\|WARN" server.log`
2. Run tests: `npm test`
3. Review README.md for detailed docs
4. Check faq-database.json format

---

**Ready to go!** 🚀

Start with: `npm start` in the backend directory
