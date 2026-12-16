/**
 * RAG Query Expander - Query Normalization via Semantic Similarity
 * Compares user input against FAQ variants and expands query with primary question if >80% match
 * 
 * Backend Node.js module for intelligent query preprocessing
 * Load faq-database.json and use before vector database search
 */

const fs = require('fs');
const path = require('path');

class RAGQueryExpander {
  constructor(faqDatabasePath = '../faq-database.json') {
    this.faqDatabase = this.loadFAQDatabase(faqDatabasePath);
    this.similarityThreshold = 0.80;
    this.enableLogging = true;
  }

  /**
   * Load FAQ database from JSON file
   * Expected structure: [{contesto_id, categoria, domanda_principale, varianti[], risposta_corretta}, ...]
   */
  loadFAQDatabase(filePath) {
    try {
      const fullPath = path.resolve(__dirname, filePath);
      const data = fs.readFileSync(fullPath, 'utf8');
      const faqArray = JSON.parse(data);
      this.log(`✅ FAQ Database loaded: ${faqArray.length} entries`);
      return faqArray;
    } catch (error) {
      this.log(`❌ Failed to load FAQ database: ${error.message}`);
      return [];
    }
  }

  /**
   * MAIN FUNCTION: Normalize and expand user query
   * Returns {expanded: boolean, original: string, normalized: string, matchedFAQ: object, confidence: number}
   */
  expandQuery(userQuery) {
    if (!userQuery || typeof userQuery !== 'string' || userQuery.trim().length === 0) {
      return {
        expanded: false,
        original: userQuery,
        normalized: userQuery,
        matchedFAQ: null,
        confidence: 0,
        reason: 'Empty query'
      };
    }

    const normalizedInput = this.normalizeText(userQuery);
    let bestMatch = null;
    let bestSimilarity = 0;
    let bestMatchedVariant = null;

    // Search through all FAQ entries
    for (const faqEntry of this.faqDatabase) {
      for (const variant of faqEntry.varianti) {
        const normalizedVariant = this.normalizeText(variant);
        const similarity = this.calculateSimilarity(normalizedInput, normalizedVariant);

        if (similarity > bestSimilarity) {
          bestSimilarity = similarity;
          bestMatch = faqEntry;
          bestMatchedVariant = variant;
        }
      }
    }

    // If similarity exceeds threshold, return expanded query
    if (bestSimilarity >= this.similarityThreshold && bestMatch) {
      const expandedQuery = this.buildExpandedQuery(userQuery, bestMatch.domanda_principale);
      
      this.log(`🎯 Query Expansion Match!
        Input: "${userQuery}"
        Matched variant: "${bestMatchedVariant}"
        Primary question: "${bestMatch.domanda_principale}"
        Similarity: ${(bestSimilarity * 100).toFixed(2)}%
        Expanded query: "${expandedQuery}"`);

      return {
        expanded: true,
        original: userQuery,
        normalized: expandedQuery,
        matchedFAQ: {
          contesto_id: bestMatch.contesto_id,
          categoria: bestMatch.categoria,
          domanda_principale: bestMatch.domanda_principale,
          risposta_corretta: bestMatch.risposta_corretta
        },
        confidence: bestSimilarity,
        matchedVariant: bestMatchedVariant,
        reason: 'Query expanded with primary question'
      };
    }

    // No match above threshold
    this.log(`⚠️  No FAQ match for: "${userQuery}" (best similarity: ${(bestSimilarity * 100).toFixed(2)}%)`);

    return {
      expanded: false,
      original: userQuery,
      normalized: normalizedInput,
      matchedFAQ: null,
      confidence: bestSimilarity,
      reason: 'Similarity below threshold (80%)'
    };
  }

  /**
   * Build expanded query combining original and primary question
   */
  buildExpandedQuery(originalQuery, primaryQuestion) {
    // Strategy: Combine both for richer context to vector DB
    // Format: "original_query | primary_question"
    // This helps vector DB understand intent from both user phrasing and canonical form
    return `${originalQuery} | ${primaryQuestion}`;
  }

  /**
   * Calculate semantic similarity between two strings
   * Uses combination of:
   * 1. Levenshtein distance (typo tolerance)
   * 2. Token overlap (word matching)
   * 3. Trigram similarity (character sequence matching)
   */
  calculateSimilarity(str1, str2) {
    // Levenshtein-based similarity
    const levenshteinSim = this.levenshteinSimilarity(str1, str2);

    // Token overlap similarity
    const tokenSim = this.tokenOverlapSimilarity(str1, str2);

    // Trigram similarity
    const trigramSim = this.trigramSimilarity(str1, str2);

    // Weighted average (prioritize token overlap and trigram)
    const weightedSimilarity = (levenshteinSim * 0.3 + tokenSim * 0.4 + trigramSim * 0.3);

    return Math.min(1.0, weightedSimilarity);
  }

  /**
   * Levenshtein distance-based similarity
   */
  levenshteinSimilarity(str1, str2) {
    const distance = this.levenshteinDistance(str1, str2);
    const maxLength = Math.max(str1.length, str2.length);
    return 1 - (distance / maxLength);
  }

  /**
   * Calculate Levenshtein distance (edit distance)
   */
  levenshteinDistance(str1, str2) {
    const matrix = [];

    for (let i = 0; i <= str2.length; i++) {
      matrix[i] = [i];
    }

    for (let j = 0; j <= str1.length; j++) {
      matrix[0][j] = j;
    }

    for (let i = 1; i <= str2.length; i++) {
      for (let j = 1; j <= str1.length; j++) {
        if (str2.charAt(i - 1) === str1.charAt(j - 1)) {
          matrix[i][j] = matrix[i - 1][j - 1];
        } else {
          matrix[i][j] = Math.min(
            matrix[i - 1][j - 1] + 1,
            matrix[i][j - 1] + 1,
            matrix[i - 1][j] + 1
          );
        }
      }
    }

    return matrix[str2.length][str1.length];
  }

  /**
   * Token overlap similarity (word-level matching)
   */
  tokenOverlapSimilarity(str1, str2) {
    const tokens1 = str1.split(/\s+/).filter(t => t.length > 0);
    const tokens2 = str2.split(/\s+/).filter(t => t.length > 0);

    const set1 = new Set(tokens1);
    const set2 = new Set(tokens2);

    const intersection = [...set1].filter(t => set2.has(t)).length;
    const union = new Set([...set1, ...set2]).size;

    return union > 0 ? intersection / union : 0;
  }

  /**
   * Trigram similarity (character sequence matching for typo tolerance)
   */
  trigramSimilarity(str1, str2) {
    const trigrams1 = this.extractTrigrams(str1);
    const trigrams2 = this.extractTrigrams(str2);

    if (trigrams1.length === 0 || trigrams2.length === 0) {
      return 0;
    }

    const intersection = trigrams1.filter(t => trigrams2.includes(t)).length;
    const union = new Set([...trigrams1, ...trigrams2]).size;

    return union > 0 ? intersection / union : 0;
  }

  /**
   * Extract trigrams from string
   */
  extractTrigrams(str) {
    const trigrams = [];
    str = str.replace(/\s+/g, '');
    for (let i = 0; i <= str.length - 3; i++) {
      trigrams.push(str.substring(i, i + 3));
    }
    return trigrams;
  }

  /**
   * Normalize text: lowercase, remove accents, remove extra spaces
   */
  normalizeText(text) {
    return text
      .toLowerCase()
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '') // Remove accents
      .replace(/[^\w\s]/g, '') // Remove punctuation
      .replace(/\s+/g, ' ') // Normalize spaces
      .trim();
  }

  /**
   * Batch process multiple queries
   */
  expandQueriesBatch(userQueries) {
    return userQueries.map(query => this.expandQuery(query));
  }

  /**
   * Get statistics about FAQ database and matches
   */
  getStats() {
    const totalFAQ = this.faqDatabase.length;
    const totalVariants = this.faqDatabase.reduce((sum, faq) => sum + faq.varianti.length, 0);

    return {
      faqCount: totalFAQ,
      variantCount: totalVariants,
      averageVariantsPerFAQ: (totalVariants / totalFAQ).toFixed(2),
      similarityThreshold: (this.similarityThreshold * 100).toFixed(0) + '%',
      categories: [...new Set(this.faqDatabase.map(f => f.categoria))]
    };
  }

  /**
   * Logging utility
   */
  log(message) {
    if (this.enableLogging) {
      console.log(`[RAGQueryExpander] ${message}`);
    }
  }
}

// Export for use in Node.js backend
module.exports = RAGQueryExpander;

// ========== EXAMPLE USAGE ==========
if (require.main === module) {
  console.log('\n========== RAG Query Expander - Test Suite ==========\n');

  const expander = new RAGQueryExpander();
  
  console.log('📊 Database Stats:');
  console.log(JSON.stringify(expander.getStats(), null, 2));

  console.log('\n🧪 Test Cases:\n');

  const testQueries = [
    "Dove posso parcheggiare?",
    "Ma dove dormo a vigevano?",
    "Come arrivo da Milano in auto?",
    "Cosa indosso per partecipare?",
    "Il raduno è gratis?",
    "Quali piatti tipici a Vigevano?",
    "A che ora la sfilata?",
    "parcheggio vigevano",
    "hotel alloggio dormir",
    "random query that doesnt match"
  ];

  testQueries.forEach((query, index) => {
    const result = expander.expandQuery(query);
    console.log(`Test ${index + 1}: "${query}"`);
    console.log(`  ✓ Expanded: ${result.expanded}`);
    console.log(`  ✓ Confidence: ${(result.confidence * 100).toFixed(2)}%`);
    if (result.expanded) {
      console.log(`  ✓ Normalized: "${result.normalized}"`);
      console.log(`  ✓ Category: ${result.matchedFAQ.categoria}`);
    }
    console.log('');
  });
}
