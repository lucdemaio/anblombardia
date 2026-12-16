"""
RAG Query Expander - Query Normalization via Semantic Similarity (Python Version)
Compares user input against FAQ variants and expands query with primary question if >80% match

Backend Python module for intelligent query preprocessing using scikit-learn TF-IDF
Load faq-database.json and use before vector database search
"""

import json
import os
import unicodedata
import re
from typing import Dict, List, Tuple, Optional
from pathlib import Path
from sklearn.feature_extraction.text import TfidfVectorizer
from sklearn.metrics.pairwise import cosine_similarity
import numpy as np


class RAGQueryExpander:
    def __init__(self, faq_database_path: str = '../faq-database.json', similarity_threshold: float = 0.80):
        """
        Initialize RAG Query Expander
        
        Args:
            faq_database_path: Path to faq-database.json
            similarity_threshold: Minimum similarity score (0-1) to trigger query expansion
        """
        self.faq_database = self.load_faq_database(faq_database_path)
        self.similarity_threshold = similarity_threshold
        self.enable_logging = True
        self.vectorizer = TfidfVectorizer(analyzer='char', ngram_range=(2, 3), lowercase=True)
        
        # Pre-compute TF-IDF vectors for all FAQ variants
        self.precompute_variant_vectors()

    def load_faq_database(self, file_path: str) -> List[Dict]:
        """Load FAQ database from JSON file"""
        try:
            full_path = Path(__file__).parent / file_path
            with open(full_path, 'r', encoding='utf-8') as f:
                faq_array = json.load(f)
            self.log(f"✅ FAQ Database loaded: {len(faq_array)} entries")
            return faq_array
        except Exception as error:
            self.log(f"❌ Failed to load FAQ database: {str(error)}")
            return []

    def precompute_variant_vectors(self):
        """Pre-compute TF-IDF vectors for all FAQ variants for faster similarity calculation"""
        try:
            all_variants = []
            variant_to_faq = {}
            
            for faq in self.faq_database:
                for variant in faq['varianti']:
                    normalized = self.normalize_text(variant)
                    all_variants.append(normalized)
                    variant_to_faq[len(all_variants) - 1] = faq
            
            if all_variants:
                self.variant_vectors = self.vectorizer.fit_transform(all_variants)
                self.all_variants = all_variants
                self.variant_to_faq = variant_to_faq
                self.log(f"✅ Pre-computed vectors for {len(all_variants)} FAQ variants")
            else:
                self.variant_vectors = None
                self.all_variants = []
                self.variant_to_faq = {}
        except Exception as e:
            self.log(f"⚠️  Error precomputing vectors: {str(e)}")
            self.variant_vectors = None

    def expand_query(self, user_query: str) -> Dict:
        """
        MAIN FUNCTION: Normalize and expand user query
        
        Args:
            user_query: User's input string
            
        Returns:
            {
                expanded: bool,
                original: str,
                normalized: str,
                matchedFAQ: dict or None,
                confidence: float,
                matchedVariant: str or None,
                reason: str
            }
        """
        if not user_query or not isinstance(user_query, str) or len(user_query.strip()) == 0:
            return {
                'expanded': False,
                'original': user_query,
                'normalized': user_query,
                'matchedFAQ': None,
                'confidence': 0,
                'reason': 'Empty query'
            }

        normalized_input = self.normalize_text(user_query)
        
        # Use TF-IDF vectors if available, otherwise fallback to Levenshtein
        if self.variant_vectors is not None:
            best_match, best_similarity, best_matched_variant = self.find_best_match_tfidf(
                normalized_input
            )
        else:
            best_match, best_similarity, best_matched_variant = self.find_best_match_levenshtein(
                normalized_input
            )

        # If similarity exceeds threshold, return expanded query
        if best_similarity >= self.similarity_threshold and best_match:
            expanded_query = self.build_expanded_query(user_query, best_match['domanda_principale'])
            
            self.log(f"""🎯 Query Expansion Match!
        Input: "{user_query}"
        Matched variant: "{best_matched_variant}"
        Primary question: "{best_match['domanda_principale']}"
        Similarity: {best_similarity * 100:.2f}%
        Expanded query: "{expanded_query}" """)

            return {
                'expanded': True,
                'original': user_query,
                'normalized': expanded_query,
                'matchedFAQ': {
                    'contesto_id': best_match['contesto_id'],
                    'categoria': best_match['categoria'],
                    'domanda_principale': best_match['domanda_principale'],
                    'risposta_corretta': best_match['risposta_corretta']
                },
                'confidence': best_similarity,
                'matchedVariant': best_matched_variant,
                'reason': 'Query expanded with primary question'
            }

        # No match above threshold
        self.log(f"⚠️  No FAQ match for: \"{user_query}\" (best similarity: {best_similarity * 100:.2f}%)")

        return {
            'expanded': False,
            'original': user_query,
            'normalized': normalized_input,
            'matchedFAQ': None,
            'confidence': best_similarity,
            'reason': 'Similarity below threshold (80%)'
        }

    def find_best_match_tfidf(self, normalized_input: str) -> Tuple[Optional[Dict], float, str]:
        """Find best matching FAQ variant using pre-computed TF-IDF vectors"""
        try:
            input_vector = self.vectorizer.transform([normalized_input])
            similarities = cosine_similarity(input_vector, self.variant_vectors)[0]
            best_idx = np.argmax(similarities)
            best_similarity = float(similarities[best_idx])
            
            if best_idx in self.variant_to_faq:
                best_match = self.variant_to_faq[best_idx]
                best_matched_variant = self.all_variants[best_idx]
                return best_match, best_similarity, best_matched_variant
        except Exception as e:
            self.log(f"⚠️  TF-IDF matching error: {str(e)}, falling back to Levenshtein")
        
        return None, 0, ""

    def find_best_match_levenshtein(self, normalized_input: str) -> Tuple[Optional[Dict], float, str]:
        """Fallback: Find best matching FAQ variant using Levenshtein distance"""
        best_match = None
        best_similarity = 0
        best_matched_variant = ""

        for faq in self.faq_database:
            for variant in faq['varianti']:
                normalized_variant = self.normalize_text(variant)
                similarity = self.calculate_similarity_hybrid(normalized_input, normalized_variant)

                if similarity > best_similarity:
                    best_similarity = similarity
                    best_match = faq
                    best_matched_variant = variant

        return best_match, best_similarity, best_matched_variant

    def build_expanded_query(self, original_query: str, primary_question: str) -> str:
        """
        Build expanded query combining original and primary question
        Format: "original_query | primary_question"
        """
        return f"{original_query} | {primary_question}"

    def calculate_similarity_hybrid(self, str1: str, str2: str) -> float:
        """
        Calculate semantic similarity between two strings
        Uses combination of:
        1. Levenshtein distance (typo tolerance)
        2. Token overlap (word matching)
        3. Trigram similarity (character sequence matching)
        """
        levenshtein_sim = self.levenshtein_similarity(str1, str2)
        token_sim = self.token_overlap_similarity(str1, str2)
        trigram_sim = self.trigram_similarity(str1, str2)

        # Weighted average
        weighted_similarity = (levenshtein_sim * 0.3 + token_sim * 0.4 + trigram_sim * 0.3)
        return min(1.0, weighted_similarity)

    def levenshtein_similarity(self, str1: str, str2: str) -> float:
        """Levenshtein distance-based similarity"""
        distance = self.levenshtein_distance(str1, str2)
        max_length = max(len(str1), len(str2))
        return 1 - (distance / max_length) if max_length > 0 else 1.0

    def levenshtein_distance(self, str1: str, str2: str) -> int:
        """Calculate Levenshtein distance (edit distance)"""
        if len(str1) < len(str2):
            return self.levenshtein_distance(str2, str1)

        if len(str2) == 0:
            return len(str1)

        previous_row = range(len(str2) + 1)
        for i, c1 in enumerate(str1):
            current_row = [i + 1]
            for j, c2 in enumerate(str2):
                insertions = previous_row[j + 1] + 1
                deletions = current_row[j] + 1
                substitutions = previous_row[j] + (c1 != c2)
                current_row.append(min(insertions, deletions, substitutions))
            previous_row = current_row

        return previous_row[-1]

    def token_overlap_similarity(self, str1: str, str2: str) -> float:
        """Token overlap similarity (word-level matching)"""
        tokens1 = set(str1.split())
        tokens2 = set(str2.split())

        if len(tokens1) == 0 or len(tokens2) == 0:
            return 0

        intersection = len(tokens1 & tokens2)
        union = len(tokens1 | tokens2)

        return intersection / union if union > 0 else 0

    def trigram_similarity(self, str1: str, str2: str) -> float:
        """Trigram similarity (character sequence matching for typo tolerance)"""
        trigrams1 = self.extract_trigrams(str1)
        trigrams2 = self.extract_trigrams(str2)

        if len(trigrams1) == 0 or len(trigrams2) == 0:
            return 0

        intersection = len(set(trigrams1) & set(trigrams2))
        union = len(set(trigrams1) | set(trigrams2))

        return intersection / union if union > 0 else 0

    def extract_trigrams(self, text: str) -> List[str]:
        """Extract trigrams from string"""
        text = text.replace(" ", "")
        return [text[i:i+3] for i in range(len(text) - 2)]

    def normalize_text(self, text: str) -> str:
        """Normalize text: lowercase, remove accents, remove extra spaces"""
        text = text.lower()
        text = unicodedata.normalize('NFD', text)
        text = ''.join(c for c in text if unicodedata.category(c) != 'Mn')
        text = re.sub(r'[^\w\s]', '', text)
        text = re.sub(r'\s+', ' ', text).strip()
        return text

    def expand_queries_batch(self, user_queries: List[str]) -> List[Dict]:
        """Batch process multiple queries"""
        return [self.expand_query(query) for query in user_queries]

    def get_stats(self) -> Dict:
        """Get statistics about FAQ database and matches"""
        total_faq = len(self.faq_database)
        total_variants = sum(len(faq['varianti']) for faq in self.faq_database)
        categories = list(set(faq['categoria'] for faq in self.faq_database))

        return {
            'faqCount': total_faq,
            'variantCount': total_variants,
            'averageVariantsPerFAQ': round(total_variants / total_faq, 2) if total_faq > 0 else 0,
            'similarityThreshold': f"{self.similarity_threshold * 100:.0f}%",
            'categories': categories,
            'categoryCount': len(categories)
        }

    def log(self, message: str):
        """Logging utility"""
        if self.enable_logging:
            print(f"[RAGQueryExpander] {message}")


# ========== EXAMPLE USAGE ==========
if __name__ == "__main__":
    print("\n========== RAG Query Expander (Python) - Test Suite ==========\n")

    expander = RAGQueryExpander()

    print("📊 Database Stats:")
    print(json.dumps(expander.get_stats(), indent=2, ensure_ascii=False))

    print("\n🧪 Test Cases:\n")

    test_queries = [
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
    ]

    for idx, query in enumerate(test_queries, 1):
        result = expander.expand_query(query)
        print(f"Test {idx}: \"{query}\"")
        print(f"  ✓ Expanded: {result['expanded']}")
        print(f"  ✓ Confidence: {result['confidence'] * 100:.2f}%")
        if result['expanded']:
            print(f"  ✓ Normalized: \"{result['normalized']}\"")
            print(f"  ✓ Category: {result['matchedFAQ']['categoria']}")
        print()
