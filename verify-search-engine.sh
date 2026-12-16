#!/bin/bash
# SEARCH ENGINE - INSTALLATION VERIFICATION SCRIPT
# Verifica che tutti i file del motore di ricerca siano stati correttamente creati
# Uso: bash verify-search-engine.sh

echo "=================================================="
echo "  ANB SEARCH ENGINE - Verification Script"
echo "  Data: Maggio 2026"
echo "=================================================="
echo ""

FILES_OK=0
FILES_MISSING=0

# Array di file da verificare
declare -a FILES=(
  "js/search-index.js"
  "js/search-engine.js"
  "js/search-ui.js"
  "css/search-styles.css"
  "search.html"
  "SEARCH_ENGINE_DOCUMENTATION.md"
  "SEARCH_INTEGRATION_SNIPPET.html"
)

echo "🔍 Verifico i file del motore di ricerca..."
echo ""

for file in "${FILES[@]}"
do
  if [ -f "$file" ]; then
    size=$(ls -lh "$file" | awk '{print $5}')
    echo "✅ $file ($size)"
    ((FILES_OK++))
  else
    echo "❌ $file - MANCANTE"
    ((FILES_MISSING++))
  fi
done

echo ""
echo "=================================================="
echo "📊 RISULTATI VERIFICA"
echo "=================================================="
echo "File presenti:  $FILES_OK"
echo "File mancanti:  $FILES_MISSING"
echo ""

if [ $FILES_MISSING -eq 0 ]; then
  echo "✅ TUTTI I FILE DEL MOTORE DI RICERCA SONO PRESENTI"
  echo ""
  echo "📋 PROSSIMI PASSI:"
  echo "1. Apri il file search.html nel browser per testare"
  echo "2. Aggiungi il snippet di integrazione alle pagine HTML:"
  echo "   - Copia il contenuto di: SEARCH_INTEGRATION_SNIPPET.html"
  echo "   - Incolla nel <head> di ogni pagina"
  echo "3. Testa le scorciatoie: Ctrl+/ per aprire ricerca"
  echo "4. Verifica in console (F12) che non ci siano errori"
  echo ""
  echo "📚 DOCUMENTAZIONE: Leggi SEARCH_ENGINE_DOCUMENTATION.md"
else
  echo "❌ ALCUNI FILE SONO MANCANTI"
  echo "Per favore, ricrea i file elencati sopra."
  exit 1
fi

echo "=================================================="
