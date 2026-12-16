/**
 * Express.js Integration Example - RAG Query Expander
 * REST API endpoint that receives user queries and returns expanded queries with FAQ matches
 * 
 * Setup:
 * npm init -y
 * npm install express body-parser cors
 * node rag-express-server.js
 * 
 * Test endpoint: http://localhost:3000/api/rag/expand-query
 */

const express = require('express');
const bodyParser = require('body-parser');
const cors = require('cors');
const RAGQueryExpander = require('./rag-query-expander');

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(cors());
app.use(bodyParser.json({ limit: '10mb' }));

// Initialize RAG Query Expander
const queryExpander = new RAGQueryExpander();

/**
 * POST /api/rag/expand-query
 * Endpoint to expand user query with FAQ matching
 * 
 * Request body:
 * {
 *   "query": "Dove posso parcheggiare?"
 * }
 * 
 * Response:
 * {
 *   "expanded": true/false,
 *   "original": "user input",
 *   "normalized": "normalized for RAG",
 *   "matchedFAQ": {...},
 *   "confidence": 0.95,
 *   "reason": "..."
 * }
 */
app.post('/api/rag/expand-query', (req, res) => {
  try {
    const { query } = req.body;

    if (!query) {
      return res.status(400).json({
        success: false,
        error: 'Missing query parameter'
      });
    }

    const expandedResult = queryExpander.expandQuery(query);

    res.json({
      success: true,
      ...expandedResult
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: error.message
    });
  }
});

/**
 * POST /api/rag/batch-expand
 * Batch process multiple queries
 */
app.post('/api/rag/batch-expand', (req, res) => {
  try {
    const { queries } = req.body;

    if (!Array.isArray(queries)) {
      return res.status(400).json({
        success: false,
        error: 'queries must be an array'
      });
    }

    const results = queryExpander.expandQueriesBatch(queries);

    res.json({
      success: true,
      count: results.length,
      results: results
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: error.message
    });
  }
});

/**
 * GET /api/rag/stats
 * Get RAG database statistics
 */
app.get('/api/rag/stats', (req, res) => {
  try {
    const stats = queryExpander.getStats();
    res.json({
      success: true,
      ...stats
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: error.message
    });
  }
});

/**
 * Health check
 */
app.get('/health', (req, res) => {
  res.json({
    status: 'ok',
    service: 'RAG Query Expander API',
    timestamp: new Date().toISOString()
  });
});

/**
 * 404 handler
 */
app.use((req, res) => {
  res.status(404).json({
    success: false,
    error: 'Endpoint not found'
  });
});

/**
 * Error handler
 */
app.use((err, req, res, next) => {
  console.error('Error:', err);
  res.status(500).json({
    success: false,
    error: 'Internal server error'
  });
});

// Start server
app.listen(PORT, () => {
  console.log(`\n🚀 RAG Query Expander Server running on http://localhost:${PORT}`);
  console.log(`📊 POST http://localhost:${PORT}/api/rag/expand-query`);
  console.log(`📚 GET  http://localhost:${PORT}/api/rag/stats`);
  console.log(`❤️  GET  http://localhost:${PORT}/health\n`);
});

// Export for testing
module.exports = { app, queryExpander };
