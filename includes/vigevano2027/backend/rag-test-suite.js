/**
 * RAG Query Expander - Complete Test Suite
 * Tests both similarity algorithms and query expansion logic
 * 
 * Run: node rag-test-suite.js
 */

const RAGQueryExpander = require('./rag-query-expander');

class RAGTestSuite {
  constructor() {
    this.expander = new RAGQueryExpander();
    this.totalTests = 0;
    this.passedTests = 0;
    this.failedTests = 0;
  }

  /**
   * Run comprehensive test suite
   */
  runAllTests() {
    console.log('\n' + '='.repeat(70));
    console.log('🧪 RAG Query Expander - Complete Test Suite');
    console.log('='.repeat(70) + '\n');

    this.testDatabaseLoading();
    this.testBasicQueryExpansion();
    this.testSimilarityCalculation();
    this.testNormalization();
    this.testEdgeCases();
    this.testBatchProcessing();
    this.testPerformance();

    this.printSummary();
  }

  /**
   * Test 1: Database Loading
   */
  testDatabaseLoading() {
    console.log('📋 Test 1: Database Loading');
    console.log('-'.repeat(70));

    const stats = this.expander.getStats();
    
    this.assert(stats.faqCount > 0, 'FAQ database loaded');
    this.assert(stats.variantCount > 0, 'Variants found');
    this.assert(stats.categories.length > 0, 'Categories found');

    console.log(`   ✓ Loaded ${stats.faqCount} FAQ entries`);
    console.log(`   ✓ Loaded ${stats.variantCount} variants`);
    console.log(`   ✓ ${stats.categories.length} categories: ${stats.categories.slice(0, 5).join(', ')}...`);
    console.log();
  }

  /**
   * Test 2: Basic Query Expansion with High Confidence Matches
   */
  testBasicQueryExpansion() {
    console.log('🎯 Test 2: Basic Query Expansion (High Confidence)');
    console.log('-'.repeat(70));

    const testCases = [
      {
        query: 'Dove posso parcheggiare?',
        expectedExpanded: true,
        minConfidence: 0.75,
        category: 'Parking'
      },
      {
        query: 'Cosa devo indossare?',
        expectedExpanded: true,
        minConfidence: 0.70,
        category: 'Dress code'
      },
      {
        query: 'Il raduno è gratuito?',
        expectedExpanded: true,
        minConfidence: 0.65,
        category: 'Costs'
      }
    ];

    testCases.forEach((tc, idx) => {
      const result = this.expander.expandQuery(tc.query);
      const passed = 
        result.expanded === tc.expectedExpanded &&
        result.confidence >= tc.minConfidence;

      console.log(`   Test 2.${idx + 1}: "${tc.query}"`);
      console.log(`      Expected expansion: ${tc.expectedExpanded}, Got: ${result.expanded}`);
      console.log(`      Expected conf ≥ ${tc.minConfidence}, Got: ${(result.confidence * 100).toFixed(2)}%`);
      
      if (result.expanded && result.matchedFAQ) {
        console.log(`      ✓ Category: ${result.matchedFAQ.categoria}`);
      }

      this.assert(passed, `Query expansion test ${idx + 1}`);
      console.log();
    });
  }

  /**
   * Test 3: Similarity Algorithm Accuracy
   */
  testSimilarityCalculation() {
    console.log('🔢 Test 3: Similarity Calculation');
    console.log('-'.repeat(70));

    const similarityTests = [
      {
        str1: 'parcheggio',
        str2: 'parcheggio',
        expectedMin: 0.95,
        description: 'Identical strings'
      },
      {
        str1: 'hotel',
        str2: 'alloggio',
        expectedMin: 0.40,
        description: 'Synonyms'
      },
      {
        str1: 'raduno',
        str2: 'radunno',
        expectedMin: 0.75,
        description: 'Typo (one character difference)'
      },
      {
        str1: 'cosa mangiare',
        str2: 'piatti gastronomia',
        expectedMin: 0.20,
        description: 'Related but different'
      }
    ];

    similarityTests.forEach((test, idx) => {
      const similarity = this.expander.calculateSimilarity(test.str1, test.str2);
      const passed = similarity >= test.expectedMin;

      console.log(`   Test 3.${idx + 1}: "${test.str1}" vs "${test.str2}"`);
      console.log(`      Description: ${test.description}`);
      console.log(`      Expected ≥ ${(test.expectedMin * 100).toFixed(0)}%, Got: ${(similarity * 100).toFixed(2)}%`);

      this.assert(passed, `Similarity test ${idx + 1}`);
      console.log();
    });
  }

  /**
   * Test 4: Text Normalization
   */
  testNormalization() {
    console.log('📝 Test 4: Text Normalization');
    console.log('-'.repeat(70));

    const normTests = [
      {
        input: 'DOVE POSSO PARCHEGGIARE?',
        description: 'Uppercase with punctuation'
      },
      {
        input: 'Dòve pössö pärcheggìäre',
        description: 'Accented characters'
      },
      {
        input: 'hotel   alloggio  dormir',
        description: 'Multiple spaces'
      }
    ];

    normTests.forEach((test, idx) => {
      const normalized = this.expander.normalizeText(test.input);
      console.log(`   Test 4.${idx + 1}: ${test.description}`);
      console.log(`      Input:  "${test.input}"`);
      console.log(`      Output: "${normalized}"`);
      this.assert(
        normalized === normalized.toLowerCase(),
        `Normalization produces lowercase (test ${idx + 1})`
      );
      console.log();
    });
  }

  /**
   * Test 5: Edge Cases and Error Handling
   */
  testEdgeCases() {
    console.log('⚠️  Test 5: Edge Cases');
    console.log('-'.repeat(70));

    const edgeCases = [
      {
        query: '',
        description: 'Empty string',
        shouldExpand: false
      },
      {
        query: '   ',
        description: 'Whitespace only',
        shouldExpand: false
      },
      {
        query: 'xyzabc123!@#',
        description: 'Random characters (no match)',
        shouldExpand: false
      },
      {
        query: null,
        description: 'Null value',
        shouldExpand: false
      }
    ];

    edgeCases.forEach((ec, idx) => {
      try {
        const result = this.expander.expandQuery(ec.query);
        const passed = result.expanded === ec.shouldExpand;
        
        console.log(`   Test 5.${idx + 1}: ${ec.description}`);
        console.log(`      Query: ${JSON.stringify(ec.query)}`);
        console.log(`      Result: expanded=${result.expanded}, reason=${result.reason}`);
        
        this.assert(passed, `Edge case handling (${idx + 1})`);
        console.log();
      } catch (error) {
        console.log(`   ❌ Test 5.${idx + 1} threw error: ${error.message}`);
        this.failedTests++;
        this.totalTests++;
      }
    });
  }

  /**
   * Test 6: Batch Processing
   */
  testBatchProcessing() {
    console.log('📦 Test 6: Batch Processing');
    console.log('-'.repeat(70));

    const queries = [
      'Dove posso parcheggiare?',
      'Cosa devo indossare?',
      'Come arrivo da Milano?'
    ];

    const results = this.expander.expandQueriesBatch(queries);

    console.log(`   Processing ${queries.length} queries...`);
    console.log(`   Results returned: ${results.length}`);

    this.assert(results.length === queries.length, 'Batch processing returns correct count');
    this.assert(results.every(r => r.hasOwnProperty('expanded')), 'All results have expanded property');
    this.assert(results.every(r => r.hasOwnProperty('confidence')), 'All results have confidence property');

    const expandedCount = results.filter(r => r.expanded).length;
    console.log(`   ✓ Expanded results: ${expandedCount}/${results.length}`);
    console.log();
  }

  /**
   * Test 7: Performance Benchmark
   */
  testPerformance() {
    console.log('⚡ Test 7: Performance Benchmark');
    console.log('-'.repeat(70));

    const queries = [
      'Dove posso parcheggiare?',
      'Cosa devo indossare?',
      'Come arrivo da Milano?',
      'Il raduno è gratuito?',
      'Quali piatti tipici?'
    ];

    // Single query performance
    const singleStart = process.hrtime.bigint();
    for (let i = 0; i < 1000; i++) {
      this.expander.expandQuery(queries[i % queries.length]);
    }
    const singleEnd = process.hrtime.bigint();
    const singleAvg = Number(singleEnd - singleStart) / 1000 / 1000; // Convert to ms

    console.log(`   Single query (1000 iterations):`);
    console.log(`      Average time: ${singleAvg.toFixed(3)}ms per query`);
    console.log(`      Throughput: ${(1000 / singleAvg).toFixed(0)} queries/sec`);

    // Batch processing performance
    const batchStart = process.hrtime.bigint();
    for (let i = 0; i < 100; i++) {
      this.expander.expandQueriesBatch(queries);
    }
    const batchEnd = process.hrtime.bigint();
    const batchAvg = Number(batchEnd - batchStart) / 100 / queries.length; // Per query

    console.log(`   Batch processing (100 batches × ${queries.length} queries):`);
    console.log(`      Average time: ${batchAvg.toFixed(3)}ms per query`);
    console.log(`      Throughput: ${(1000 / batchAvg).toFixed(0)} queries/sec`);

    this.assert(singleAvg < 10, 'Single query completes in < 10ms');
    console.log();
  }

  /**
   * Assert helper
   */
  assert(condition, testName) {
    this.totalTests++;
    if (condition) {
      console.log(`      ✅ ${testName}`);
      this.passedTests++;
    } else {
      console.log(`      ❌ ${testName} FAILED`);
      this.failedTests++;
    }
  }

  /**
   * Print test summary
   */
  printSummary() {
    console.log('='.repeat(70));
    console.log('📊 Test Summary');
    console.log('='.repeat(70));
    console.log(`Total tests:  ${this.totalTests}`);
    console.log(`✅ Passed:    ${this.passedTests}`);
    console.log(`❌ Failed:    ${this.failedTests}`);
    console.log(`Pass rate:    ${((this.passedTests / this.totalTests) * 100).toFixed(1)}%`);
    console.log('='.repeat(70) + '\n');

    if (this.failedTests === 0) {
      console.log('🎉 All tests passed!\n');
      process.exit(0);
    } else {
      console.log(`⚠️  ${this.failedTests} test(s) failed\n`);
      process.exit(1);
    }
  }
}

// Run tests
const suite = new RAGTestSuite();
suite.runAllTests();
