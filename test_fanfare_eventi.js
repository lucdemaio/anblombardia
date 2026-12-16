/**
 * TEST RAG SYSTEM - Fanfare Specifiche con Eventi
 */

const fs = require('fs');
const kbPath = './js/anb-official-knowledge-base.json';

let knowledgeBase = null;
try {
  const kbContent = fs.readFileSync(kbPath, 'utf8');
  knowledgeBase = JSON.parse(kbContent);
  console.log('✅ Knowledge Base caricato\n');
} catch (error) {
  console.error('❌ ERRORE nel caricamento KB:', error.message);
  process.exit(1);
}

// Test query su fanfara specifica
console.log('=== TEST: Domanda su Fanfara Lecco ===');
const query = "quando suona la fanfara di Lecco?";
console.log(`Query: "${query}"\n`);

const queryLower = query.toLowerCase();
const hasEventKeywords = queryLower.includes('quando') || queryLower.includes('suona') || queryLower.includes('evento');
const hasFanfare = queryLower.includes('fanfare') || queryLower.includes('fanfara');
const hasLecco = queryLower.includes('lecco');

console.log(`Contiene keyword evento? ${hasEventKeywords}`);
console.log(`Contiene "fanfare"? ${hasFanfare}`);
console.log(`Contiene "lecco"? ${hasLecco}\n`);

if (hasFanfare && hasEventKeywords && hasLecco) {
  const fanfareEventi = knowledgeBase.fanfare_eventi_dettagli?.fanfare_con_eventi || {};
  const fanfaraLecco = fanfareEventi["Fanfara di Lecco"];
  
  if (fanfaraLecco) {
    console.log(`✅ TROVATA Fanfara di Lecco!\n`);
    console.log(`Provincia: ${fanfaraLecco.provincia}`);
    console.log(`Numero di eventi: ${fanfaraLecco.eventi.length}\n`);
    
    console.log(`📅 Calendario degli appuntamenti 2026:`);
    fanfaraLecco.eventi.forEach((evento, idx) => {
      console.log(`\n${idx + 1}. ${evento.data}`);
      console.log(`   Evento: ${evento.evento}`);
      console.log(`   Luogo: ${evento.location}`);
      console.log(`   Descrizione: ${evento.descrizione}`);
    });
    
    console.log(`\nFonte: ${fanfaraLecco.source}`);
  } else {
    console.log('❌ Fanfara di Lecco non trovata nel KB!');
  }
}

// Test altre fanfare
console.log('\n\n=== TEST: Altre Fanfare Specifiche ===');
const fanfareEventi = knowledgeBase.fanfare_eventi_dettagli?.fanfare_con_eventi || {};
Object.keys(fanfareEventi).forEach((fanfaraName) => {
  const fanfara = fanfareEventi[fanfaraName];
  console.log(`• ${fanfaraName}: ${fanfara.eventi.length} eventi`);
});

console.log('\n✅ Test completato!');
