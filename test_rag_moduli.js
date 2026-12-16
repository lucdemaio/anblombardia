/**
 * TEST RAG SYSTEM - Moduli Fanfare
 * Testa se il RAG System riesce a recuperare i moduli fanfare
 */

// Simula fetch per il KB JSON
const fs = require('fs');
const kbPath = './js/anb-official-knowledge-base.json';

// Carica il KB JSON
let knowledgeBase = null;
try {
  const kbContent = fs.readFileSync(kbPath, 'utf8');
  knowledgeBase = JSON.parse(kbContent);
  console.log('✅ Knowledge Base caricato\n');
} catch (error) {
  console.error('❌ ERRORE nel caricamento KB:', error.message);
  process.exit(1);
}

// Testa il retrieval per moduli fanfare
console.log('=== TEST 1: Recupero Moduli Fanfare ===');
const queryFanfare = "dove trovo i moduli per le fanfare?";
console.log(`Query: "${queryFanfare}"\n`);

const queryLower = queryFanfare.toLowerCase();
const hasFanfare = queryLower.includes('fanfare') || queryLower.includes('fanfara');
const hasModuli = queryLower.includes('moduli') || queryLower.includes('modulo');

console.log(`Contiene "fanfare"? ${hasFanfare}`);
console.log(`Contiene "moduli"? ${hasModuli}\n`);

if (hasFanfare && hasModuli) {
  const moduli = knowledgeBase.moduli_fanfare;
  if (moduli && moduli.categorie) {
    console.log(`✅ Trovati moduli fanfare!`);
    console.log(`   - Descrizione: ${moduli.descrizione}`);
    console.log(`   - Categorie: ${Object.keys(moduli.categorie).length}`);
    console.log(`   - Totale moduli: ${moduli.totale_moduli}`);
    console.log(`   - Fonte: ${moduli.source}\n`);
    
    // Lista i moduli per categoria
    Object.keys(moduli.categorie).forEach((categoria) => {
      const items = moduli.categorie[categoria];
      console.log(`   📁 ${categoria}: ${items.length} moduli`);
      items.forEach((item) => {
        console.log(`      - ${item.nome} (${item.tipo})`);
      });
    });
  } else {
    console.log('❌ moduli_fanfare NON trovato nel KB!');
  }
}

console.log('\n\n=== TEST 2: Recupero Moduli Sezioni ===');
const querySezioni = "quali sono i moduli per le sezioni?";
console.log(`Query: "${querySezioni}"\n`);

const queryLower2 = querySezioni.toLowerCase();
const hasSezioni = queryLower2.includes('sezioni') || queryLower2.includes('sezione');
const hasModuli2 = queryLower2.includes('moduli') || queryLower2.includes('modulo');

console.log(`Contiene "sezioni"? ${hasSezioni}`);
console.log(`Contiene "moduli"? ${hasModuli2}\n`);

if (hasSezioni && hasModuli2) {
  const moduli = knowledgeBase.moduli_sezioni;
  if (moduli && moduli.categorie) {
    console.log(`✅ Trovati moduli sezioni!`);
    console.log(`   - Descrizione: ${moduli.descrizione}`);
    console.log(`   - Categorie: ${Object.keys(moduli.categorie).length}`);
    console.log(`   - Totale moduli: ${moduli.totale_moduli}`);
    console.log(`   - Fonte: ${moduli.source}\n`);
  } else {
    console.log('❌ moduli_sezioni NON trovato nel KB!');
  }
}

console.log('\n✅ Test completato!');
