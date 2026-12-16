/**
 * Wikipedia Fallback System - Search Wikipedia when RAG doesn't find answer
 * Uses MediaWiki API for Italian Wikipedia
 * 
 * Integrates seamlessly with RAG Knowledge Base:
 * - If RAG confidence > 50%: Use RAG answer
 * - If RAG confidence 20-50%: Try Wikipedia, compare both
 * - If RAG confidence < 20%: Use Wikipedia or "not found"
 */

class WikipediaFallback {
  constructor() {
    this.wikipediaApiUrl = 'https://it.wikipedia.org/w/api.php';
    this.searchTimeout = 3000; // 3 second timeout
    this.maxSummaryLength = 500; // Max characters to return
    this.enableLogging = true;
    this.requestsCache = new Map(); // Simple cache to avoid duplicate requests
  }

  /**
   * Main function: Search Wikipedia for a query
   * Returns: { found, answer, source, confidence }
   */
  async search(query) {
    if (!query || query.trim().length === 0) {
      return {
        found: false,
        answer: null,
        source: 'wikipedia',
        confidence: 0,
        reason: 'Empty query'
      };
    }

    try {
      // Step 1: Check cache
      if (this.requestsCache.has(query)) {
        this.log(`💾 Cache hit for: "${query}"`);
        return this.requestsCache.get(query);
      }

      // Step 2: Search Wikipedia
      const searchResult = await this.searchWikipedia(query);

      if (!searchResult.found) {
        this.log(`❌ No Wikipedia results for: "${query}"`);
        return searchResult;
      }

      // Step 3: Get full article summary
      const articleSummary = await this.getArticleSummary(searchResult.title);

      const result = {
        found: true,
        answer: articleSummary.extract,
        source: 'wikipedia',
        title: searchResult.title,
        url: `https://it.wikipedia.org/wiki/${encodeURIComponent(searchResult.title)}`,
        confidence: 0.7, // Wikipedia results get 70% confidence
        reason: `Found on Wikipedia: "${searchResult.title}"`
      };

      // Cache the result
      this.requestsCache.set(query, result);

      this.log(`✅ Wikipedia match: "${searchResult.title}" (${articleSummary.extract.length} chars)`);

      return result;

    } catch (error) {
      this.log(`⚠️  Wikipedia search error: ${error.message}`);
      return {
        found: false,
        answer: null,
        source: 'wikipedia',
        confidence: 0,
        reason: `Wikipedia search failed: ${error.message}`
      };
    }
  }

  /**
   * Search Wikipedia using API
   */
  async searchWikipedia(query) {
    const normalizedQuery = this.normalizeQuery(query);

    const params = new URLSearchParams({
      action: 'query',
      list: 'search',
      srsearch: normalizedQuery,
      srnamespace: 0, // Main namespace only
      srlimit: 1, // Get top result only
      format: 'json',
      origin: '*' // Allow CORS
    });

    const url = `${this.wikipediaApiUrl}?${params.toString()}`;

    const response = await this.fetchWithTimeout(url, this.searchTimeout);

    if (!response.ok) {
      throw new Error(`Wikipedia API error: ${response.status}`);
    }

    const data = await response.json();

    if (!data.query || !data.query.search || data.query.search.length === 0) {
      return {
        found: false,
        reason: 'No Wikipedia articles found'
      };
    }

    return {
      found: true,
      title: data.query.search[0].title,
      snippet: data.query.search[0].snippet
    };
  }

  /**
   * Get article summary/extract from Wikipedia
   */
  async getArticleSummary(title) {
    const params = new URLSearchParams({
      action: 'query',
      titles: title,
      prop: 'extracts',
      exintro: true, // Get intro only (faster, cleaner)
      explaintext: true, // Get plain text (no HTML)
      exsectionformat: 'plain',
      format: 'json',
      origin: '*'
    });

    const url = `${this.wikipediaApiUrl}?${params.toString()}`;

    const response = await this.fetchWithTimeout(url, this.searchTimeout);

    if (!response.ok) {
      throw new Error(`Wikipedia extract error: ${response.status}`);
    }

    const data = await response.json();
    const pages = data.query.pages;
    const pageId = Object.keys(pages)[0];
    const page = pages[pageId];

    if (!page.extract) {
      throw new Error('No extract available');
    }

    let extract = page.extract.trim();

    // Limit length to max summary length
    if (extract.length > this.maxSummaryLength) {
      extract = extract.substring(0, this.maxSummaryLength);
      // Find last complete sentence
      const lastPeriod = extract.lastIndexOf('.');
      if (lastPeriod > 0) {
        extract = extract.substring(0, lastPeriod + 1);
      } else {
        extract += '...';
      }
    }

    return {
      extract: extract,
      title: page.title,
      pageid: page.pageid
    };
  }

  /**
   * Fetch with timeout
   */
  async fetchWithTimeout(url, timeout) {
    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), timeout);

    try {
      return await fetch(url, { signal: controller.signal });
    } finally {
      clearTimeout(timeoutId);
    }
  }

  /**
   * Normalize query for Wikipedia search
   * Removes special characters, keeps only meaningful words
   */
  normalizeQuery(query) {
    return query
      .toLowerCase()
      .replace(/[^\w\s]/g, '') // Remove special characters
      .split(/\s+/)
      .filter(word => word.length > 2) // Keep words > 2 chars
      .join(' ')
      .trim();
  }

  /**
   * Clear cache (useful for testing)
   */
  clearCache() {
    this.requestsCache.clear();
    this.log('🗑️  Cache cleared');
  }

  /**
   * Get cache statistics
   */
  getCacheStats() {
    return {
      cachedQueries: this.requestsCache.size,
      entries: Array.from(this.requestsCache.keys())
    };
  }

  /**
   * Logging utility
   */
  log(message) {
    if (this.enableLogging) {
      console.log(`[WikipediaFallback] ${message}`);
    }
  }
}

// Export for use in browser
if (typeof module !== 'undefined' && module.exports) {
  module.exports = WikipediaFallback;
} else {
  window.WikipediaFallback = WikipediaFallback;
}

// ========== EXAMPLE USAGE ==========
if (typeof window === 'undefined' && require.main === module) {
  console.log('\n========== Wikipedia Fallback Test Suite ==========\n');

  const wiki = new WikipediaFallback();

  const testQueries = [
    'Battaglia di Magenta',
    'Vigevano storia',
    'Leonardo da Vinci Vigevano',
    'Passo di corsa storia',
    'xyzabc random words'
  ];

  (async () => {
    for (const query of testQueries) {
      console.log(`\n🔍 Searching: "${query}"`);
      const result = await wiki.search(query);
      console.log(`Found: ${result.found}`);
      if (result.found) {
        console.log(`Title: ${result.title}`);
        console.log(`URL: ${result.url}`);
        console.log(`Preview: ${result.answer.substring(0, 100)}...`);
      }
    }

    console.log('\n📊 Cache Stats:');
    console.log(JSON.stringify(wiki.getCacheStats(), null, 2));
  })();
}
