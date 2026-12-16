/**
 * DEBUG RAG SYSTEM - Testa il retrieval per fanfare specifiche
 */

const fs = require('fs');
const kbPath = './js/anb-official-knowledge-base.json';

let knowledgeBase = null;
try {
  const kbContent = fs.readFileSync(kbPath, 'utf8');
  knowledgeBase = JSON.parse(kbContent);
  console.log('✅ KB caricato\n');
} catch (error) {
  console.error('❌ ERRORE JSON:', error.message);
  process.exit(1);
}

// Simula il retrieve() del RAG System
const query = "quando suona la fanfara di Lecco?";
const queryLower = query.toLowerCase();

console.log(`=== DEBUG RETRIEVAL ===`);
console.log(`Query: "${query}"\n`);

// Check 1: Keyword riconoscimento
console.log(`STEP 1: Riconoscimento keywords`);
console.log(`  - Include "fanfare"? ${queryLower.includes('fanfera') || queryLower.includes('fanfara')}`);
console.log(`  - Include "quando"? ${queryLower.includes('quando')}`);
console.log(`  - Include "suona"? ${queryLower.includes('suona')}`);
console.log(`  - Include "lecco"? ${queryLower.includes('lecco')}\n`);

// Check 2: Condizioni del retrieval 7.5
const hasFanfare = queryLower.includes('fanfare') || queryLower.includes('fanfara');
const hasEventKeyword = queryLower.includes('quando') || queryLower.includes('suona') || queryLower.includes('evento') || 
                        queryLower.includes('esibizione') || queryLower.includes('concerti') || 
                        queryLower.includes('calendario') || queryLower.includes('appuntamenti') || queryLower.includes('data');
const hasLecco = queryLower.includes('lecco');

console.log(`STEP 2: Condizioni del Retrieval 7.5`);
console.log(`  - Has fanfare/fanfara? ${hasFanfare}`);
console.log(`  - Has event keyword (quando/suona/etc)? ${hasEventKeyword}`);
console.log(`  - Has lecco? ${hasLecco}\n`);

if (hasFanfare && hasEventKeyword && hasLecco) {
  console.log(`✅ PASS conditions! Cercando nei RETRIEVAL 7.5...\n`);
  
  const fanfareEventi = knowledgeBase.fanfare_eventi_dettagli?.fanfare_con_eventi || {};
  console.log(`Fanfare disponibili: ${Object.keys(fanfareEventi).length}`);
  console.log(`  - ${Object.keys(fanfareEventi).join(', ')}\n`);
  
  // Controlla se Lecco è trovata
  if (queryLower.includes('lecco')) {
    console.log(`Cercando "Lecco"...`);
    for (const [fanfaraName, fanfaraData] of Object.entries(fanfareEventi)) {
      const fanfaraLower = fanfaraName.toLowerCase();
      console.log(`  Checking: "${fanfaraName}" (${fanfaraLower})`);
      if (fanfaraLower.includes('lecco')) {
        console.log(`    ✅ TROVATA!\n`);
        console.log(`📋 Dettagli:`);
        console.log(`  Provincia: ${fanfaraData.provincia}`);
        console.log(`  Eventi: ${fanfaraData.eventi.length}`);
        fanfaraData.eventi.forEach((ev, i) => {
          console.log(`    ${i+1}. ${ev.data} - ${ev.evento} - ${ev.location}`);
        });
        break;
      }
    }
  }
} else {
  console.log(`❌ FAIL conditions!`);
  console.log(`  Needed: fanfare=${hasFanfare}, eventKeyword=${hasEventKeyword}, lecco=${hasLecco}`);
}

console.log('\n✅ Debug completato');
