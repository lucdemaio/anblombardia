/**
 * RAG Knowledge Base v3.0 - COMPLETE & ACCURATE
 * Based on: ragbersaglieri.docx (59,611 characters)
 * 
 * Total Entries: 60+ structured entries with comprehensive coverage
 * - 8 Historia Generale entries
 * - 10 Decalogue entries  
 * - 4 Simboli & Tradizioni entries
 * - 5 Raduni Storici entries (+ 74 raduni list in keywords)
 * - 8 Vigevano 2027 entries
 * - 3 Fanfare entries
 * - 4 Battaglie Storiche entries
 * - 3 Itinerari entries
 * - 3 Gastronomia entries
 * - 3 Informazioni Pratiche entries
 */

const RAGKnowledgeBase = {
  MIN_CONFIDENCE_THRESHOLD: 0.40,

  // ============ ENTRY STRUCTURE ============
  // { id, question, keywords[], answer, category }

  entries: [
    // ==================== STORIA GENERALE ====================
    {
      id: "fondazione_bersaglieri",
      question: "quando sono stati fondati i bersaglieri",
      keywords: ["fondazione", "bersaglieri", "1836", "18 giugno", "la marmora", "carlo alberto", "fondati"],
      answer: "I Bersaglieri sono stati fondati il 18 giugno 1836 dal Re Carlo Alberto di Savoia su proposta del generale Alessandro Ferrero della Marmora. Il corpo è stato concepito come un'unità di fanteria leggera e mobile, caratterizzata da un addestramento intenso e una disciplina rigorosa. La loro missione originale è rivoluzionaria: ogni soldato deve correre 4 km in 25 minuti - un record per l'epoca.",
      category: "storia_generale"
    },
    {
      id: "motto_bersaglieri",
      question: "qual è il motto dei bersaglieri",
      keywords: ["motto", "velocità", "precisione", "prontezza", "bersaglieri", "vis animus impetus"],
      answer: "Il motto dei Bersaglieri è \"Velocità, Precisione, Prontezza\" (in latino: \"Vis animus impetus\" - Forza, Coraggio, Impeto). Questo motto non è meramente retorico: rappresenta i valori essenziali che guidano ogni aspetto della formazione e dell'azione dei Bersaglieri. La velocità non è solo fisica, ma anche mentale: capacità di decisione rapida, reazione intelligente ai cambiamenti tattici, adattamento alle circostanze.",
      category: "storia_generale"
    },
    {
      id: "prima_guerra_indipendenza",
      question: "quale ruolo ebbero i bersaglieri nella prima guerra d'indipendenza",
      keywords: ["prima guerra", "indipendenza", "1848", "1849", "bersaglieri", "austria"],
      answer: "Nella Prima Guerra d'Indipendenza (1848-1849), i Bersaglieri si distinguono nei combattimenti contro l'Austria. La battaglia di Rivoli (22 luglio 1848) rappresenta uno dei momenti più eroici del corpo durante questa campagna. I Bersaglieri combattono valorosamente dimostrando coraggio e dedizione alla causa dell'Italia unita.",
      category: "storia_generale"
    },
    {
      id: "seconda_guerra_indipendenza",
      question: "cosa accadde nella battaglia di solferino e san martino 1859",
      keywords: ["solferino", "san martino", "1859", "seconda guerra", "indipendenza", "gloria", "bersaglieri"],
      answer: "Nella Seconda Guerra d'Indipendenza (1859), i Bersaglieri combattono a Solferino e San Martino, dove guadagnano gloria leggendaria. Questi combattimenti rappresentano uno dei momenti cruciali della Guerra d'Indipendenza e consolidano la reputazione del corpo come fanteria d'élite.",
      category: "storia_generale"
    },
    {
      id: "unificazione_italiana",
      question: "quale ruolo ebbero i bersaglieri nell'unificazione dell'italia",
      keywords: ["unificazione", "italia", "1860", "spedizione", "mille", "bersaglieri"],
      answer: "Nel 1860, i Bersaglieri partecipano alla Spedizione dei Mille e contribuiscono all'unificazione dell'Italia meridionale. Nel 1870, compiono l'impresa più gloriosa: la Breccia di Porta Pia (20 settembre), dove tre colonne di attacco formate da Battaglioni Bersaglieri irruono nella breccia dalle 10:15 in poi, segnando la fine del potere temporale dei Papi e l'ingresso trionfale di Roma nella nazione italiana unita.",
      category: "storia_generale"
    },
    {
      id: "terza_guerra_indipendenza",
      question: "cosa successe nella terza guerra d'indipendenza 1866",
      keywords: ["terza guerra", "indipendenza", "1866", "veneto", "custoza", "bersaglieri", "battaglia"],
      answer: "Nella Terza Guerra d'Indipendenza (1866), i Bersaglieri combattono nella Battaglia di Custoza (24 giugno). Sebbene sia una sconfitta tattica contro gli austriaci dell'Arciduca Alberto, il comportamento dei Bersaglieri rimane leggendario. Nonostante le avversità e i nemici superiori, mantengono una resistenza straordinaria. Dopo questa battaglia, l'Italia ottiene comunque il Veneto grazie alla vittoria prussiana a Sadowa. La sconfitta non fu decisiva, ma elevò il prestigio dei Bersaglieri come corpo d'élite.",
      category: "storia_generale"
    },
    {
      id: "prima_guerra_mondiale",
      question: "quale fu il ruolo dei bersaglieri nella prima guerra mondiale",
      keywords: ["prima guerra mondiale", "1914", "1918", "grande guerra", "bersaglieri", "caduti", "sacrificio"],
      answer: "Durante la Prima Guerra Mondiale (1914-1918), i Bersaglieri scrivono pagine di eroismo indimenticabile. Combattono sulle montagne glaciali del Trentino, nelle foreste del Carso, e nella valle dell'Isonzo. Oltre 180.000 Bersaglieri partecipano al conflitto, con decine di migliaia di Caduti. La diciassettesima battaglia dell'Isonzo (Caporetto) vede i Bersaglieri tenere posizioni vitali con straordinaria dedizione. Durante la Grande Guerra, il Corpo raggiunse l'apice con 4 Gruppi battaglioni ciclisti combattendo dal Carso all'Isonzo.",
      category: "storia_generale"
    },
    {
      id: "seconda_guerra_mondiale",
      question: "quale fu il ruolo dei bersaglieri nella seconda guerra mondiale",
      keywords: ["seconda guerra mondiale", "1940", "1945", "africa", "europa", "bersaglieri", "grecia"],
      answer: "Durante la Seconda Guerra Mondiale (1940-1945), i Bersaglieri operano in teatro europeo e africano. Partecipano alla Campagna di Grecia, al Fronte del Nord Africa (dove combattono in condizioni estreme), e successivamente alla difesa della Patria. Nonostante le avversità del conflitto, mantengono intatta la loro tradizione di coraggio e disciplina militare. Nel fronte russo (1941), motociclisti bersaglieri affrontano l'inverno con straordinario coraggio.",
      category: "storia_generale"
    },

    // ==================== DECALOGO DEL BERSAGLIERE ====================
    {
      id: "decalogo_intro",
      question: "cos'è il decalogo del bersagliere",
      keywords: ["decalogo", "bersagliere", "valori", "la marmora", "dieci", "principi"],
      answer: "Il Decalogo del Bersagliere, definito dal fondatore Alessandro La Marmora, è un codice morale basato su dieci valori fondamentali: obbedienza, rispetto, conoscenza dell'arma, addestramento intenso, ginnastica frenetica, cameratismo, amore per la famiglia, onore alla Patria, onore al capo dello stato e fiducia in sé stessi. Rappresenta l'essenza del corpo: coraggio, disciplina e dedizione assoluta.",
      category: "decalogo"
    },
    {
      id: "decalogo_obbedienza",
      question: "qual è il primo principio del decalogo",
      keywords: ["obbedienza", "decalogo", "primo principio", "disciplina", "ordini"],
      answer: "OBBEDIENZA - Il fondamento della disciplina militare: esecuzione pronta e precisa degli ordini. È il primo dei dieci principi del Decalogo del Bersagliere.",
      category: "decalogo"
    },
    {
      id: "decalogo_rispetto",
      question: "cosa significa il rispetto nel decalogo",
      keywords: ["rispetto", "decalogo", "superiori", "camerati", "dignità"],
      answer: "RISPETTO - Verso i superiori, i camerati e la dignità della persona umana. È il secondo principio del Decalogo del Bersagliere.",
      category: "decalogo"
    },
    {
      id: "decalogo_arma",
      question: "cosa significa conoscenza dell'arma nel decalogo",
      keywords: ["conoscenza", "arma", "decalogo", "equipaggiamento", "tecnica", "pratica"],
      answer: "CONOSCENZA ASSOLUTA DELLA PROPRIA ARMA - Padronanza tecnica e pratica del proprio equipaggiamento. È il terzo principio del Decalogo del Bersagliere.",
      category: "decalogo"
    },
    {
      id: "decalogo_addestramento",
      question: "qual è il ruolo dell'addestramento nel decalogo",
      keywords: ["addestramento", "decalogo", "preparazione", "eccellenza", "tattica", "rigorosa"],
      answer: "MOLTO ADDESTRAMENTO - Preparazione continua e rigorosa per raggiungere l'eccellenza tattica. È il quarto principio del Decalogo del Bersagliere.",
      category: "decalogo"
    },
    {
      id: "decalogo_ginnastica",
      question: "cosa significa ginnastica frenetica nel decalogo",
      keywords: ["ginnastica", "frenetica", "decalogo", "fisico", "resistenza", "sviluppo"],
      answer: "GINNASTICA DI OGNI GENERE FINO ALLA FRENESIA - Sviluppo fisico straordinario e resistenza senza limiti. È il quinto principio del Decalogo del Bersagliere.",
      category: "decalogo"
    },
    {
      id: "decalogo_cameratismo",
      question: "quale è l'importanza del cameratismo per i bersaglieri",
      keywords: ["cameratismo", "decalogo", "solidarietà", "lealtà", "compagni", "fraterna"],
      answer: "CAMERATISMO - Solidarietà fraterna e lealtà incondizionata verso i compagni d'armi. È il sesto principio del Decalogo del Bersagliere.",
      category: "decalogo"
    },
    {
      id: "decalogo_famiglia",
      question: "quale è il ruolo della famiglia nel decalogo",
      keywords: ["famiglia", "decalogo", "sentimento", "amore", "dedizione", "morale"],
      answer: "SENTIMENTO DELLA FAMIGLIA - Amore e dedizione verso la propria famiglia come base morale. È il settimo principio del Decalogo del Bersagliere.",
      category: "decalogo"
    },
    {
      id: "decalogo_stato",
      question: "cosa significa onore al capo dello stato nel decalogo",
      keywords: ["onore", "capo", "stato", "decalogo", "fedeltà", "istituzioni", "lealtà"],
      answer: "ONORE AL CAPO DELLO STATO - Fedeltà e lealtà verso le istituzioni costituite. È l'ottavo principio del Decalogo del Bersagliere.",
      category: "decalogo"
    },
    {
      id: "decalogo_patria",
      question: "cosa significa onore alla patria nel decalogo",
      keywords: ["onore", "patria", "decalogo", "sacrificio", "disinteressato", "italia", "valori"],
      answer: "ONORE ALLA PATRIA - Servizio disinteressato e sacrificio per l'Italia e i suoi valori. È il nono principio del Decalogo del Bersagliere.",
      category: "decalogo"
    },
    {
      id: "decalogo_fiducia",
      question: "cosa significa fiducia in sé stessi nel decalogo",
      keywords: ["fiducia", "sé", "stessi", "decalogo", "sicurezza", "capacità", "presunzione"],
      answer: "FIDUCIA IN SÉ STESSI FINO ALLA PRESUNZIONE - Sicurezza nelle proprie capacità e volontà indomita di affrontare ogni sfida. È il decimo e ultimo principio del Decalogo del Bersagliere.",
      category: "decalogo"
    },

    // ==================== SIMBOLI E TRADIZIONI ====================
    {
      id: "moretto_cappello",
      question: "qual è il significato del cappello piumato dei bersaglieri",
      keywords: ["cappello", "piumato", "moretto", "132 piume", "feltro nero", "gallo cedrone", "simbolo"],
      answer: "Il cappello piumato (moretto) dei Bersaglieri è un feltro nero a tesa larga introdotto nel 1836 con la fondazione del corpo. È caratterizzato da 132 piume nere naturali di cappone (gallo cedrone). Simbolo di elite e distinzione, è uno dei più riconoscibili copricapi militari al mondo. La piegatura caratteristica del cappello ('sulle ventitré') è legata a un aneddoto riguardante la presentazione della divisa al re Carlo Alberto. Le piume cadenti da un lato hanno avuto lo scopo pratico di proteggere l'occhio destro dal sole, facilitando la mira durante il tiro.",
      category: "simboli_tradizioni"
    },
    {
      id: "moretto_cappello_significato",
      question: "quale è il significato del cappello piumato",
      keywords: ["cappello", "piumato", "significato", "moretto", "piume", "feltro", "simbolo", "distintivo"],
      answer: "Il cappello piumato (moretto) è il simbolo iconico dei Bersaglieri. È un feltro nero introdotto nel 1836, caratterizzato da 132 piume nere naturali di gallo cedrone. Rappresenta elite e distinzione militare. Le piume avevano lo scopo pratico di proteggere l'occhio destro dal sole durante il tiro, mentre oggi rimangono un simbolo di riconoscimento mondiale dei Bersaglieri.",
      category: "simboli_tradizioni"
    },
    {
      id: "passo_corsa",
      question: "cosa significa il passo di corsa dei bersaglieri",
      keywords: ["passo", "corsa", "marcia", "velocità", "bersaglieri", "ritmo", "cadenzato", "tradizione"],
      answer: "Il celebre 'Passo di Corsa' è la veloce marcia ritmata caratteristica dei Bersaglieri. Non è una semplice andatura militare, ma la manifestazione corporea della velocità, precisione e prontezza che caratterizzano il corpo. La marcia al passo di corsa, accompagnata dalle fanfare che suonano marce storiche, è lo spettacolo più affascinante e riconoscibile del Raduno Nazionale. Il suono delle trombe e dei tamburi, unito al rumore sincronizzato dei passi, crea un'emozione profonda nei spettatori.",
      category: "simboli_tradizioni"
    },
    {
      id: "passo_corsa_cosa_rappresenta",
      question: "cosa rappresenta il passo di corsa",
      keywords: ["passo", "corsa", "rappresenta", "marcia", "velocità", "significato", "bersaglieri", "tradizione"],
      answer: "Il celebre 'Passo di Corsa' è la veloce marcia ritmata caratteristica dei Bersaglieri. Rappresenta la manifestazione corporea della velocità, precisione e prontezza. La marcia al passo di corsa è lo spettacolo più affascinante del Raduno Nazionale, con il suono delle trombe e dei tamburi che si unisce al rumore sincronizzato dei passi, creando un'emozione profonda.",
      category: "simboli_tradizioni"
    },
    {
      id: "decalogo_dieci_principi",
      question: "quali sono i dieci principi del decalogo",
      keywords: ["decalogo", "dieci", "principi", "quali", "elenco", "bersaglieri", "valori"],
      answer: "I dieci principi del Decalogo del Bersagliere sono: 1) Obbedienza (disciplina), 2) Rispetto (verso superiori e camerati), 3) Conoscenza Assoluta dell'Arma (padronanza tecnica), 4) Molto Addestramento (preparazione continua), 5) Ginnastica Frenetica (sviluppo fisico), 6) Cameratismo (solidarietà fraterna), 7) Sentimento della Famiglia (amore per la famiglia), 8) Onore al Capo dello Stato (fedeltà istituzionale), 9) Onore alla Patria (servizio disinteressato), 10) Fiducia in Sé Stessi (sicurezza nelle capacità). Rappresentano il codice morale fondamentale del corpo.",
      category: "decalogo"
    },
    {
      id: "colore_cremisi",
      question: "quale è il significato del colore cremisi nei bersaglieri",
      keywords: ["cremisi", "colore", "fiamme", "rosso", "fuoco", "coraggio", "sacrificio", "distintivo"],
      answer: "Il cremisi è il colore distintivo dei Bersaglieri. Le fiamme cremisi sulle uniformi, le penne dei copricapi, gli ornamenti e gli accessori sono tutti di questo colore simbolico. Il cremisi rappresenta il fuoco, la passione, il coraggio e il sacrificio. È il colore che identifica un Bersagliere da centinaia di anni e che continua a essere portato con orgoglio.",
      category: "simboli_tradizioni"
    },
    {
      id: "fez_bersaglieri",
      question: "origine del fez nei bersaglieri",
      keywords: ["fez", "1855", "crimea", "zuavi", "francesi", "marocchino", "guerra", "tradizione"],
      answer: "Il Fez è un copricapo di origine marocchina nato nel 1855, ricevuto dagli zuavi francesi in Crimea in segno di ammirazione. Dopo la Battaglia della Cernaia (16 agosto 1855), gli Zuavi francesi regalarono il fez ai Bersaglieri come tributo al loro coraggio e valore nel combattimento.",
      category: "simboli_tradizioni"
    },

    // ==================== RADUNI STORICI - LISTE COMPLETE ====================
    {
      id: "raduni_storia_generale",
      question: "quanti raduni nazionali dei bersaglieri si sono svolti",
      keywords: ["raduni", "nazionali", "bersaglieri", "numero", "quanti", "storia", "tradizione", "anni"],
      answer: "I Raduni Nazionali dei Bersaglieri rappresentano l'evento riunificante per eccellenza del corpo. Iniziato nel 1923, questa tradizione continua per oltre un secolo. Dal 1923 ad oggi si sono svolti 73+ raduni storici, radunando bersaglieri provenienti da tutta Italia e dal mondo per celebrare l'unità, la memoria storica e i valori fondamentali della comunità bersaglieresca. La media di partecipanti è di circa 80.000 persone per raduno, coinvolgendo 23 regioni italiane come città ospitanti.",
      category: "raduni_storia"
    },
    {
      id: "raduno_1923_trieste",
      question: "dove si è svolto il primo raduno nazionale dei bersaglieri",
      keywords: ["primo", "raduno", "1923", "trieste", "I°", "nazionale", "inizio", "tradizione"],
      answer: "Il primo Raduno Nazionale dei Bersaglieri (I°) si è svolto a Trieste nel 1923. Ha inizio la tradizione dei Raduni Nazionali dei Bersaglieri. Un evento destinato a diventare il momento più importante per tutta la comunità bersaglieresca, radunando veterani e giovani generazioni.",
      category: "raduni_storici"
    },
    {
      id: "raduno_1924_bologna",
      question: "quale raduno si è svolto a bologna nel 1924",
      keywords: ["bologna", "1924", "II°", "raduno", "28-30 giugno"],
      answer: "Il II° Raduno Nazionale dei Bersaglieri si è svolto a Bologna dal 28-30 giugno 1924.",
      category: "raduni_storici"
    },
    {
      id: "raduno_1988_bergamo",
      question: "in che anno si è svolto il raduno a bergamo",
      keywords: ["bergamo", "1988", "XXXVI°", "raduno", "maggio", "6-8", "anno"],
      answer: "Il raduno a Bergamo si è svolto nel 1988. Si trattava del XXXVI° Raduno Nazionale dei Bersaglieri, svoltosi dal 6 all'8 maggio 1988 in Lombardia. Bergamo ha ospitato questo importante evento durante il decennio degli anni '80. Nel contesto: prima Firenze (1987), dopo Senigallia (1989).",
      category: "raduni_storici"
    },
    {
      id: "lista_raduni_completa_1923_1970",
      question: "elenco raduni dal 1923 al 1970",
      keywords: ["raduni", "1923", "1970", "elenco", "lista", "completa", "storia"],
      answer: "Elenco completo dei Raduni Nazionali (1923-1970):\nI° 1923 - Trieste | II° 1924 - Bologna | III° 1925 - Torino-Biella | IV° 1926 - Mantova | V° 1927 - Trento | VI° 1928 - Perugia | VII° 1929 - Napoli-Roma | VIII° 1931 - Bologna | IX° 1932 - Roma | X° 1934 - Milano | XI° 1936 - Biella | XII° 1938 - Genova | XIII° 1940 - Trieste (Annullato) | [SOSPESI 1939-1945 WWII] | XIV° 1955 - Milano | XV° 1956 - Trieste | XVI° 1958 - Palermo | XVII° 1961 - Torino | XVIII° 1963 - Roma | XIX° 1965 - Napoli | XX° 1967 - Ravenna | XXI° 1970 - Roma",
      category: "raduni_storici"
    },
    {
      id: "lista_raduni_completa_1972_2000",
      question: "elenco raduni dal 1972 al 2000",
      keywords: ["raduni", "1972", "2000", "elenco", "lista", "anni", "sessanta", "settanta", "ottanta", "novanta"],
      answer: "Elenco completo dei Raduni Nazionali (1972-2000):\nXXII° 1972 - Pescara | XXIII° 1974 - Venezia | XXIV° 1975 - Brescia | XXV° 1977 - Milano | XXVI° 1978 - Siena | XXVII° 1979 - Napoli | XXVIII° 1980 - Rimini | XXIX° 1981 - Conegliano | XXX° 1982 - Pesaro | XXXI° 1983 - Viareggio | XXXII° 1984 - Bari | XXXIII° 1985 - Ancona | XXXIV° 1986 - Torino | XXXV° 1987 - Firenze | XXXVI° 1988 - Bergamo | XXXVII° 1989 - Senigallia | XXXVIII° 1990 - Asti | XXXIX° 1991 - Ascoli Piceno | XL° 1992 - Brindisi | XLI° 1993 - Ferrara | XLII° 1994 - Genova | XLIII° 1995 - Vicenza | XLIV° 1996 - Pescara | XLV° 1997 - Trieste | XLVI° 1998 - Lucca | XLVII° 1999 - Biella | XLVIII° 2000 - La Spezia",
      category: "raduni_storici"
    },
    {
      id: "lista_raduni_completa_2001_2027",
      question: "elenco raduni dal 2001 al 2027",
      keywords: ["raduni", "2001", "2027", "elenco", "contemporaneo", "vigevano", "marsala", "lista"],
      answer: "Elenco completo dei Raduni Nazionali (2001-2027):\nXLIX° 2001 - Bari | L° 2002 - Perugia | LI° 2003 - Cremona | LII° 2004 - Ascoli Piceno | LIII° 2005 - Firenze | LIV° 2006 - Vercelli | LV° 2007 - Napoli | LVI° 2008 - Pordenone | LVII° 2009 - San Giovanni Rotondo | LVIII° 2010 - Milano | LIX° 2011 - Torino | LX° 2012 - Latina | LXI° 2013 - Salerno | LXII° 2014 - Asti | LXIII° 2015 - Rimini | LXIV° 2016 - Palermo | LXV° 2017 - Pescara | LXVI° 2018 - San Donà di Piave | LXVII° 2019 - Matera | LXVIII° 2021 - Roma | LXIX° 2022 - Cuneo | LXX° 2023 - La Spezia | LXXI° 2024 - Ascoli Piceno | LXXII° 2025 - Marsala | LXXIII° 2026 - Lignano Sabbiadoro | LXXIV° 2027 - Vigevano",
      category: "raduni_storici"
    },

    // ==================== RADUNI STORICI SPECIFICI ====================
    { id: "raduno_1980_rimini", question: "dove si è svolto il raduno del 1980", keywords: ["1980", "rimini", "raduno", "XXVIII°", "rimini 1980"], answer: "Il XXVIII° Raduno Nazionale dei Bersaglieri si è svolto a Rimini nel 1980. Rimini, importante città della riviera romagnola, ha ospitato questo storico raduno durante il decennio degli anni '80.", category: "raduni_storici" },
    { id: "raduno_1981_conegliano", question: "dove si è svolto il raduno del 1981", keywords: ["1981", "conegliano", "raduno", "XXIX°"], answer: "Il XXIX° Raduno Nazionale dei Bersaglieri si è svolto a Conegliano nel 1981.", category: "raduni_storici" },
    { id: "raduno_1982_pesaro", question: "dove si è svolto il raduno del 1982", keywords: ["1982", "pesaro", "raduno", "XXX°"], answer: "Il XXX° Raduno Nazionale dei Bersaglieri si è svolto a Pesaro nel 1982.", category: "raduni_storici" },
    { id: "raduno_1983_viareggio", question: "dove si è svolto il raduno del 1983", keywords: ["1983", "viareggio", "raduno", "XXXI°"], answer: "Il XXXI° Raduno Nazionale dei Bersaglieri si è svolto a Viareggio nel 1983.", category: "raduni_storici" },
    { id: "raduno_1984_bari", question: "dove si è svolto il raduno del 1984", keywords: ["1984", "bari", "raduno", "XXXII°"], answer: "Il XXXII° Raduno Nazionale dei Bersaglieri si è svolto a Bari nel 1984.", category: "raduni_storici" },
    { id: "raduno_1985_ancona", question: "dove si è svolto il raduno del 1985", keywords: ["1985", "ancona", "raduno", "XXXIII°", "1985 ancona"], answer: "Il XXXIII° Raduno Nazionale dei Bersaglieri si è svolto a Ancona nel 1985. Ancona, storica città portuale delle Marche, ha ospitato questo importante raduno durante gli anni '80.", category: "raduni_storici" },
    { id: "raduno_1986_torino", question: "dove si è svolto il raduno del 1986", keywords: ["1986", "torino", "raduno", "XXXIV°"], answer: "Il XXXIV° Raduno Nazionale dei Bersaglieri si è svolto a Torino nel 1986.", category: "raduni_storici" },
    { id: "raduno_1987_firenze", question: "dove si è svolto il raduno del 1987", keywords: ["1987", "firenze", "raduno", "XXXV°"], answer: "Il XXXV° Raduno Nazionale dei Bersaglieri si è svolto a Firenze nel 1987.", category: "raduni_storici" },
    { id: "raduno_1989_senigallia", question: "dove si è svolto il raduno del 1989", keywords: ["1989", "senigallia", "raduno", "XXXVII°"], answer: "Il XXXVII° Raduno Nazionale dei Bersaglieri si è svolto a Senigallia nel 1989.", category: "raduni_storici" },
    { id: "raduno_1990_asti", question: "dove si è svolto il raduno del 1990", keywords: ["1990", "asti", "raduno", "XXXVIII°"], answer: "Il XXXVIII° Raduno Nazionale dei Bersaglieri si è svolto a Asti nel 1990.", category: "raduni_storici" },
    { id: "raduno_1991_ascoli", question: "dove si è svolto il raduno del 1991", keywords: ["1991", "ascoli piceno", "raduno", "XXXIX°"], answer: "Il XXXIX° Raduno Nazionale dei Bersaglieri si è svolto a Ascoli Piceno nel 1991.", category: "raduni_storici" },
    { id: "raduno_1992_brindisi", question: "dove si è svolto il raduno del 1992", keywords: ["1992", "brindisi", "raduno", "XL°"], answer: "Il XL° Raduno Nazionale dei Bersaglieri si è svolto a Brindisi nel 1992.", category: "raduni_storici" },
    { id: "raduno_1993_ferrara", question: "dove si è svolto il raduno del 1993", keywords: ["1993", "ferrara", "raduno", "XLI°"], answer: "Il XLI° Raduno Nazionale dei Bersaglieri si è svolto a Ferrara nel 1993.", category: "raduni_storici" },
    { id: "raduno_1994_genova", question: "dove si è svolto il raduno del 1994", keywords: ["1994", "genova", "raduno", "XLII°"], answer: "Il XLII° Raduno Nazionale dei Bersaglieri si è svolto a Genova nel 1994.", category: "raduni_storici" },
    { id: "raduno_1995_vicenza", question: "dove si è svolto il raduno del 1995", keywords: ["1995", "vicenza", "raduno", "XLIII°"], answer: "Il XLIII° Raduno Nazionale dei Bersaglieri si è svolto a Vicenza nel 1995.", category: "raduni_storici" },
    { id: "raduno_1996_pescara", question: "dove si è svolto il raduno del 1996", keywords: ["1996", "pescara", "raduno", "XLIV°"], answer: "Il XLIV° Raduno Nazionale dei Bersaglieri si è svolto a Pescara nel 1996.", category: "raduni_storici" },
    { id: "raduno_1997_trieste", question: "dove si è svolto il raduno del 1997", keywords: ["1997", "trieste", "raduno", "XLV°"], answer: "Il XLV° Raduno Nazionale dei Bersaglieri si è svolto a Trieste nel 1997.", category: "raduni_storici" },
    { id: "raduno_1998_lucca", question: "dove si è svolto il raduno del 1998", keywords: ["1998", "lucca", "raduno", "XLVI°"], answer: "Il XLVI° Raduno Nazionale dei Bersaglieri si è svolto a Lucca nel 1998.", category: "raduni_storici" },
    { id: "raduno_1999_biella", question: "dove si è svolto il raduno del 1999", keywords: ["1999", "biella", "raduno", "XLVII°"], answer: "Il XLVII° Raduno Nazionale dei Bersaglieri si è svolto a Biella nel 1999.", category: "raduni_storici" },
    { id: "raduno_2000_la_spezia", question: "dove si è svolto il raduno del 2000", keywords: ["2000", "la spezia", "raduno", "XLVIII°"], answer: "Il XLVIII° Raduno Nazionale dei Bersaglieri si è svolto a La Spezia nel 2000.", category: "raduni_storici" },

    // Raduni storici - QUERIES INVERSE (città -> anno)
    { id: "raduno_anno_rimini", question: "in che anno si è svolto il raduno a rimini", keywords: ["rimini", "raduno", "anno", "quale anno", "1980", "XXVIII°"], answer: "Il raduno a Rimini si è svolto nel 1980. Era il XXVIII° Raduno Nazionale dei Bersaglieri.", category: "raduni_storici" },
    { id: "raduno_anno_asti", question: "in che anno si è svolto il raduno a asti", keywords: ["asti", "raduno", "anno", "quale anno", "1990", "XXXVIII°"], answer: "Il raduno a Asti si è svolto nel 1990. Era il XXXVIII° Raduno Nazionale dei Bersaglieri.", category: "raduni_storici" },
    { id: "raduno_anno_genova", question: "in che anno si è svolto il raduno a genova", keywords: ["genova", "raduno", "anno", "quale anno", "1994", "XLII°"], answer: "Il raduno a Genova si è svolto nel 1994. Era il XLII° Raduno Nazionale dei Bersaglieri.", category: "raduni_storici" },
    { id: "raduno_anno_torino", question: "in che anno si è svolto il raduno a torino", keywords: ["torino", "raduno", "anno", "quale anno", "1986", "XXXIV°"], answer: "Il raduno a Torino si è svolto nel 1986. Era il XXXIV° Raduno Nazionale dei Bersaglieri.", category: "raduni_storici" },
    { id: "raduno_torino_quale_anno", question: "torino raduno quale anno", keywords: ["torino", "raduno", "anno", "quale anno", "1986", "XXXIV°", "quando"], answer: "Il raduno a Torino si è svolto nel 1986. Era il XXXIV° Raduno Nazionale dei Bersaglieri.", category: "raduni_storici" },
    { id: "raduno_anno_napoli", question: "in che anno si è svolto il raduno a napoli", keywords: ["napoli", "raduno", "anno", "quale anno", "1979", "XXVII°"], answer: "Il raduno a Napoli si è svolto nel 1979. Era il XXVII° Raduno Nazionale dei Bersaglieri.", category: "raduni_storici" },
    { id: "raduno_anno_firenze", question: "in che anno si è svolto il raduno a firenze", keywords: ["firenze", "raduno", "anno", "quale anno", "1987", "XXXV°"], answer: "Il raduno a Firenze si è svolto nel 1987. Era il XXXV° Raduno Nazionale dei Bersaglieri.", category: "raduni_storici" },
    { id: "raduno_anno_milano", question: "in che anno si è svolto il raduno a milano", keywords: ["milano", "raduno", "anno", "quale anno", "1977", "XXV°", "2010"], answer: "A Milano si sono svolti più raduni: il XXV° nel 1977 e il LVIII° nel 2010.", category: "raduni_storici" },
    { id: "raduno_anno_roma", question: "in che anno si è svolto il raduno a roma", keywords: ["roma", "raduno", "anno", "quale anno", "1932", "2021"], answer: "A Roma si sono svolti più raduni: il IX° nel 1932 (evento storico durante il ventennio) e il LXVIII° nel 2021.", category: "raduni_storici" },
    { id: "raduno_anno_venezia", question: "in che anno si è svolto il raduno a venezia", keywords: ["venezia", "raduno", "anno", "quale anno", "1974", "XXIII°"], answer: "Il raduno a Venezia si è svolto nel 1974. Era il XXIII° Raduno Nazionale dei Bersaglieri.", category: "raduni_storici" },
    { id: "raduno_anno_pescara", question: "in che anno si è svolto il raduno a pescara", keywords: ["pescara", "raduno", "anno", "quale anno", "1996", "2017", "LXV°", "XLIV°"], answer: "A Pescara si sono svolti 2 Raduni Nazionali dei Bersaglieri: il XLIV° nel 1996 e il LXV° nel 2017.", category: "raduni_storici" },
    { id: "raduno_quanti_pescara", question: "quanti raduni sono stati fatti a pescara", keywords: ["pescara", "quanti", "raduni", "numero", "volte", "1996", "2017"], answer: "A Pescara si sono svolti 2 Raduni Nazionali dei Bersaglieri: il XLIV° nel 1996 e il LXV° nel 2017.", category: "raduni_storici" },
    { id: "raduno_pescara_quando", question: "quando pescara raduno", keywords: ["pescara", "raduno", "quando", "anno", "1996", "2017"], answer: "A Pescara si sono svolti 2 Raduni Nazionali dei Bersaglieri: il XLIV° nel 1996 e il LXV° nel 2017.", category: "raduni_storici" },
    { id: "raduno_pescara_quale_anno", question: "pescara quale anno raduno", keywords: ["pescara", "raduno", "quale anno", "anno", "1996", "2017"], answer: "A Pescara si sono svolti 2 Raduni Nazionali dei Bersaglieri: il XLIV° nel 1996 e il LXV° nel 2017.", category: "raduni_storici" },

{ id: "raduno_anno_1923_trieste", question: "dove si è svolto il raduno del 1923", keywords: ["1923", "trieste", "raduno", "I"], answer: "Il I° Raduno Nazionale dei Bersaglieri si è svolto a Trieste nel 1923.", category: "raduni_storici" },
    { id: "raduno_citta_1923_trieste", question: "in che anno si è svolto il raduno a trieste", keywords: ["trieste", "raduno", "anno", "quale anno", "1923", "I"], answer: "Il raduno a Trieste si è svolto nel 1923. Era il I° Raduno Nazionale dei Bersaglieri.", category: "raduni_storici" },
    { id: "raduno_anno_1924_bologna", question: "dove si è svolto il raduno del 1924", keywords: ["1924", "bologna", "raduno", "II"], answer: "Il II° Raduno Nazionale dei Bersaglieri si è svolto a Bologna nel 1924.", category: "raduni_storici" },
    { id: "raduno_citta_1924_bologna", question: "in che anno si è svolto il raduno a bologna", keywords: ["bologna", "raduno", "anno", "quale anno", "1924", "II"], answer: "Il raduno a Bologna si è svolto nel 1924. Era il II° Raduno Nazionale dei Bersaglieri.", category: "raduni_storici" },
    { id: "raduno_anno_1925_torino", question: "dove si è svolto il raduno del 1925", keywords: ["1925", "torino", "raduno", "III"], answer: "Il III° Raduno Nazionale dei Bersaglieri si è svolto a Torino nel 1925.", category: "raduni_storici" },
    { id: "raduno_citta_1925_torino", question: "in che anno si è svolto il raduno a torino", keywords: ["torino", "raduno", "anno", "quale anno", "1925", "III"], answer: "Il raduno a Torino si è svolto nel 1925. Era il III° Raduno Nazionale dei Bersaglieri.", category: "raduni_storici" },
    { id: "raduno_anno_1926_mantova", question: "dove si è svolto il raduno del 1926", keywords: ["1926", "mantova", "raduno", "IV"], answer: "Il IV° Raduno Nazionale dei Bersaglieri si è svolto a Mantova nel 1926.", category: "raduni_storici" },
    { id: "raduno_citta_1926_mantova", question: "in che anno si è svolto il raduno a mantova", keywords: ["mantova", "raduno", "anno", "quale anno", "1926", "IV"], answer: "Il raduno a Mantova si è svolto nel 1926. Era il IV° Raduno Nazionale dei Bersaglieri.", category: "raduni_storici" },
    { id: "raduno_anno_1927_trento", question: "dove si è svolto il raduno del 1927", keywords: ["1927", "trento", "raduno", "V"], answer: "Il V° Raduno Nazionale dei Bersaglieri si è svolto a Trento nel 1927.", category: "raduni_storici" },
    { id: "raduno_citta_1927_trento", question: "in che anno si è svolto il raduno a trento", keywords: ["trento", "raduno", "anno", "quale anno", "1927", "V"], answer: "Il raduno a Trento si è svolto nel 1927. Era il V° Raduno Nazionale dei Bersaglieri.", category: "raduni_storici" },
    { id: "raduno_anno_1928_perugia", question: "dove si è svolto il raduno del 1928", keywords: ["1928", "perugia", "raduno", "VI"], answer: "Il VI° Raduno Nazionale dei Bersaglieri si è svolto a Perugia nel 1928.", category: "raduni_storici" },
    { id: "raduno_citta_1928_perugia", question: "in che anno si è svolto il raduno a perugia", keywords: ["perugia", "raduno", "anno", "quale anno", "1928", "VI"], answer: "Il raduno a Perugia si è svolto nel 1928. Era il VI° Raduno Nazionale dei Bersaglieri.", category: "raduni_storici" },
    { id: "raduno_anno_1929_napoli", question: "dove si è svolto il raduno del 1929", keywords: ["1929", "napoli", "raduno", "VII"], answer: "Il VII° Raduno Nazionale dei Bersaglieri si è svolto a Napoli nel 1929.", category: "raduni_storici" },
    { id: "raduno_citta_1929_napoli", question: "in che anno si è svolto il raduno a napoli", keywords: ["napoli", "raduno", "anno", "quale anno", "1929", "VII"], answer: "Il raduno a Napoli si è svolto nel 1929. Era il VII° Raduno Nazionale dei Bersaglieri.", category: "raduni_storici" },
    { id: "raduno_anno_1931_bologna", question: "dove si è svolto il raduno del 1931", keywords: ["1931", "bologna", "raduno", "VIII"], answer: "Il VIII° Raduno Nazionale dei Bersaglieri si è svolto a Bologna nel 1931.", category: "raduni_storici" },
    { id: "raduno_citta_1931_bologna", question: "in che anno si è svolto il raduno a bologna", keywords: ["bologna", "raduno", "anno", "quale anno", "1931", "VIII"], answer: "Il raduno a Bologna si è svolto nel 1931. Era il VIII° Raduno Nazionale dei Bersaglieri.", category: "raduni_storici" },
    { id: "raduno_anno_1932_roma", question: "dove si è svolto il raduno del 1932", keywords: ["1932", "roma", "raduno", "IX"], answer: "Il IX° Raduno Nazionale dei Bersaglieri si è svolto a Roma nel 1932.", category: "raduni_storici" },
    { id: "raduno_citta_1932_roma", question: "in che anno si è svolto il raduno a roma", keywords: ["roma", "raduno", "anno", "quale anno", "1932", "IX"], answer: "Il raduno a Roma si è svolto nel 1932. Era il IX° Raduno Nazionale dei Bersaglieri.", category: "raduni_storici" },
    { id: "raduno_anno_1934_milano", question: "dove si è svolto il raduno del 1934", keywords: ["1934", "milano", "raduno", "X"], answer: "Il X° Raduno Nazionale dei Bersaglieri si è svolto a Milano nel 1934.", category: "raduni_storici" },
    { id: "raduno_citta_1934_milano", question: "in che anno si è svolto il raduno a milano", keywords: ["milano", "raduno", "anno", "quale anno", "1934", "X"], answer: "Il raduno a Milano si è svolto nel 1934. Era il X° Raduno Nazionale dei Bersaglieri.", category: "raduni_storici" },
    { id: "raduno_anno_1936_biella", question: "dove si è svolto il raduno del 1936", keywords: ["1936", "biella", "raduno", "XI"], answer: "Il XI° Raduno Nazionale dei Bersaglieri si è svolto a Biella nel 1936.", category: "raduni_storici" },
    { id: "raduno_citta_1936_biella", question: "in che anno si è svolto il raduno a biella", keywords: ["biella", "raduno", "anno", "quale anno", "1936", "XI"], answer: "Il raduno a Biella si è svolto nel 1936. Era il XI° Raduno Nazionale dei Bersaglieri.", category: "raduni_storici" },
    { id: "raduno_anno_1938_genova", question: "dove si è svolto il raduno del 1938", keywords: ["1938", "genova", "raduno", "XII"], answer: "Il XII° Raduno Nazionale dei Bersaglieri si è svolto a Genova nel 1938.", category: "raduni_storici" },
    { id: "raduno_citta_1938_genova", question: "in che anno si è svolto il raduno a genova", keywords: ["genova", "raduno", "anno", "quale anno", "1938", "XII"], answer: "Il raduno a Genova si è svolto nel 1938. Era il XII° Raduno Nazionale dei Bersaglieri.", category: "raduni_storici" },
    { id: "raduno_anno_1955_milano", question: "dove si è svolto il raduno del 1955", keywords: ["1955", "milano", "raduno", "XIV"], answer: "Il XIV° Raduno Nazionale dei Bersaglieri si è svolto a Milano nel 1955.", category: "raduni_storici" },
    { id: "raduno_citta_1955_milano", question: "in che anno si è svolto il raduno a milano", keywords: ["milano", "raduno", "anno", "quale anno", "1955", "XIV"], answer: "Il raduno a Milano si è svolto nel 1955. Era il XIV° Raduno Nazionale dei Bersaglieri.", category: "raduni_storici" },
    { id: "raduno_anno_1956_trieste", question: "dove si è svolto il raduno del 1956", keywords: ["1956", "trieste", "raduno", "XV"], answer: "Il XV° Raduno Nazionale dei Bersaglieri si è svolto a Trieste nel 1956.", category: "raduni_storici" },
    { id: "raduno_citta_1956_trieste", question: "in che anno si è svolto il raduno a trieste", keywords: ["trieste", "raduno", "anno", "quale anno", "1956", "XV"], answer: "Il raduno a Trieste si è svolto nel 1956. Era il XV° Raduno Nazionale dei Bersaglieri.", category: "raduni_storici" },
    { id: "raduno_anno_1958_palermo", question: "dove si è svolto il raduno del 1958", keywords: ["1958", "palermo", "raduno", "XVI"], answer: "Il XVI° Raduno Nazionale dei Bersaglieri si è svolto a Palermo nel 1958.", category: "raduni_storici" },
    { id: "raduno_citta_1958_palermo", question: "in che anno si è svolto il raduno a palermo", keywords: ["palermo", "raduno", "anno", "quale anno", "1958", "XVI"], answer: "Il raduno a Palermo si è svolto nel 1958. Era il XVI° Raduno Nazionale dei Bersaglieri.", category: "raduni_storici" },
    { id: "raduno_anno_1961_torino", question: "dove si è svolto il raduno del 1961", keywords: ["1961", "torino", "raduno", "XVII"], answer: "Il XVII° Raduno Nazionale dei Bersaglieri si è svolto a Torino nel 1961.", category: "raduni_storici" },
    { id: "raduno_citta_1961_torino", question: "in che anno si è svolto il raduno a torino", keywords: ["torino", "raduno", "anno", "quale anno", "1961", "XVII"], answer: "Il raduno a Torino si è svolto nel 1961. Era il XVII° Raduno Nazionale dei Bersaglieri.", category: "raduni_storici" },
    { id: "raduno_anno_1963_roma", question: "dove si è svolto il raduno del 1963", keywords: ["1963", "roma", "raduno", "XVIII"], answer: "Il XVIII° Raduno Nazionale dei Bersaglieri si è svolto a Roma nel 1963.", category: "raduni_storici" },
    { id: "raduno_citta_1963_roma", question: "in che anno si è svolto il raduno a roma", keywords: ["roma", "raduno", "anno", "quale anno", "1963", "XVIII"], answer: "Il raduno a Roma si è svolto nel 1963. Era il XVIII° Raduno Nazionale dei Bersaglieri.", category: "raduni_storici" },
    { id: "raduno_anno_1965_napoli", question: "dove si è svolto il raduno del 1965", keywords: ["1965", "napoli", "raduno", "XIX"], answer: "Il XIX° Raduno Nazionale dei Bersaglieri si è svolto a Napoli nel 1965.", category: "raduni_storici" },
    { id: "raduno_citta_1965_napoli", question: "in che anno si è svolto il raduno a napoli", keywords: ["napoli", "raduno", "anno", "quale anno", "1965", "XIX"], answer: "Il raduno a Napoli si è svolto nel 1965. Era il XIX° Raduno Nazionale dei Bersaglieri.", category: "raduni_storici" },
    { id: "raduno_anno_1967_ravenna", question: "dove si è svolto il raduno del 1967", keywords: ["1967", "ravenna", "raduno", "XX"], answer: "Il XX° Raduno Nazionale dei Bersaglieri si è svolto a Ravenna nel 1967.", category: "raduni_storici" },
    { id: "raduno_citta_1967_ravenna", question: "in che anno si è svolto il raduno a ravenna", keywords: ["ravenna", "raduno", "anno", "quale anno", "1967", "XX"], answer: "Il raduno a Ravenna si è svolto nel 1967. Era il XX° Raduno Nazionale dei Bersaglieri.", category: "raduni_storici" },
    { id: "raduno_anno_1970_roma", question: "dove si è svolto il raduno del 1970", keywords: ["1970", "roma", "raduno", "XXI"], answer: "Il XXI° Raduno Nazionale dei Bersaglieri si è svolto a Roma nel 1970.", category: "raduni_storici" },
    { id: "raduno_citta_1970_roma", question: "in che anno si è svolto il raduno a roma", keywords: ["roma", "raduno", "anno", "quale anno", "1970", "XXI"], answer: "Il raduno a Roma si è svolto nel 1970. Era il XXI° Raduno Nazionale dei Bersaglieri.", category: "raduni_storici" },
    { id: "raduno_anno_1972_pescara", question: "dove si è svolto il raduno del 1972", keywords: ["1972", "pescara", "raduno", "XXII"], answer: "Il XXII° Raduno Nazionale dei Bersaglieri si è svolto a Pescara nel 1972.", category: "raduni_storici" },
    { id: "raduno_citta_1972_pescara", question: "in che anno si è svolto il raduno a pescara", keywords: ["pescara", "raduno", "anno", "quale anno", "1972", "XXII"], answer: "Il raduno a Pescara si è svolto nel 1972. Era il XXII° Raduno Nazionale dei Bersaglieri.", category: "raduni_storici" },
    { id: "raduno_anno_1974_venezia", question: "dove si è svolto il raduno del 1974", keywords: ["1974", "venezia", "raduno", "XXIII"], answer: "Il XXIII° Raduno Nazionale dei Bersaglieri si è svolto a Venezia nel 1974.", category: "raduni_storici" },
    { id: "raduno_citta_1974_venezia", question: "in che anno si è svolto il raduno a venezia", keywords: ["venezia", "raduno", "anno", "quale anno", "1974", "XXIII"], answer: "Il raduno a Venezia si è svolto nel 1974. Era il XXIII° Raduno Nazionale dei Bersaglieri.", category: "raduni_storici" },
    { id: "raduno_anno_1975_brescia", question: "dove si è svolto il raduno del 1975", keywords: ["1975", "brescia", "raduno", "XXIV"], answer: "Il XXIV° Raduno Nazionale dei Bersaglieri si è svolto a Brescia nel 1975.", category: "raduni_storici" },
    { id: "raduno_citta_1975_brescia", question: "in che anno si è svolto il raduno a brescia", keywords: ["brescia", "raduno", "anno", "quale anno", "1975", "XXIV"], answer: "Il raduno a Brescia si è svolto nel 1975. Era il XXIV° Raduno Nazionale dei Bersaglieri.", category: "raduni_storici" },
    { id: "raduno_anno_1977_milano", question: "dove si è svolto il raduno del 1977", keywords: ["1977", "milano", "raduno", "XXV"], answer: "Il XXV° Raduno Nazionale dei Bersaglieri si è svolto a Milano nel 1977.", category: "raduni_storici" },
    { id: "raduno_citta_1977_milano", question: "in che anno si è svolto il raduno a milano", keywords: ["milano", "raduno", "anno", "quale anno", "1977", "XXV"], answer: "Il raduno a Milano si è svolto nel 1977. Era il XXV° Raduno Nazionale dei Bersaglieri.", category: "raduni_storici" },
    { id: "raduno_anno_1978_siena", question: "dove si è svolto il raduno del 1978", keywords: ["1978", "siena", "raduno", "XXVI"], answer: "Il XXVI° Raduno Nazionale dei Bersaglieri si è svolto a Siena nel 1978.", category: "raduni_storici" },
    { id: "raduno_citta_1978_siena", question: "in che anno si è svolto il raduno a siena", keywords: ["siena", "raduno", "anno", "quale anno", "1978", "XXVI"], answer: "Il raduno a Siena si è svolto nel 1978. Era il XXVI° Raduno Nazionale dei Bersaglieri.", category: "raduni_storici" },
    { id: "raduno_anno_1979_napoli", question: "dove si è svolto il raduno del 1979", keywords: ["1979", "napoli", "raduno", "XXVII"], answer: "Il XXVII° Raduno Nazionale dei Bersaglieri si è svolto a Napoli nel 1979.", category: "raduni_storici" },
    { id: "raduno_citta_1979_napoli", question: "in che anno si è svolto il raduno a napoli", keywords: ["napoli", "raduno", "anno", "quale anno", "1979", "XXVII"], answer: "Il raduno a Napoli si è svolto nel 1979. Era il XXVII° Raduno Nazionale dei Bersaglieri.", category: "raduni_storici" },
    { id: "raduno_anno_1980_rimini", question: "dove si è svolto il raduno del 1980", keywords: ["1980", "rimini", "raduno", "XXVIII"], answer: "Il XXVIII° Raduno Nazionale dei Bersaglieri si è svolto a Rimini nel 1980.", category: "raduni_storici" },
    { id: "raduno_citta_1980_rimini", question: "in che anno si è svolto il raduno a rimini", keywords: ["rimini", "raduno", "anno", "quale anno", "1980", "XXVIII"], answer: "Il raduno a Rimini si è svolto nel 1980. Era il XXVIII° Raduno Nazionale dei Bersaglieri.", category: "raduni_storici" },
    { id: "raduno_anno_1981_conegliano", question: "dove si è svolto il raduno del 1981", keywords: ["1981", "conegliano", "raduno", "XXIX"], answer: "Il XXIX° Raduno Nazionale dei Bersaglieri si è svolto a Conegliano nel 1981.", category: "raduni_storici" },
    { id: "raduno_citta_1981_conegliano", question: "in che anno si è svolto il raduno a conegliano", keywords: ["conegliano", "raduno", "anno", "quale anno", "1981", "XXIX"], answer: "Il raduno a Conegliano si è svolto nel 1981. Era il XXIX° Raduno Nazionale dei Bersaglieri.", category: "raduni_storici" },
    { id: "raduno_anno_1982_pesaro", question: "dove si è svolto il raduno del 1982", keywords: ["1982", "pesaro", "raduno", "XXX"], answer: "Il XXX° Raduno Nazionale dei Bersaglieri si è svolto a Pesaro nel 1982.", category: "raduni_storici" },
    { id: "raduno_citta_1982_pesaro", question: "in che anno si è svolto il raduno a pesaro", keywords: ["pesaro", "raduno", "anno", "quale anno", "1982", "XXX"], answer: "Il raduno a Pesaro si è svolto nel 1982. Era il XXX° Raduno Nazionale dei Bersaglieri.", category: "raduni_storici" },
    { id: "raduno_anno_1983_viareggio", question: "dove si è svolto il raduno del 1983", keywords: ["1983", "viareggio", "raduno", "XXXI"], answer: "Il XXXI° Raduno Nazionale dei Bersaglieri si è svolto a Viareggio nel 1983.", category: "raduni_storici" },
    { id: "raduno_citta_1983_viareggio", question: "in che anno si è svolto il raduno a viareggio", keywords: ["viareggio", "raduno", "anno", "quale anno", "1983", "XXXI"], answer: "Il raduno a Viareggio si è svolto nel 1983. Era il XXXI° Raduno Nazionale dei Bersaglieri.", category: "raduni_storici" },
    { id: "raduno_anno_1984_bari", question: "dove si è svolto il raduno del 1984", keywords: ["1984", "bari", "raduno", "XXXII"], answer: "Il XXXII° Raduno Nazionale dei Bersaglieri si è svolto a Bari nel 1984.", category: "raduni_storici" },
    { id: "raduno_citta_1984_bari", question: "in che anno si è svolto il raduno a bari", keywords: ["bari", "raduno", "anno", "quale anno", "1984", "XXXII"], answer: "Il raduno a Bari si è svolto nel 1984. Era il XXXII° Raduno Nazionale dei Bersaglieri.", category: "raduni_storici" },
    { id: "raduno_anno_1985_ancona", question: "dove si è svolto il raduno del 1985", keywords: ["1985", "ancona", "raduno", "XXXIII"], answer: "Il XXXIII° Raduno Nazionale dei Bersaglieri si è svolto a Ancona nel 1985.", category: "raduni_storici" },
    { id: "raduno_citta_1985_ancona", question: "in che anno si è svolto il raduno a ancona", keywords: ["ancona", "raduno", "anno", "quale anno", "1985", "XXXIII"], answer: "Il raduno a Ancona si è svolto nel 1985. Era il XXXIII° Raduno Nazionale dei Bersaglieri.", category: "raduni_storici" },
    { id: "raduno_anno_1986_torino", question: "dove si è svolto il raduno del 1986", keywords: ["1986", "torino", "raduno", "XXXIV"], answer: "Il XXXIV° Raduno Nazionale dei Bersaglieri si è svolto a Torino nel 1986.", category: "raduni_storici" },
    { id: "raduno_citta_1986_torino", question: "in che anno si è svolto il raduno a torino", keywords: ["torino", "raduno", "anno", "quale anno", "1986", "XXXIV"], answer: "Il raduno a Torino si è svolto nel 1986. Era il XXXIV° Raduno Nazionale dei Bersaglieri.", category: "raduni_storici" },
    { id: "raduno_anno_1987_firenze", question: "dove si è svolto il raduno del 1987", keywords: ["1987", "firenze", "raduno", "XXXV"], answer: "Il XXXV° Raduno Nazionale dei Bersaglieri si è svolto a Firenze nel 1987.", category: "raduni_storici" },
    { id: "raduno_citta_1987_firenze", question: "in che anno si è svolto il raduno a firenze", keywords: ["firenze", "raduno", "anno", "quale anno", "1987", "XXXV"], answer: "Il raduno a Firenze si è svolto nel 1987. Era il XXXV° Raduno Nazionale dei Bersaglieri.", category: "raduni_storici" },
    { id: "raduno_anno_1988_bergamo", question: "dove si è svolto il raduno del 1988", keywords: ["1988", "bergamo", "raduno", "XXXVI"], answer: "Il XXXVI° Raduno Nazionale dei Bersaglieri si è svolto a Bergamo nel 1988.", category: "raduni_storici" },
    { id: "raduno_citta_1988_bergamo", question: "in che anno si è svolto il raduno a bergamo", keywords: ["bergamo", "raduno", "anno", "quale anno", "1988", "XXXVI"], answer: "Il raduno a Bergamo si è svolto nel 1988. Era il XXXVI° Raduno Nazionale dei Bersaglieri.", category: "raduni_storici" },
    { id: "raduno_anno_1989_senigallia", question: "dove si è svolto il raduno del 1989", keywords: ["1989", "senigallia", "raduno", "XXXVII"], answer: "Il XXXVII° Raduno Nazionale dei Bersaglieri si è svolto a Senigallia nel 1989.", category: "raduni_storici" },
    { id: "raduno_citta_1989_senigallia", question: "in che anno si è svolto il raduno a senigallia", keywords: ["senigallia", "raduno", "anno", "quale anno", "1989", "XXXVII"], answer: "Il raduno a Senigallia si è svolto nel 1989. Era il XXXVII° Raduno Nazionale dei Bersaglieri.", category: "raduni_storici" },
    { id: "raduno_anno_1990_asti", question: "dove si è svolto il raduno del 1990", keywords: ["1990", "asti", "raduno", "XXXVIII"], answer: "Il XXXVIII° Raduno Nazionale dei Bersaglieri si è svolto a Asti nel 1990.", category: "raduni_storici" },
    { id: "raduno_citta_1990_asti", question: "in che anno si è svolto il raduno a asti", keywords: ["asti", "raduno", "anno", "quale anno", "1990", "XXXVIII"], answer: "Il raduno a Asti si è svolto nel 1990. Era il XXXVIII° Raduno Nazionale dei Bersaglieri.", category: "raduni_storici" },
    { id: "raduno_anno_1991_ascoli_piceno", question: "dove si è svolto il raduno del 1991", keywords: ["1991", "ascoli piceno", "raduno", "XXXIX"], answer: "Il XXXIX° Raduno Nazionale dei Bersaglieri si è svolto a Ascoli Piceno nel 1991.", category: "raduni_storici" },
    { id: "raduno_citta_1991_ascoli_piceno", question: "in che anno si è svolto il raduno a ascoli piceno", keywords: ["ascoli piceno", "raduno", "anno", "quale anno", "1991", "XXXIX"], answer: "Il raduno a Ascoli Piceno si è svolto nel 1991. Era il XXXIX° Raduno Nazionale dei Bersaglieri.", category: "raduni_storici" },
    { id: "raduno_anno_1992_brindisi", question: "dove si è svolto il raduno del 1992", keywords: ["1992", "brindisi", "raduno", "XL"], answer: "Il XL° Raduno Nazionale dei Bersaglieri si è svolto a Brindisi nel 1992.", category: "raduni_storici" },
    { id: "raduno_citta_1992_brindisi", question: "in che anno si è svolto il raduno a brindisi", keywords: ["brindisi", "raduno", "anno", "quale anno", "1992", "XL"], answer: "Il raduno a Brindisi si è svolto nel 1992. Era il XL° Raduno Nazionale dei Bersaglieri.", category: "raduni_storici" },
    { id: "raduno_anno_1993_ferrara", question: "dove si è svolto il raduno del 1993", keywords: ["1993", "ferrara", "raduno", "XLI"], answer: "Il XLI° Raduno Nazionale dei Bersaglieri si è svolto a Ferrara nel 1993.", category: "raduni_storici" },
    { id: "raduno_citta_1993_ferrara", question: "in che anno si è svolto il raduno a ferrara", keywords: ["ferrara", "raduno", "anno", "quale anno", "1993", "XLI"], answer: "Il raduno a Ferrara si è svolto nel 1993. Era il XLI° Raduno Nazionale dei Bersaglieri.", category: "raduni_storici" },
    { id: "raduno_anno_1994_genova", question: "dove si è svolto il raduno del 1994", keywords: ["1994", "genova", "raduno", "XLII"], answer: "Il XLII° Raduno Nazionale dei Bersaglieri si è svolto a Genova nel 1994.", category: "raduni_storici" },
    { id: "raduno_citta_1994_genova", question: "in che anno si è svolto il raduno a genova", keywords: ["genova", "raduno", "anno", "quale anno", "1994", "XLII"], answer: "Il raduno a Genova si è svolto nel 1994. Era il XLII° Raduno Nazionale dei Bersaglieri.", category: "raduni_storici" },
    { id: "raduno_anno_1995_vicenza", question: "dove si è svolto il raduno del 1995", keywords: ["1995", "vicenza", "raduno", "XLIII"], answer: "Il XLIII° Raduno Nazionale dei Bersaglieri si è svolto a Vicenza nel 1995.", category: "raduni_storici" },
    { id: "raduno_citta_1995_vicenza", question: "in che anno si è svolto il raduno a vicenza", keywords: ["vicenza", "raduno", "anno", "quale anno", "1995", "XLIII"], answer: "Il raduno a Vicenza si è svolto nel 1995. Era il XLIII° Raduno Nazionale dei Bersaglieri.", category: "raduni_storici" },
    { id: "raduno_anno_1996_pescara", question: "dove si è svolto il raduno del 1996", keywords: ["1996", "pescara", "raduno", "XLIV"], answer: "Il XLIV° Raduno Nazionale dei Bersaglieri si è svolto a Pescara nel 1996.", category: "raduni_storici" },
    { id: "raduno_citta_1996_pescara", question: "in che anno si è svolto il raduno a pescara", keywords: ["pescara", "raduno", "anno", "quale anno", "1996", "XLIV"], answer: "Il raduno a Pescara si è svolto nel 1996. Era il XLIV° Raduno Nazionale dei Bersaglieri.", category: "raduni_storici" },
    { id: "raduno_anno_1997_trieste", question: "dove si è svolto il raduno del 1997", keywords: ["1997", "trieste", "raduno", "XLV"], answer: "Il XLV° Raduno Nazionale dei Bersaglieri si è svolto a Trieste nel 1997.", category: "raduni_storici" },
    { id: "raduno_citta_1997_trieste", question: "in che anno si è svolto il raduno a trieste", keywords: ["trieste", "raduno", "anno", "quale anno", "1997", "XLV"], answer: "Il raduno a Trieste si è svolto nel 1997. Era il XLV° Raduno Nazionale dei Bersaglieri.", category: "raduni_storici" },
    { id: "raduno_anno_1998_lucca", question: "dove si è svolto il raduno del 1998", keywords: ["1998", "lucca", "raduno", "XLVI"], answer: "Il XLVI° Raduno Nazionale dei Bersaglieri si è svolto a Lucca nel 1998.", category: "raduni_storici" },
    { id: "raduno_citta_1998_lucca", question: "in che anno si è svolto il raduno a lucca", keywords: ["lucca", "raduno", "anno", "quale anno", "1998", "XLVI"], answer: "Il raduno a Lucca si è svolto nel 1998. Era il XLVI° Raduno Nazionale dei Bersaglieri.", category: "raduni_storici" },
    { id: "raduno_anno_1999_biella", question: "dove si è svolto il raduno del 1999", keywords: ["1999", "biella", "raduno", "XLVII"], answer: "Il XLVII° Raduno Nazionale dei Bersaglieri si è svolto a Biella nel 1999.", category: "raduni_storici" },
    { id: "raduno_citta_1999_biella", question: "in che anno si è svolto il raduno a biella", keywords: ["biella", "raduno", "anno", "quale anno", "1999", "XLVII"], answer: "Il raduno a Biella si è svolto nel 1999. Era il XLVII° Raduno Nazionale dei Bersaglieri.", category: "raduni_storici" },
    { id: "raduno_anno_2000_la_spezia", question: "dove si è svolto il raduno del 2000", keywords: ["2000", "la spezia", "raduno", "XLVIII"], answer: "Il XLVIII° Raduno Nazionale dei Bersaglieri si è svolto a La Spezia nel 2000.", category: "raduni_storici" },
    { id: "raduno_citta_2000_la_spezia", question: "in che anno si è svolto il raduno a la spezia", keywords: ["la spezia", "raduno", "anno", "quale anno", "2000", "XLVIII"], answer: "Il raduno a La Spezia si è svolto nel 2000. Era il XLVIII° Raduno Nazionale dei Bersaglieri.", category: "raduni_storici" },
    { id: "raduno_anno_2001_bari", question: "dove si è svolto il raduno del 2001", keywords: ["2001", "bari", "raduno", "XLIX"], answer: "Il XLIX° Raduno Nazionale dei Bersaglieri si è svolto a Bari nel 2001.", category: "raduni_storici" },
    { id: "raduno_citta_2001_bari", question: "in che anno si è svolto il raduno a bari", keywords: ["bari", "raduno", "anno", "quale anno", "2001", "XLIX"], answer: "Il raduno a Bari si è svolto nel 2001. Era il XLIX° Raduno Nazionale dei Bersaglieri.", category: "raduni_storici" },
    { id: "raduno_anno_2002_perugia", question: "dove si è svolto il raduno del 2002", keywords: ["2002", "perugia", "raduno", "L"], answer: "Il L° Raduno Nazionale dei Bersaglieri si è svolto a Perugia nel 2002.", category: "raduni_storici" },
    { id: "raduno_citta_2002_perugia", question: "in che anno si è svolto il raduno a perugia", keywords: ["perugia", "raduno", "anno", "quale anno", "2002", "L"], answer: "Il raduno a Perugia si è svolto nel 2002. Era il L° Raduno Nazionale dei Bersaglieri.", category: "raduni_storici" },
    { id: "raduno_anno_2003_cremona", question: "dove si è svolto il raduno del 2003", keywords: ["2003", "cremona", "raduno", "LI"], answer: "Il LI° Raduno Nazionale dei Bersaglieri si è svolto a Cremona nel 2003.", category: "raduni_storici" },
    { id: "raduno_citta_2003_cremona", question: "in che anno si è svolto il raduno a cremona", keywords: ["cremona", "raduno", "anno", "quale anno", "2003", "LI"], answer: "Il raduno a Cremona si è svolto nel 2003. Era il LI° Raduno Nazionale dei Bersaglieri.", category: "raduni_storici" },
    { id: "raduno_anno_2004_ascoli_piceno", question: "dove si è svolto il raduno del 2004", keywords: ["2004", "ascoli piceno", "raduno", "LII"], answer: "Il LII° Raduno Nazionale dei Bersaglieri si è svolto a Ascoli Piceno nel 2004.", category: "raduni_storici" },
    { id: "raduno_citta_2004_ascoli_piceno", question: "in che anno si è svolto il raduno a ascoli piceno", keywords: ["ascoli piceno", "raduno", "anno", "quale anno", "2004", "LII"], answer: "Il raduno a Ascoli Piceno si è svolto nel 2004. Era il LII° Raduno Nazionale dei Bersaglieri.", category: "raduni_storici" },
    { id: "raduno_anno_2005_firenze", question: "dove si è svolto il raduno del 2005", keywords: ["2005", "firenze", "raduno", "LIII"], answer: "Il LIII° Raduno Nazionale dei Bersaglieri si è svolto a Firenze nel 2005.", category: "raduni_storici" },
    { id: "raduno_citta_2005_firenze", question: "in che anno si è svolto il raduno a firenze", keywords: ["firenze", "raduno", "anno", "quale anno", "2005", "LIII"], answer: "Il raduno a Firenze si è svolto nel 2005. Era il LIII° Raduno Nazionale dei Bersaglieri.", category: "raduni_storici" },
    { id: "raduno_anno_2006_vercelli", question: "dove si è svolto il raduno del 2006", keywords: ["2006", "vercelli", "raduno", "LIV"], answer: "Il LIV° Raduno Nazionale dei Bersaglieri si è svolto a Vercelli nel 2006.", category: "raduni_storici" },
    { id: "raduno_citta_2006_vercelli", question: "in che anno si è svolto il raduno a vercelli", keywords: ["vercelli", "raduno", "anno", "quale anno", "2006", "LIV"], answer: "Il raduno a Vercelli si è svolto nel 2006. Era il LIV° Raduno Nazionale dei Bersaglieri.", category: "raduni_storici" },
    { id: "raduno_anno_2007_napoli", question: "dove si è svolto il raduno del 2007", keywords: ["2007", "napoli", "raduno", "LV"], answer: "Il LV° Raduno Nazionale dei Bersaglieri si è svolto a Napoli nel 2007.", category: "raduni_storici" },
    { id: "raduno_citta_2007_napoli", question: "in che anno si è svolto il raduno a napoli", keywords: ["napoli", "raduno", "anno", "quale anno", "2007", "LV"], answer: "Il raduno a Napoli si è svolto nel 2007. Era il LV° Raduno Nazionale dei Bersaglieri.", category: "raduni_storici" },
    { id: "raduno_anno_2008_pordenone", question: "dove si è svolto il raduno del 2008", keywords: ["2008", "pordenone", "raduno", "LVI"], answer: "Il LVI° Raduno Nazionale dei Bersaglieri si è svolto a Pordenone nel 2008.", category: "raduni_storici" },
    { id: "raduno_citta_2008_pordenone", question: "in che anno si è svolto il raduno a pordenone", keywords: ["pordenone", "raduno", "anno", "quale anno", "2008", "LVI"], answer: "Il raduno a Pordenone si è svolto nel 2008. Era il LVI° Raduno Nazionale dei Bersaglieri.", category: "raduni_storici" },
    { id: "raduno_anno_2009_san_giovanni_rotondo", question: "dove si è svolto il raduno del 2009", keywords: ["2009", "san giovanni rotondo", "raduno", "LVII"], answer: "Il LVII° Raduno Nazionale dei Bersaglieri si è svolto a San Giovanni Rotondo nel 2009.", category: "raduni_storici" },
    { id: "raduno_citta_2009_san_giovanni_rotondo", question: "in che anno si è svolto il raduno a san giovanni rotondo", keywords: ["san giovanni rotondo", "raduno", "anno", "quale anno", "2009", "LVII"], answer: "Il raduno a San Giovanni Rotondo si è svolto nel 2009. Era il LVII° Raduno Nazionale dei Bersaglieri.", category: "raduni_storici" },
    { id: "raduno_anno_2010_milano", question: "dove si è svolto il raduno del 2010", keywords: ["2010", "milano", "raduno", "LVIII"], answer: "Il LVIII° Raduno Nazionale dei Bersaglieri si è svolto a Milano nel 2010.", category: "raduni_storici" },
    { id: "raduno_citta_2010_milano", question: "in che anno si è svolto il raduno a milano", keywords: ["milano", "raduno", "anno", "quale anno", "2010", "LVIII"], answer: "Il raduno a Milano si è svolto nel 2010. Era il LVIII° Raduno Nazionale dei Bersaglieri.", category: "raduni_storici" },
    { id: "raduno_anno_2011_torino", question: "dove si è svolto il raduno del 2011", keywords: ["2011", "torino", "raduno", "LIX"], answer: "Il LIX° Raduno Nazionale dei Bersaglieri si è svolto a Torino nel 2011.", category: "raduni_storici" },
    { id: "raduno_citta_2011_torino", question: "in che anno si è svolto il raduno a torino", keywords: ["torino", "raduno", "anno", "quale anno", "2011", "LIX"], answer: "Il raduno a Torino si è svolto nel 2011. Era il LIX° Raduno Nazionale dei Bersaglieri.", category: "raduni_storici" },
    { id: "raduno_anno_2012_latina", question: "dove si è svolto il raduno del 2012", keywords: ["2012", "latina", "raduno", "LX"], answer: "Il LX° Raduno Nazionale dei Bersaglieri si è svolto a Latina nel 2012.", category: "raduni_storici" },
    { id: "raduno_citta_2012_latina", question: "in che anno si è svolto il raduno a latina", keywords: ["latina", "raduno", "anno", "quale anno", "2012", "LX"], answer: "Il raduno a Latina si è svolto nel 2012. Era il LX° Raduno Nazionale dei Bersaglieri.", category: "raduni_storici" },
    { id: "raduno_anno_2013_salerno", question: "dove si è svolto il raduno del 2013", keywords: ["2013", "salerno", "raduno", "LXI"], answer: "Il LXI° Raduno Nazionale dei Bersaglieri si è svolto a Salerno nel 2013.", category: "raduni_storici" },
    { id: "raduno_citta_2013_salerno", question: "in che anno si è svolto il raduno a salerno", keywords: ["salerno", "raduno", "anno", "quale anno", "2013", "LXI"], answer: "Il raduno a Salerno si è svolto nel 2013. Era il LXI° Raduno Nazionale dei Bersaglieri.", category: "raduni_storici" },
    { id: "raduno_anno_2014_asti", question: "dove si è svolto il raduno del 2014", keywords: ["2014", "asti", "raduno", "LXII"], answer: "Il LXII° Raduno Nazionale dei Bersaglieri si è svolto a Asti nel 2014.", category: "raduni_storici" },
    { id: "raduno_citta_2014_asti", question: "in che anno si è svolto il raduno a asti", keywords: ["asti", "raduno", "anno", "quale anno", "2014", "LXII"], answer: "Il raduno a Asti si è svolto nel 2014. Era il LXII° Raduno Nazionale dei Bersaglieri.", category: "raduni_storici" },
    { id: "raduno_anno_2015_rimini", question: "dove si è svolto il raduno del 2015", keywords: ["2015", "rimini", "raduno", "LXIII"], answer: "Il LXIII° Raduno Nazionale dei Bersaglieri si è svolto a Rimini nel 2015.", category: "raduni_storici" },
    { id: "raduno_citta_2015_rimini", question: "in che anno si è svolto il raduno a rimini", keywords: ["rimini", "raduno", "anno", "quale anno", "2015", "LXIII"], answer: "Il raduno a Rimini si è svolto nel 2015. Era il LXIII° Raduno Nazionale dei Bersaglieri.", category: "raduni_storici" },
    { id: "raduno_anno_2016_palermo", question: "dove si è svolto il raduno del 2016", keywords: ["2016", "palermo", "raduno", "LXIV"], answer: "Il LXIV° Raduno Nazionale dei Bersaglieri si è svolto a Palermo nel 2016.", category: "raduni_storici" },
    { id: "raduno_citta_2016_palermo", question: "in che anno si è svolto il raduno a palermo", keywords: ["palermo", "raduno", "anno", "quale anno", "2016", "LXIV"], answer: "Il raduno a Palermo si è svolto nel 2016. Era il LXIV° Raduno Nazionale dei Bersaglieri.", category: "raduni_storici" },
    { id: "raduno_anno_2017_pescara", question: "dove si è svolto il raduno del 2017", keywords: ["2017", "pescara", "raduno", "LXV"], answer: "Il LXV° Raduno Nazionale dei Bersaglieri si è svolto a Pescara nel 2017.", category: "raduni_storici" },
    { id: "raduno_citta_2017_pescara", question: "in che anno si è svolto il raduno a pescara", keywords: ["pescara", "raduno", "anno", "quale anno", "2017", "LXV"], answer: "Il raduno a Pescara si è svolto nel 2017. Era il LXV° Raduno Nazionale dei Bersaglieri.", category: "raduni_storici" },
    { id: "raduno_anno_2018_san_donô_di_piave", question: "dove si è svolto il raduno del 2018", keywords: ["2018", "san don\u00e0 di piave", "raduno", "LXVI"], answer: "Il LXVI° Raduno Nazionale dei Bersaglieri si è svolto a San Donô di Piave nel 2018.", category: "raduni_storici" },
    { id: "raduno_citta_2018_san_donô_di_piave", question: "in che anno si è svolto il raduno a san donô di piave", keywords: ["san don\u00e0 di piave", "raduno", "anno", "quale anno", "2018", "LXVI"], answer: "Il raduno a San Donô di Piave si è svolto nel 2018. Era il LXVI° Raduno Nazionale dei Bersaglieri.", category: "raduni_storici" },
    { id: "raduno_anno_2019_matera", question: "dove si è svolto il raduno del 2019", keywords: ["2019", "matera", "raduno", "LXVII"], answer: "Il LXVII° Raduno Nazionale dei Bersaglieri si è svolto a Matera nel 2019.", category: "raduni_storici" },
    { id: "raduno_citta_2019_matera", question: "in che anno si è svolto il raduno a matera", keywords: ["matera", "raduno", "anno", "quale anno", "2019", "LXVII"], answer: "Il raduno a Matera si è svolto nel 2019. Era il LXVII° Raduno Nazionale dei Bersaglieri.", category: "raduni_storici" },
    { id: "raduno_anno_2021_roma", question: "dove si è svolto il raduno del 2021", keywords: ["2021", "roma", "raduno", "LXVIII"], answer: "Il LXVIII° Raduno Nazionale dei Bersaglieri si è svolto a Roma nel 2021.", category: "raduni_storici" },
    { id: "raduno_citta_2021_roma", question: "in che anno si è svolto il raduno a roma", keywords: ["roma", "raduno", "anno", "quale anno", "2021", "LXVIII"], answer: "Il raduno a Roma si è svolto nel 2021. Era il LXVIII° Raduno Nazionale dei Bersaglieri.", category: "raduni_storici" },
    { id: "raduno_anno_2022_cuneo", question: "dove si è svolto il raduno del 2022", keywords: ["2022", "cuneo", "raduno", "LXIX"], answer: "Il LXIX° Raduno Nazionale dei Bersaglieri si è svolto a Cuneo nel 2022.", category: "raduni_storici" },
    { id: "raduno_citta_2022_cuneo", question: "in che anno si è svolto il raduno a cuneo", keywords: ["cuneo", "raduno", "anno", "quale anno", "2022", "LXIX"], answer: "Il raduno a Cuneo si è svolto nel 2022. Era il LXIX° Raduno Nazionale dei Bersaglieri.", category: "raduni_storici" },
    { id: "raduno_anno_2023_la_spezia", question: "dove si è svolto il raduno del 2023", keywords: ["2023", "la spezia", "raduno", "LXX"], answer: "Il LXX° Raduno Nazionale dei Bersaglieri si è svolto a La Spezia nel 2023.", category: "raduni_storici" },
    { id: "raduno_citta_2023_la_spezia", question: "in che anno si è svolto il raduno a la spezia", keywords: ["la spezia", "raduno", "anno", "quale anno", "2023", "LXX"], answer: "Il raduno a La Spezia si è svolto nel 2023. Era il LXX° Raduno Nazionale dei Bersaglieri.", category: "raduni_storici" },
    { id: "raduno_anno_2024_ascoli_piceno", question: "dove si è svolto il raduno del 2024", keywords: ["2024", "ascoli piceno", "raduno", "LXXI"], answer: "Il LXXI° Raduno Nazionale dei Bersaglieri si è svolto a Ascoli Piceno nel 2024.", category: "raduni_storici" },
    { id: "raduno_citta_2024_ascoli_piceno", question: "in che anno si è svolto il raduno a ascoli piceno", keywords: ["ascoli piceno", "raduno", "anno", "quale anno", "2024", "LXXI"], answer: "Il raduno a Ascoli Piceno si è svolto nel 2024. Era il LXXI° Raduno Nazionale dei Bersaglieri.", category: "raduni_storici" },
    { id: "raduno_anno_2025_marsala", question: "dove si è svolto il raduno del 2025", keywords: ["2025", "marsala", "raduno", "LXXII"], answer: "Il LXXII° Raduno Nazionale dei Bersaglieri si è svolto a Marsala nel 2025.", category: "raduni_storici" },
    { id: "raduno_citta_2025_marsala", question: "in che anno si è svolto il raduno a marsala", keywords: ["marsala", "raduno", "anno", "quale anno", "2025", "LXXII"], answer: "Il raduno a Marsala si è svolto nel 2025. Era il LXXII° Raduno Nazionale dei Bersaglieri.", category: "raduni_storici" },
    { id: "raduno_anno_2026_lignano_sabbiadoro", question: "dove si è svolto il raduno del 2026", keywords: ["2026", "lignano sabbiadoro", "raduno", "LXXIII"], answer: "Il LXXIII° Raduno Nazionale dei Bersaglieri si è svolto a Lignano Sabbiadoro nel 2026.", category: "raduni_storici" },
    { id: "raduno_citta_2026_lignano_sabbiadoro", question: "in che anno si è svolto il raduno a lignano sabbiadoro", keywords: ["lignano sabbiadoro", "raduno", "anno", "quale anno", "2026", "LXXIII"], answer: "Il raduno a Lignano Sabbiadoro si è svolto nel 2026. Era il LXXIII° Raduno Nazionale dei Bersaglieri.", category: "raduni_storici" },
    { id: "raduno_anno_2027_vigevano", question: "dove si è svolto il raduno del 2027", keywords: ["2027", "vigevano", "raduno", "LXXIV"], answer: "Il LXXIV° Raduno Nazionale dei Bersaglieri si è svolto a Vigevano nel 2027.", category: "raduni_storici" },
    { id: "raduno_citta_2027_vigevano", question: "in che anno si è svolto il raduno a vigevano", keywords: ["vigevano", "raduno", "anno", "quale anno", "2027", "LXXIV"], answer: "Il raduno a Vigevano si è svolto nel 2027. Era il LXXIV° Raduno Nazionale dei Bersaglieri.", category: "raduni_storici" },
    { id: "raduno_torino_tutti_anni", question: "torino raduni anni storia", keywords: ["torino", "raduni", "anni", "storia", "1925", "1961", "1986", "2011", "multiple"], answer: "A Torino si sono svolti 4 Raduni Nazionali dei Bersaglieri: il III° nel 1925, il XVII° nel 1961, il XXXIV° nel 1986 e il LIX° nel 2011.", category: "raduni_storici" },

    { id: "raduno_ci_sono_stati_ancona", question: "a ancona ci sono stati dei raduni", keywords: ["ancona", "raduni", "ci", "sono", "stati"], answer: "A Ancona si sono svolti 1 Raduni Nazionali dei Bersaglieri: III° nel 1985.", category: "raduni_storici" },
    { id: "raduno_quanti_ancona", question: "quanti raduni a ancona", keywords: ["quanti", "raduni", "ancona", "numero"], answer: "A Ancona si sono svolti 1 Raduni Nazionali dei Bersaglieri: III° nel 1985.", category: "raduni_storici" },
    { id: "raduno_storia_ancona", question: "ancona raduni storia", keywords: ["ancona", "raduni", "storia"], answer: "A Ancona si sono svolti 1 Raduni Nazionali dei Bersaglieri: III° nel 1985.", category: "raduni_storici" },
    { id: "raduno_quali_anni_ancona", question: "raduni ancona quali anni", keywords: ["raduni", "ancona", "anni", "quali"], answer: "A Ancona si sono svolti 1 Raduni Nazionali dei Bersaglieri: III° nel 1985.", category: "raduni_storici" },
    { id: "raduno_ci_sono_stati_ascoli_piceno", question: "a ascoli piceno ci sono stati dei raduni", keywords: ["ascoli", "piceno", "raduni", "ci", "sono", "stati"], answer: "A Ascoli Piceno si sono svolti 3 Raduni Nazionali dei Bersaglieri: IX° nel 1991, II° nel 2004, I° nel 2024.", category: "raduni_storici" },
    { id: "raduno_quanti_ascoli_piceno", question: "quanti raduni a ascoli piceno", keywords: ["quanti", "raduni", "ascoli", "piceno", "numero"], answer: "A Ascoli Piceno si sono svolti 3 Raduni Nazionali dei Bersaglieri: IX° nel 1991, II° nel 2004, I° nel 2024.", category: "raduni_storici" },
    { id: "raduno_storia_ascoli_piceno", question: "ascoli piceno raduni storia", keywords: ["ascoli", "piceno", "raduni", "storia"], answer: "A Ascoli Piceno si sono svolti 3 Raduni Nazionali dei Bersaglieri: IX° nel 1991, II° nel 2004, I° nel 2024.", category: "raduni_storici" },
    { id: "raduno_quali_anni_ascoli_piceno", question: "raduni ascoli piceno quali anni", keywords: ["raduni", "ascoli", "piceno", "anni", "quali"], answer: "A Ascoli Piceno si sono svolti 3 Raduni Nazionali dei Bersaglieri: IX° nel 1991, II° nel 2004, I° nel 2024.", category: "raduni_storici" },
    { id: "raduno_ci_sono_stati_asti", question: "a asti ci sono stati dei raduni", keywords: ["asti", "raduni", "ci", "sono", "stati"], answer: "A Asti si sono svolti 2 Raduni Nazionali dei Bersaglieri: VIII° nel 1990, II° nel 2014.", category: "raduni_storici" },

    // ==================== CITY ENTRIES WITHOUT RADUNI (NEGATIVE) ====================
    { id: "raduno_non_reggio_calabria", question: "a reggio calabria ci sono stati dei raduni", keywords: ["reggio calabria", "raduni", "non", "mai", "svolto", "calabria", "reggio"], answer: "A Reggio Calabria non si è svolto mai un Raduno Nazionale dei Bersaglieri.", category: "raduni_storici" },
    { id: "raduno_non_cosenza", question: "a cosenza ci sono stati dei raduni", keywords: ["cosenza", "raduni", "non", "mai", "svolto", "calabria", "a cosenza", "ci sono", "stati"], answer: "A Cosenza non si è svolto mai un Raduno Nazionale dei Bersaglieri.", category: "raduni_storici" },
    { id: "raduno_non_cosenza_alt", question: "cosenza raduni", keywords: ["cosenza", "raduni", "non", "mai", "storia"], answer: "A Cosenza non si è svolto mai un Raduno Nazionale dei Bersaglieri.", category: "raduni_storici" },
    { id: "raduno_non_cosenza_alt2", question: "a cosenza ci sono stati raduni", keywords: ["cosenza", "raduni", "stati", "non", "mai", "calabria"], answer: "A Cosenza non si è svolto mai un Raduno Nazionale dei Bersaglieri.", category: "raduni_storici" },
    { id: "raduno_non_foggia_alt2", question: "a foggia ci sono raduni", keywords: ["foggia", "raduni", "ci", "sono", "a foggia"], answer: "A Foggia non si è svolto mai un Raduno Nazionale dei Bersaglieri.", category: "raduni_storici" },
    { id: "raduno_non_campobasso_alt2", question: "a campobasso ci sono raduni", keywords: ["campobasso", "raduni", "ci", "sono", "bersaglieri", "a campobasso"], answer: "A Campobasso non si è svolto mai un Raduno Nazionale dei Bersaglieri.", category: "raduni_storici" },
    { id: "raduno_non_lecce", question: "a lecce ci sono stati dei raduni", keywords: ["lecce", "raduni", "non", "mai", "svolto", "puglia", "a lecce", "ci sono raduni", "storia"], answer: "A Lecce non si è svolto mai un Raduno Nazionale dei Bersaglieri.", category: "raduni_storici" },
    { id: "raduno_non_lecce_alt", question: "a lecce ci sono raduni", keywords: ["lecce", "raduni", "ci", "sono", "raduni lecce", "puglia"], answer: "A Lecce non si è svolto mai un Raduno Nazionale dei Bersaglieri.", category: "raduni_storici" },
    { id: "raduno_non_taranto", question: "a taranto ci sono stati dei raduni", keywords: ["taranto", "raduni", "non", "mai", "svolto", "puglia", "a taranto", "storia"], answer: "A Taranto non si è svolto mai un Raduno Nazionale dei Bersaglieri.", category: "raduni_storici" },
    { id: "raduno_non_taranto_alt", question: "taranto raduni storia", keywords: ["taranto", "raduni", "storia", "non", "mai"], answer: "A Taranto non si è svolto mai un Raduno Nazionale dei Bersaglieri.", category: "raduni_storici" },
    { id: "raduno_non_foggia", question: "a foggia ci sono stati dei raduni", keywords: ["foggia", "raduni", "non", "mai", "svolto", "puglia", "a foggia", "storia"], answer: "A Foggia non si è svolto mai un Raduno Nazionale dei Bersaglieri.", category: "raduni_storici" },
    { id: "raduno_non_foggia_alt", question: "foggia raduni storia", keywords: ["foggia", "raduni", "storia", "non", "mai"], answer: "A Foggia non si è svolto mai un Raduno Nazionale dei Bersaglieri.", category: "raduni_storici" },
    { id: "raduno_non_campobasso", question: "a campobasso ci sono stati dei raduni", keywords: ["campobasso", "raduni", "non", "mai", "svolto", "molise", "a campobasso", "storia"], answer: "A Campobasso non si è svolto mai un Raduno Nazionale dei Bersaglieri.", category: "raduni_storici" },
    { id: "raduno_non_campobasso_alt", question: "campobasso raduni storia", keywords: ["campobasso", "raduni", "storia", "non", "mai"], answer: "A Campobasso non si è svolto mai un Raduno Nazionale dei Bersaglieri.", category: "raduni_storici" },
    { id: "raduno_non_aquila", question: "a l'aquila ci sono stati dei raduni", keywords: ["l'aquila", "aquila", "raduni", "non", "mai", "svolto", "abruzzo", "a l'aquila"], answer: "A L'Aquila non si è svolto mai un Raduno Nazionale dei Bersaglieri.", category: "raduni_storici" },
    { id: "raduno_non_aquila_alt", question: "l'aquila raduni storia", keywords: ["l'aquila", "aquila", "raduni", "storia", "non", "mai"], answer: "A L'Aquila non si è svolto mai un Raduno Nazionale dei Bersaglieri.", category: "raduni_storici" },

    // ==================== CITY AGGREGATE ENTRIES (POSITIVE) ====================
    { id: "raduno_ci_sono_stati_asti_alt", question: "a asti ci sono stati dei raduni", keywords: ["asti", "raduni", "ci", "sono", "stati"], answer: "A Asti si sono svolti 2 Raduni Nazionali dei Bersaglieri: VIII° nel 1990, II° nel 2014.", category: "raduni_storici" },
    { id: "raduno_ci_sono_stati_bari", question: "a bari ci sono stati dei raduni", keywords: ["bari", "raduni", "ci", "sono", "stati"], answer: "A Bari si sono svolti 2 Raduni Nazionali dei Bersaglieri: II° nel 1984, IX° nel 2001.", category: "raduni_storici" },
    { id: "raduno_quanti_bari", question: "quanti raduni a bari", keywords: ["quanti", "raduni", "bari", "numero"], answer: "A Bari si sono svolti 2 Raduni Nazionali dei Bersaglieri: II° nel 1984, IX° nel 2001.", category: "raduni_storici" },
    { id: "raduno_storia_bari", question: "bari raduni storia", keywords: ["bari", "raduni", "storia"], answer: "A Bari si sono svolti 2 Raduni Nazionali dei Bersaglieri: II° nel 1984, IX° nel 2001.", category: "raduni_storici" },
    { id: "raduno_quali_anni_bari", question: "raduni bari quali anni", keywords: ["raduni", "bari", "anni", "quali"], answer: "A Bari si sono svolti 2 Raduni Nazionali dei Bersaglieri: II° nel 1984, IX° nel 2001.", category: "raduni_storici" },
    { id: "raduno_ci_sono_stati_bergamo", question: "a bergamo ci sono stati dei raduni", keywords: ["bergamo", "raduni", "ci", "sono", "stati"], answer: "A Bergamo si sono svolti 1 Raduni Nazionali dei Bersaglieri: VI° nel 1988.", category: "raduni_storici" },
    { id: "raduno_quanti_bergamo", question: "quanti raduni a bergamo", keywords: ["quanti", "raduni", "bergamo", "numero"], answer: "A Bergamo si sono svolti 1 Raduni Nazionali dei Bersaglieri: VI° nel 1988.", category: "raduni_storici" },
    { id: "raduno_storia_bergamo", question: "bergamo raduni storia", keywords: ["bergamo", "raduni", "storia"], answer: "A Bergamo si sono svolti 1 Raduni Nazionali dei Bersaglieri: VI° nel 1988.", category: "raduni_storici" },
    { id: "raduno_quali_anni_bergamo", question: "raduni bergamo quali anni", keywords: ["raduni", "bergamo", "anni", "quali"], answer: "A Bergamo si sono svolti 1 Raduni Nazionali dei Bersaglieri: VI° nel 1988.", category: "raduni_storici" },
    { id: "raduno_ci_sono_stati_biella", question: "a biella ci sono stati dei raduni", keywords: ["biella", "raduni", "ci", "sono", "stati"], answer: "A Biella si sono svolti 2 Raduni Nazionali dei Bersaglieri: I° nel 1936, VII° nel 1999.", category: "raduni_storici" },
    { id: "raduno_quanti_biella", question: "quanti raduni a biella", keywords: ["quanti", "raduni", "biella", "numero"], answer: "A Biella si sono svolti 2 Raduni Nazionali dei Bersaglieri: I° nel 1936, VII° nel 1999.", category: "raduni_storici" },
    { id: "raduno_storia_biella", question: "biella raduni storia", keywords: ["biella", "raduni", "storia"], answer: "A Biella si sono svolti 2 Raduni Nazionali dei Bersaglieri: I° nel 1936, VII° nel 1999.", category: "raduni_storici" },
    { id: "raduno_quali_anni_biella", question: "raduni biella quali anni", keywords: ["raduni", "biella", "anni", "quali"], answer: "A Biella si sono svolti 2 Raduni Nazionali dei Bersaglieri: I° nel 1936, VII° nel 1999.", category: "raduni_storici" },
    { id: "raduno_ci_sono_stati_bologna", question: "a bologna ci sono stati dei raduni", keywords: ["bologna", "raduni", "ci", "sono", "stati"], answer: "A Bologna si sono svolti 2 Raduni Nazionali dei Bersaglieri: II° nel 1924, VIII° nel 1931.", category: "raduni_storici" },
    { id: "raduno_quanti_bologna", question: "quanti raduni a bologna", keywords: ["quanti", "raduni", "bologna", "numero"], answer: "A Bologna si sono svolti 2 Raduni Nazionali dei Bersaglieri: II° nel 1924, VIII° nel 1931.", category: "raduni_storici" },
    { id: "raduno_storia_bologna", question: "bologna raduni storia", keywords: ["bologna", "raduni", "storia"], answer: "A Bologna si sono svolti 2 Raduni Nazionali dei Bersaglieri: II° nel 1924, VIII° nel 1931.", category: "raduni_storici" },
    { id: "raduno_quali_anni_bologna", question: "raduni bologna quali anni", keywords: ["raduni", "bologna", "anni", "quali"], answer: "A Bologna si sono svolti 2 Raduni Nazionali dei Bersaglieri: II° nel 1924, VIII° nel 1931.", category: "raduni_storici" },
    { id: "raduno_ci_sono_stati_brescia", question: "a brescia ci sono stati dei raduni", keywords: ["brescia", "raduni", "ci", "sono", "stati"], answer: "A Brescia si sono svolti 1 Raduni Nazionali dei Bersaglieri: IV° nel 1975.", category: "raduni_storici" },
    { id: "raduno_quanti_brescia", question: "quanti raduni a brescia", keywords: ["quanti", "raduni", "brescia", "numero"], answer: "A Brescia si sono svolti 1 Raduni Nazionali dei Bersaglieri: IV° nel 1975.", category: "raduni_storici" },
    { id: "raduno_storia_brescia", question: "brescia raduni storia", keywords: ["brescia", "raduni", "storia"], answer: "A Brescia si sono svolti 1 Raduni Nazionali dei Bersaglieri: IV° nel 1975.", category: "raduni_storici" },
    { id: "raduno_quali_anni_brescia", question: "raduni brescia quali anni", keywords: ["raduni", "brescia", "anni", "quali"], answer: "A Brescia si sono svolti 1 Raduni Nazionali dei Bersaglieri: IV° nel 1975.", category: "raduni_storici" },
    { id: "raduno_ci_sono_stati_brindisi", question: "a brindisi ci sono stati dei raduni", keywords: ["brindisi", "raduni", "ci", "sono", "stati"], answer: "A Brindisi si sono svolti 1 Raduni Nazionali dei Bersaglieri: XL° nel 1992.", category: "raduni_storici" },
    { id: "raduno_quanti_brindisi", question: "quanti raduni a brindisi", keywords: ["quanti", "raduni", "brindisi", "numero"], answer: "A Brindisi si sono svolti 1 Raduni Nazionali dei Bersaglieri: XL° nel 1992.", category: "raduni_storici" },
    { id: "raduno_storia_brindisi", question: "brindisi raduni storia", keywords: ["brindisi", "raduni", "storia"], answer: "A Brindisi si sono svolti 1 Raduni Nazionali dei Bersaglieri: XL° nel 1992.", category: "raduni_storici" },
    { id: "raduno_quali_anni_brindisi", question: "raduni brindisi quali anni", keywords: ["raduni", "brindisi", "anni", "quali"], answer: "A Brindisi si sono svolti 1 Raduni Nazionali dei Bersaglieri: XL° nel 1992.", category: "raduni_storici" },
    { id: "raduno_ci_sono_stati_conegliano", question: "a conegliano ci sono stati dei raduni", keywords: ["conegliano", "raduni", "ci", "sono", "stati"], answer: "A Conegliano si sono svolti 1 Raduni Nazionali dei Bersaglieri: IX° nel 1981.", category: "raduni_storici" },
    { id: "raduno_quanti_conegliano", question: "quanti raduni a conegliano", keywords: ["quanti", "raduni", "conegliano", "numero"], answer: "A Conegliano si sono svolti 1 Raduni Nazionali dei Bersaglieri: IX° nel 1981.", category: "raduni_storici" },
    { id: "raduno_storia_conegliano", question: "conegliano raduni storia", keywords: ["conegliano", "raduni", "storia"], answer: "A Conegliano si sono svolti 1 Raduni Nazionali dei Bersaglieri: IX° nel 1981.", category: "raduni_storici" },
    { id: "raduno_quali_anni_conegliano", question: "raduni conegliano quali anni", keywords: ["raduni", "conegliano", "anni", "quali"], answer: "A Conegliano si sono svolti 1 Raduni Nazionali dei Bersaglieri: IX° nel 1981.", category: "raduni_storici" },
    { id: "raduno_ci_sono_stati_cremona", question: "a cremona ci sono stati dei raduni", keywords: ["cremona", "raduni", "ci", "sono", "stati"], answer: "A Cremona si sono svolti 1 Raduni Nazionali dei Bersaglieri: I° nel 2003.", category: "raduni_storici" },
    { id: "raduno_quanti_cremona", question: "quanti raduni a cremona", keywords: ["quanti", "raduni", "cremona", "numero"], answer: "A Cremona si sono svolti 1 Raduni Nazionali dei Bersaglieri: I° nel 2003.", category: "raduni_storici" },
    { id: "raduno_storia_cremona", question: "cremona raduni storia", keywords: ["cremona", "raduni", "storia"], answer: "A Cremona si sono svolti 1 Raduni Nazionali dei Bersaglieri: I° nel 2003.", category: "raduni_storici" },
    { id: "raduno_quali_anni_cremona", question: "raduni cremona quali anni", keywords: ["raduni", "cremona", "anni", "quali"], answer: "A Cremona si sono svolti 1 Raduni Nazionali dei Bersaglieri: I° nel 2003.", category: "raduni_storici" },
    { id: "raduno_ci_sono_stati_cuneo", question: "a cuneo ci sono stati dei raduni", keywords: ["cuneo", "raduni", "ci", "sono", "stati"], answer: "A Cuneo si sono svolti 1 Raduni Nazionali dei Bersaglieri: IX° nel 2022.", category: "raduni_storici" },
    { id: "raduno_quanti_cuneo", question: "quanti raduni a cuneo", keywords: ["quanti", "raduni", "cuneo", "numero"], answer: "A Cuneo si sono svolti 1 Raduni Nazionali dei Bersaglieri: IX° nel 2022.", category: "raduni_storici" },
    { id: "raduno_storia_cuneo", question: "cuneo raduni storia", keywords: ["cuneo", "raduni", "storia"], answer: "A Cuneo si sono svolti 1 Raduni Nazionali dei Bersaglieri: IX° nel 2022.", category: "raduni_storici" },
    { id: "raduno_quali_anni_cuneo", question: "raduni cuneo quali anni", keywords: ["raduni", "cuneo", "anni", "quali"], answer: "A Cuneo si sono svolti 1 Raduni Nazionali dei Bersaglieri: IX° nel 2022.", category: "raduni_storici" },
    { id: "raduno_ci_sono_stati_ferrara", question: "a ferrara ci sono stati dei raduni", keywords: ["ferrara", "raduni", "ci", "sono", "stati"], answer: "A Ferrara si sono svolti 1 Raduni Nazionali dei Bersaglieri: I° nel 1993.", category: "raduni_storici" },
    { id: "raduno_quanti_ferrara", question: "quanti raduni a ferrara", keywords: ["quanti", "raduni", "ferrara", "numero"], answer: "A Ferrara si sono svolti 1 Raduni Nazionali dei Bersaglieri: I° nel 1993.", category: "raduni_storici" },
    { id: "raduno_storia_ferrara", question: "ferrara raduni storia", keywords: ["ferrara", "raduni", "storia"], answer: "A Ferrara si sono svolti 1 Raduni Nazionali dei Bersaglieri: I° nel 1993.", category: "raduni_storici" },
    { id: "raduno_quali_anni_ferrara", question: "raduni ferrara quali anni", keywords: ["raduni", "ferrara", "anni", "quali"], answer: "A Ferrara si sono svolti 1 Raduni Nazionali dei Bersaglieri: I° nel 1993.", category: "raduni_storici" },
    { id: "raduno_ci_sono_stati_firenze", question: "a firenze ci sono stati dei raduni", keywords: ["firenze", "raduni", "ci", "sono", "stati"], answer: "A Firenze si sono svolti 2 Raduni Nazionali dei Bersaglieri: V° nel 1987, III° nel 2005.", category: "raduni_storici" },
    { id: "raduno_quanti_firenze", question: "quanti raduni a firenze", keywords: ["quanti", "raduni", "firenze", "numero"], answer: "A Firenze si sono svolti 2 Raduni Nazionali dei Bersaglieri: V° nel 1987, III° nel 2005.", category: "raduni_storici" },
    { id: "raduno_storia_firenze", question: "firenze raduni storia", keywords: ["firenze", "raduni", "storia"], answer: "A Firenze si sono svolti 2 Raduni Nazionali dei Bersaglieri: V° nel 1987, III° nel 2005.", category: "raduni_storici" },
    { id: "raduno_quali_anni_firenze", question: "raduni firenze quali anni", keywords: ["raduni", "firenze", "anni", "quali"], answer: "A Firenze si sono svolti 2 Raduni Nazionali dei Bersaglieri: V° nel 1987, III° nel 2005.", category: "raduni_storici" },
    { id: "raduno_ci_sono_stati_genova", question: "a genova ci sono stati dei raduni", keywords: ["genova", "raduni", "ci", "sono", "stati"], answer: "A Genova si sono svolti 2 Raduni Nazionali dei Bersaglieri: II° nel 1938, II° nel 1994.", category: "raduni_storici" },
    { id: "raduno_quanti_genova", question: "quanti raduni a genova", keywords: ["quanti", "raduni", "genova", "numero"], answer: "A Genova si sono svolti 2 Raduni Nazionali dei Bersaglieri: II° nel 1938, II° nel 1994.", category: "raduni_storici" },
    { id: "raduno_storia_genova", question: "genova raduni storia", keywords: ["genova", "raduni", "storia"], answer: "A Genova si sono svolti 2 Raduni Nazionali dei Bersaglieri: II° nel 1938, II° nel 1994.", category: "raduni_storici" },
    { id: "raduno_quali_anni_genova", question: "raduni genova quali anni", keywords: ["raduni", "genova", "anni", "quali"], answer: "A Genova si sono svolti 2 Raduni Nazionali dei Bersaglieri: II° nel 1938, II° nel 1994.", category: "raduni_storici" },
    { id: "raduno_ci_sono_stati_la_spezia", question: "a la spezia ci sono stati dei raduni", keywords: ["la", "spezia", "raduni", "ci", "sono", "stati"], answer: "A La Spezia si sono svolti 2 Raduni Nazionali dei Bersaglieri: VIII° nel 2000, X° nel 2023.", category: "raduni_storici" },
    { id: "raduno_quanti_la_spezia", question: "quanti raduni a la spezia", keywords: ["quanti", "raduni", "la", "spezia", "numero"], answer: "A La Spezia si sono svolti 2 Raduni Nazionali dei Bersaglieri: VIII° nel 2000, X° nel 2023.", category: "raduni_storici" },
    { id: "raduno_storia_la_spezia", question: "la spezia raduni storia", keywords: ["la", "spezia", "raduni", "storia"], answer: "A La Spezia si sono svolti 2 Raduni Nazionali dei Bersaglieri: VIII° nel 2000, X° nel 2023.", category: "raduni_storici" },
    { id: "raduno_quali_anni_la_spezia", question: "raduni la spezia quali anni", keywords: ["raduni", "la", "spezia", "anni", "quali"], answer: "A La Spezia si sono svolti 2 Raduni Nazionali dei Bersaglieri: VIII° nel 2000, X° nel 2023.", category: "raduni_storici" },
    { id: "raduno_ci_sono_stati_latina", question: "a latina ci sono stati dei raduni", keywords: ["latina", "raduni", "ci", "sono", "stati"], answer: "A Latina si sono svolti 1 Raduni Nazionali dei Bersaglieri: X° nel 2012.", category: "raduni_storici" },
    { id: "raduno_quanti_latina", question: "quanti raduni a latina", keywords: ["quanti", "raduni", "latina", "numero"], answer: "A Latina si sono svolti 1 Raduni Nazionali dei Bersaglieri: X° nel 2012.", category: "raduni_storici" },
    { id: "raduno_storia_latina", question: "latina raduni storia", keywords: ["latina", "raduni", "storia"], answer: "A Latina si sono svolti 1 Raduni Nazionali dei Bersaglieri: X° nel 2012.", category: "raduni_storici" },
    { id: "raduno_quali_anni_latina", question: "raduni latina quali anni", keywords: ["raduni", "latina", "anni", "quali"], answer: "A Latina si sono svolti 1 Raduni Nazionali dei Bersaglieri: X° nel 2012.", category: "raduni_storici" },
    { id: "raduno_ci_sono_stati_lignano_sabbiadoro", question: "a lignano sabbiadoro ci sono stati dei raduni", keywords: ["lignano", "sabbiadoro", "raduni", "ci", "sono", "stati"], answer: "A Lignano Sabbiadoro si sono svolti 1 Raduni Nazionali dei Bersaglieri: III° nel 2026.", category: "raduni_storici" },
    { id: "raduno_quanti_lignano_sabbiadoro", question: "quanti raduni a lignano sabbiadoro", keywords: ["quanti", "raduni", "lignano", "sabbiadoro", "numero"], answer: "A Lignano Sabbiadoro si sono svolti 1 Raduni Nazionali dei Bersaglieri: III° nel 2026.", category: "raduni_storici" },
    { id: "raduno_storia_lignano_sabbiadoro", question: "lignano sabbiadoro raduni storia", keywords: ["lignano", "sabbiadoro", "raduni", "storia"], answer: "A Lignano Sabbiadoro si sono svolti 1 Raduni Nazionali dei Bersaglieri: III° nel 2026.", category: "raduni_storici" },
    { id: "raduno_quali_anni_lignano_sabbiadoro", question: "raduni lignano sabbiadoro quali anni", keywords: ["raduni", "lignano", "sabbiadoro", "anni", "quali"], answer: "A Lignano Sabbiadoro si sono svolti 1 Raduni Nazionali dei Bersaglieri: III° nel 2026.", category: "raduni_storici" },
    { id: "raduno_ci_sono_stati_lucca", question: "a lucca ci sono stati dei raduni", keywords: ["lucca", "raduni", "ci", "sono", "stati"], answer: "A Lucca si sono svolti 1 Raduni Nazionali dei Bersaglieri: VI° nel 1998.", category: "raduni_storici" },
    { id: "raduno_quanti_lucca", question: "quanti raduni a lucca", keywords: ["quanti", "raduni", "lucca", "numero"], answer: "A Lucca si sono svolti 1 Raduni Nazionali dei Bersaglieri: VI° nel 1998.", category: "raduni_storici" },
    { id: "raduno_storia_lucca", question: "lucca raduni storia", keywords: ["lucca", "raduni", "storia"], answer: "A Lucca si sono svolti 1 Raduni Nazionali dei Bersaglieri: VI° nel 1998.", category: "raduni_storici" },
    { id: "raduno_quali_anni_lucca", question: "raduni lucca quali anni", keywords: ["raduni", "lucca", "anni", "quali"], answer: "A Lucca si sono svolti 1 Raduni Nazionali dei Bersaglieri: VI° nel 1998.", category: "raduni_storici" },
    { id: "raduno_ci_sono_stati_mantova", question: "a mantova ci sono stati dei raduni", keywords: ["mantova", "raduni", "ci", "sono", "stati"], answer: "A Mantova si sono svolti 1 Raduni Nazionali dei Bersaglieri: IV° nel 1926.", category: "raduni_storici" },
    { id: "raduno_quanti_mantova", question: "quanti raduni a mantova", keywords: ["quanti", "raduni", "mantova", "numero"], answer: "A Mantova si sono svolti 1 Raduni Nazionali dei Bersaglieri: IV° nel 1926.", category: "raduni_storici" },
    { id: "raduno_storia_mantova", question: "mantova raduni storia", keywords: ["mantova", "raduni", "storia"], answer: "A Mantova si sono svolti 1 Raduni Nazionali dei Bersaglieri: IV° nel 1926.", category: "raduni_storici" },
    { id: "raduno_quali_anni_mantova", question: "raduni mantova quali anni", keywords: ["raduni", "mantova", "anni", "quali"], answer: "A Mantova si sono svolti 1 Raduni Nazionali dei Bersaglieri: IV° nel 1926.", category: "raduni_storici" },
    { id: "raduno_ci_sono_stati_marsala", question: "a marsala ci sono stati dei raduni", keywords: ["marsala", "raduni", "ci", "sono", "stati"], answer: "A Marsala si sono svolti 1 Raduni Nazionali dei Bersaglieri: II° nel 2025.", category: "raduni_storici" },
    { id: "raduno_quanti_marsala", question: "quanti raduni a marsala", keywords: ["quanti", "raduni", "marsala", "numero"], answer: "A Marsala si sono svolti 1 Raduni Nazionali dei Bersaglieri: II° nel 2025.", category: "raduni_storici" },
    { id: "raduno_storia_marsala", question: "marsala raduni storia", keywords: ["marsala", "raduni", "storia"], answer: "A Marsala si sono svolti 1 Raduni Nazionali dei Bersaglieri: II° nel 2025.", category: "raduni_storici" },
    { id: "raduno_quali_anni_marsala", question: "raduni marsala quali anni", keywords: ["raduni", "marsala", "anni", "quali"], answer: "A Marsala si sono svolti 1 Raduni Nazionali dei Bersaglieri: II° nel 2025.", category: "raduni_storici" },
    { id: "raduno_ci_sono_stati_matera", question: "a matera ci sono stati dei raduni", keywords: ["matera", "raduni", "ci", "sono", "stati"], answer: "A Matera si sono svolti 1 Raduni Nazionali dei Bersaglieri: VII° nel 2019.", category: "raduni_storici" },
    { id: "raduno_quanti_matera", question: "quanti raduni a matera", keywords: ["quanti", "raduni", "matera", "numero"], answer: "A Matera si sono svolti 1 Raduni Nazionali dei Bersaglieri: VII° nel 2019.", category: "raduni_storici" },
    { id: "raduno_storia_matera", question: "matera raduni storia", keywords: ["matera", "raduni", "storia"], answer: "A Matera si sono svolti 1 Raduni Nazionali dei Bersaglieri: VII° nel 2019.", category: "raduni_storici" },
    { id: "raduno_quali_anni_matera", question: "raduni matera quali anni", keywords: ["raduni", "matera", "anni", "quali"], answer: "A Matera si sono svolti 1 Raduni Nazionali dei Bersaglieri: VII° nel 2019.", category: "raduni_storici" },
    { id: "raduno_ci_sono_stati_milano", question: "a milano ci sono stati dei raduni", keywords: ["milano", "raduni", "ci", "sono", "stati"], answer: "A Milano si sono svolti 4 Raduni Nazionali dei Bersaglieri: X° nel 1934, IV° nel 1955, V° nel 1977, VIII° nel 2010.", category: "raduni_storici" },
    { id: "raduno_quanti_milano", question: "quanti raduni a milano", keywords: ["quanti", "raduni", "milano", "numero"], answer: "A Milano si sono svolti 4 Raduni Nazionali dei Bersaglieri: X° nel 1934, IV° nel 1955, V° nel 1977, VIII° nel 2010.", category: "raduni_storici" },
    { id: "raduno_storia_milano", question: "milano raduni storia", keywords: ["milano", "raduni", "storia"], answer: "A Milano si sono svolti 4 Raduni Nazionali dei Bersaglieri: X° nel 1934, IV° nel 1955, V° nel 1977, VIII° nel 2010.", category: "raduni_storici" },
    { id: "raduno_quali_anni_milano", question: "raduni milano quali anni", keywords: ["raduni", "milano", "anni", "quali"], answer: "A Milano si sono svolti 4 Raduni Nazionali dei Bersaglieri: X° nel 1934, IV° nel 1955, V° nel 1977, VIII° nel 2010.", category: "raduni_storici" },
    { id: "raduno_ci_sono_stati_napoli", question: "a napoli ci sono stati dei raduni", keywords: ["napoli", "raduni", "ci", "sono", "stati"], answer: "A Napoli si sono svolti 4 Raduni Nazionali dei Bersaglieri: VII° nel 1929, IX° nel 1965, VII° nel 1979, V° nel 2007.", category: "raduni_storici" },
    { id: "raduno_quanti_napoli", question: "quanti raduni a napoli", keywords: ["quanti", "raduni", "napoli", "numero"], answer: "A Napoli si sono svolti 4 Raduni Nazionali dei Bersaglieri: VII° nel 1929, IX° nel 1965, VII° nel 1979, V° nel 2007.", category: "raduni_storici" },
    { id: "raduno_storia_napoli", question: "napoli raduni storia", keywords: ["napoli", "raduni", "storia"], answer: "A Napoli si sono svolti 4 Raduni Nazionali dei Bersaglieri: VII° nel 1929, IX° nel 1965, VII° nel 1979, V° nel 2007.", category: "raduni_storici" },
    { id: "raduno_quali_anni_napoli", question: "raduni napoli quali anni", keywords: ["raduni", "napoli", "anni", "quali"], answer: "A Napoli si sono svolti 4 Raduni Nazionali dei Bersaglieri: VII° nel 1929, IX° nel 1965, VII° nel 1979, V° nel 2007.", category: "raduni_storici" },
    { id: "raduno_ci_sono_stati_palermo", question: "a palermo ci sono stati dei raduni", keywords: ["palermo", "raduni", "ci", "sono", "stati"], answer: "A Palermo si sono svolti 2 Raduni Nazionali dei Bersaglieri: VI° nel 1958, IV° nel 2016.", category: "raduni_storici" },
    { id: "raduno_quanti_palermo", question: "quanti raduni a palermo", keywords: ["quanti", "raduni", "palermo", "numero"], answer: "A Palermo si sono svolti 2 Raduni Nazionali dei Bersaglieri: VI° nel 1958, IV° nel 2016.", category: "raduni_storici" },
    { id: "raduno_storia_palermo", question: "palermo raduni storia", keywords: ["palermo", "raduni", "storia"], answer: "A Palermo si sono svolti 2 Raduni Nazionali dei Bersaglieri: VI° nel 1958, IV° nel 2016.", category: "raduni_storici" },
    { id: "raduno_quali_anni_palermo", question: "raduni palermo quali anni", keywords: ["raduni", "palermo", "anni", "quali"], answer: "A Palermo si sono svolti 2 Raduni Nazionali dei Bersaglieri: VI° nel 1958, IV° nel 2016.", category: "raduni_storici" },
    { id: "raduno_ci_sono_stati_perugia", question: "a perugia ci sono stati dei raduni", keywords: ["perugia", "raduni", "ci", "sono", "stati"], answer: "A Perugia si sono svolti 2 Raduni Nazionali dei Bersaglieri: VI° nel 1928, L° nel 2002.", category: "raduni_storici" },
    { id: "raduno_quanti_perugia", question: "quanti raduni a perugia", keywords: ["quanti", "raduni", "perugia", "numero"], answer: "A Perugia si sono svolti 2 Raduni Nazionali dei Bersaglieri: VI° nel 1928, L° nel 2002.", category: "raduni_storici" },
    { id: "raduno_storia_perugia", question: "perugia raduni storia", keywords: ["perugia", "raduni", "storia"], answer: "A Perugia si sono svolti 2 Raduni Nazionali dei Bersaglieri: VI° nel 1928, L° nel 2002.", category: "raduni_storici" },
    { id: "raduno_quali_anni_perugia", question: "raduni perugia quali anni", keywords: ["raduni", "perugia", "anni", "quali"], answer: "A Perugia si sono svolti 2 Raduni Nazionali dei Bersaglieri: VI° nel 1928, L° nel 2002.", category: "raduni_storici" },
    { id: "raduno_ci_sono_stati_pesaro", question: "a pesaro ci sono stati dei raduni", keywords: ["pesaro", "raduni", "ci", "sono", "stati"], answer: "A Pesaro si sono svolti 1 Raduni Nazionali dei Bersaglieri: X° nel 1982.", category: "raduni_storici" },
    { id: "raduno_quanti_pesaro", question: "quanti raduni a pesaro", keywords: ["quanti", "raduni", "pesaro", "numero"], answer: "A Pesaro si sono svolti 1 Raduni Nazionali dei Bersaglieri: X° nel 1982.", category: "raduni_storici" },
    { id: "raduno_storia_pesaro", question: "pesaro raduni storia", keywords: ["pesaro", "raduni", "storia"], answer: "A Pesaro si sono svolti 1 Raduni Nazionali dei Bersaglieri: X° nel 1982.", category: "raduni_storici" },
    { id: "raduno_quali_anni_pesaro", question: "raduni pesaro quali anni", keywords: ["raduni", "pesaro", "anni", "quali"], answer: "A Pesaro si sono svolti 1 Raduni Nazionali dei Bersaglieri: X° nel 1982.", category: "raduni_storici" },
    { id: "raduno_ci_sono_stati_pescara", question: "a pescara ci sono stati dei raduni", keywords: ["pescara", "raduni", "ci", "sono", "stati"], answer: "A Pescara si sono svolti 3 Raduni Nazionali dei Bersaglieri: II° nel 1972, IV° nel 1996, V° nel 2017.", category: "raduni_storici" },
    { id: "raduno_quanti_pescara", question: "quanti raduni a pescara", keywords: ["quanti", "raduni", "pescara", "numero"], answer: "A Pescara si sono svolti 3 Raduni Nazionali dei Bersaglieri: II° nel 1972, IV° nel 1996, V° nel 2017.", category: "raduni_storici" },
    { id: "raduno_storia_pescara", question: "pescara raduni storia", keywords: ["pescara", "raduni", "storia"], answer: "A Pescara si sono svolti 3 Raduni Nazionali dei Bersaglieri: II° nel 1972, IV° nel 1996, V° nel 2017.", category: "raduni_storici" },
    { id: "raduno_quali_anni_pescara", question: "raduni pescara quali anni", keywords: ["raduni", "pescara", "anni", "quali"], answer: "A Pescara si sono svolti 3 Raduni Nazionali dei Bersaglieri: II° nel 1972, IV° nel 1996, V° nel 2017.", category: "raduni_storici" },
    { id: "raduno_ci_sono_stati_pordenone", question: "a pordenone ci sono stati dei raduni", keywords: ["pordenone", "raduni", "ci", "sono", "stati"], answer: "A Pordenone si sono svolti 1 Raduni Nazionali dei Bersaglieri: VI° nel 2008.", category: "raduni_storici" },
    { id: "raduno_quanti_pordenone", question: "quanti raduni a pordenone", keywords: ["quanti", "raduni", "pordenone", "numero"], answer: "A Pordenone si sono svolti 1 Raduni Nazionali dei Bersaglieri: VI° nel 2008.", category: "raduni_storici" },
    { id: "raduno_storia_pordenone", question: "pordenone raduni storia", keywords: ["pordenone", "raduni", "storia"], answer: "A Pordenone si sono svolti 1 Raduni Nazionali dei Bersaglieri: VI° nel 2008.", category: "raduni_storici" },
    { id: "raduno_quali_anni_pordenone", question: "raduni pordenone quali anni", keywords: ["raduni", "pordenone", "anni", "quali"], answer: "A Pordenone si sono svolti 1 Raduni Nazionali dei Bersaglieri: VI° nel 2008.", category: "raduni_storici" },
    { id: "raduno_ci_sono_stati_ravenna", question: "a ravenna ci sono stati dei raduni", keywords: ["ravenna", "raduni", "ci", "sono", "stati"], answer: "A Ravenna si sono svolti 1 Raduni Nazionali dei Bersaglieri: X° nel 1967.", category: "raduni_storici" },
    { id: "raduno_quanti_ravenna", question: "quanti raduni a ravenna", keywords: ["quanti", "raduni", "ravenna", "numero"], answer: "A Ravenna si sono svolti 1 Raduni Nazionali dei Bersaglieri: X° nel 1967.", category: "raduni_storici" },
    { id: "raduno_storia_ravenna", question: "ravenna raduni storia", keywords: ["ravenna", "raduni", "storia"], answer: "A Ravenna si sono svolti 1 Raduni Nazionali dei Bersaglieri: X° nel 1967.", category: "raduni_storici" },
    { id: "raduno_quali_anni_ravenna", question: "raduni ravenna quali anni", keywords: ["raduni", "ravenna", "anni", "quali"], answer: "A Ravenna si sono svolti 1 Raduni Nazionali dei Bersaglieri: X° nel 1967.", category: "raduni_storici" },
    { id: "raduno_ci_sono_stati_rimini", question: "a rimini ci sono stati dei raduni", keywords: ["rimini", "raduni", "ci", "sono", "stati"], answer: "A Rimini si sono svolti 2 Raduni Nazionali dei Bersaglieri: VIII° nel 1980, III° nel 2015.", category: "raduni_storici" },
    { id: "raduno_quanti_rimini", question: "quanti raduni a rimini", keywords: ["quanti", "raduni", "rimini", "numero"], answer: "A Rimini si sono svolti 2 Raduni Nazionali dei Bersaglieri: VIII° nel 1980, III° nel 2015.", category: "raduni_storici" },
    { id: "raduno_storia_rimini", question: "rimini raduni storia", keywords: ["rimini", "raduni", "storia"], answer: "A Rimini si sono svolti 2 Raduni Nazionali dei Bersaglieri: VIII° nel 1980, III° nel 2015.", category: "raduni_storici" },
    { id: "raduno_quali_anni_rimini", question: "raduni rimini quali anni", keywords: ["raduni", "rimini", "anni", "quali"], answer: "A Rimini si sono svolti 2 Raduni Nazionali dei Bersaglieri: VIII° nel 1980, III° nel 2015.", category: "raduni_storici" },
    { id: "raduno_ci_sono_stati_roma", question: "a roma ci sono stati dei raduni", keywords: ["roma", "raduni", "ci", "sono", "stati"], answer: "A Roma si sono svolti 4 Raduni Nazionali dei Bersaglieri: IX° nel 1932, VIII° nel 1963, I° nel 1970, VIII° nel 2021.", category: "raduni_storici" },
    { id: "raduno_quanti_roma", question: "quanti raduni a roma", keywords: ["quanti", "raduni", "roma", "numero"], answer: "A Roma si sono svolti 4 Raduni Nazionali dei Bersaglieri: IX° nel 1932, VIII° nel 1963, I° nel 1970, VIII° nel 2021.", category: "raduni_storici" },
    { id: "raduno_storia_roma", question: "roma raduni storia", keywords: ["roma", "raduni", "storia"], answer: "A Roma si sono svolti 4 Raduni Nazionali dei Bersaglieri: IX° nel 1932, VIII° nel 1963, I° nel 1970, VIII° nel 2021.", category: "raduni_storici" },
    { id: "raduno_quali_anni_roma", question: "raduni roma quali anni", keywords: ["raduni", "roma", "anni", "quali"], answer: "A Roma si sono svolti 4 Raduni Nazionali dei Bersaglieri: IX° nel 1932, VIII° nel 1963, I° nel 1970, VIII° nel 2021.", category: "raduni_storici" },
    { id: "raduno_ci_sono_stati_salerno", question: "a salerno ci sono stati dei raduni", keywords: ["salerno", "raduni", "ci", "sono", "stati"], answer: "A Salerno si sono svolti 1 Raduni Nazionali dei Bersaglieri: I° nel 2013.", category: "raduni_storici" },
    { id: "raduno_quanti_salerno", question: "quanti raduni a salerno", keywords: ["quanti", "raduni", "salerno", "numero"], answer: "A Salerno si sono svolti 1 Raduni Nazionali dei Bersaglieri: I° nel 2013.", category: "raduni_storici" },
    { id: "raduno_storia_salerno", question: "salerno raduni storia", keywords: ["salerno", "raduni", "storia"], answer: "A Salerno si sono svolti 1 Raduni Nazionali dei Bersaglieri: I° nel 2013.", category: "raduni_storici" },
    { id: "raduno_quali_anni_salerno", question: "raduni salerno quali anni", keywords: ["raduni", "salerno", "anni", "quali"], answer: "A Salerno si sono svolti 1 Raduni Nazionali dei Bersaglieri: I° nel 2013.", category: "raduni_storici" },
    { id: "raduno_ci_sono_stati_san_giovanni_rotondo", question: "a san giovanni rotondo ci sono stati dei raduni", keywords: ["san", "giovanni", "rotondo", "raduni", "ci", "sono", "stati"], answer: "A San Giovanni Rotondo si sono svolti 1 Raduni Nazionali dei Bersaglieri: VII° nel 2009.", category: "raduni_storici" },
    { id: "raduno_quanti_san_giovanni_rotondo", question: "quanti raduni a san giovanni rotondo", keywords: ["quanti", "raduni", "san", "giovanni", "rotondo", "numero"], answer: "A San Giovanni Rotondo si sono svolti 1 Raduni Nazionali dei Bersaglieri: VII° nel 2009.", category: "raduni_storici" },
    { id: "raduno_storia_san_giovanni_rotondo", question: "san giovanni rotondo raduni storia", keywords: ["san", "giovanni", "rotondo", "raduni", "storia"], answer: "A San Giovanni Rotondo si sono svolti 1 Raduni Nazionali dei Bersaglieri: VII° nel 2009.", category: "raduni_storici" },
    { id: "raduno_quali_anni_san_giovanni_rotondo", question: "raduni san giovanni rotondo quali anni", keywords: ["raduni", "san", "giovanni", "rotondo", "anni", "quali"], answer: "A San Giovanni Rotondo si sono svolti 1 Raduni Nazionali dei Bersaglieri: VII° nel 2009.", category: "raduni_storici" },
    { id: "raduno_ci_sono_stati_senigallia", question: "a senigallia ci sono stati dei raduni", keywords: ["senigallia", "raduni", "ci", "sono", "stati"], answer: "A Senigallia si sono svolti 1 Raduni Nazionali dei Bersaglieri: VII° nel 1989.", category: "raduni_storici" },
    { id: "raduno_quanti_senigallia", question: "quanti raduni a senigallia", keywords: ["quanti", "raduni", "senigallia", "numero"], answer: "A Senigallia si sono svolti 1 Raduni Nazionali dei Bersaglieri: VII° nel 1989.", category: "raduni_storici" },
    { id: "raduno_storia_senigallia", question: "senigallia raduni storia", keywords: ["senigallia", "raduni", "storia"], answer: "A Senigallia si sono svolti 1 Raduni Nazionali dei Bersaglieri: VII° nel 1989.", category: "raduni_storici" },
    { id: "raduno_quali_anni_senigallia", question: "raduni senigallia quali anni", keywords: ["raduni", "senigallia", "anni", "quali"], answer: "A Senigallia si sono svolti 1 Raduni Nazionali dei Bersaglieri: VII° nel 1989.", category: "raduni_storici" },
    { id: "raduno_ci_sono_stati_siena", question: "a siena ci sono stati dei raduni", keywords: ["siena", "raduni", "ci", "sono", "stati"], answer: "A Siena si sono svolti 1 Raduni Nazionali dei Bersaglieri: VI° nel 1978.", category: "raduni_storici" },
    { id: "raduno_quanti_siena", question: "quanti raduni a siena", keywords: ["quanti", "raduni", "siena", "numero"], answer: "A Siena si sono svolti 1 Raduni Nazionali dei Bersaglieri: VI° nel 1978.", category: "raduni_storici" },
    { id: "raduno_storia_siena", question: "siena raduni storia", keywords: ["siena", "raduni", "storia"], answer: "A Siena si sono svolti 1 Raduni Nazionali dei Bersaglieri: VI° nel 1978.", category: "raduni_storici" },
    { id: "raduno_quali_anni_siena", question: "raduni siena quali anni", keywords: ["raduni", "siena", "anni", "quali"], answer: "A Siena si sono svolti 1 Raduni Nazionali dei Bersaglieri: VI° nel 1978.", category: "raduni_storici" },
    { id: "raduno_ci_sono_stati_torino", question: "a torino ci sono stati dei raduni", keywords: ["torino", "raduni", "ci", "sono", "stati"], answer: "A Torino si sono svolti 4 Raduni Nazionali dei Bersaglieri: III° nel 1925, VII° nel 1961, IV° nel 1986, IX° nel 2011.", category: "raduni_storici" },
    { id: "raduno_quanti_torino", question: "quanti raduni a torino", keywords: ["quanti", "raduni", "torino", "numero"], answer: "A Torino si sono svolti 4 Raduni Nazionali dei Bersaglieri: III° nel 1925, VII° nel 1961, IV° nel 1986, IX° nel 2011.", category: "raduni_storici" },
    { id: "raduno_storia_torino", question: "torino raduni storia", keywords: ["torino", "raduni", "storia"], answer: "A Torino si sono svolti 4 Raduni Nazionali dei Bersaglieri: III° nel 1925, VII° nel 1961, IV° nel 1986, IX° nel 2011.", category: "raduni_storici" },
    { id: "raduno_quali_anni_torino", question: "raduni torino quali anni", keywords: ["raduni", "torino", "anni", "quali"], answer: "A Torino si sono svolti 4 Raduni Nazionali dei Bersaglieri: III° nel 1925, VII° nel 1961, IV° nel 1986, IX° nel 2011.", category: "raduni_storici" },
    { id: "raduno_ci_sono_stati_trento", question: "a trento ci sono stati dei raduni", keywords: ["trento", "raduni", "ci", "sono", "stati"], answer: "A Trento si sono svolti 1 Raduni Nazionali dei Bersaglieri: V° nel 1927.", category: "raduni_storici" },
    { id: "raduno_quanti_trento", question: "quanti raduni a trento", keywords: ["quanti", "raduni", "trento", "numero"], answer: "A Trento si sono svolti 1 Raduni Nazionali dei Bersaglieri: V° nel 1927.", category: "raduni_storici" },
    { id: "raduno_storia_trento", question: "trento raduni storia", keywords: ["trento", "raduni", "storia"], answer: "A Trento si sono svolti 1 Raduni Nazionali dei Bersaglieri: V° nel 1927.", category: "raduni_storici" },
    { id: "raduno_quali_anni_trento", question: "raduni trento quali anni", keywords: ["raduni", "trento", "anni", "quali"], answer: "A Trento si sono svolti 1 Raduni Nazionali dei Bersaglieri: V° nel 1927.", category: "raduni_storici" },
    { id: "raduno_ci_sono_stati_trieste", question: "a trieste ci sono stati dei raduni", keywords: ["trieste", "raduni", "ci", "sono", "stati"], answer: "A Trieste si sono svolti 3 Raduni Nazionali dei Bersaglieri: I° nel 1923, V° nel 1956, V° nel 1997.", category: "raduni_storici" },
    { id: "raduno_quanti_trieste", question: "quanti raduni a trieste", keywords: ["quanti", "raduni", "trieste", "numero"], answer: "A Trieste si sono svolti 3 Raduni Nazionali dei Bersaglieri: I° nel 1923, V° nel 1956, V° nel 1997.", category: "raduni_storici" },
    { id: "raduno_storia_trieste", question: "trieste raduni storia", keywords: ["trieste", "raduni", "storia"], answer: "A Trieste si sono svolti 3 Raduni Nazionali dei Bersaglieri: I° nel 1923, V° nel 1956, V° nel 1997.", category: "raduni_storici" },
    { id: "raduno_quali_anni_trieste", question: "raduni trieste quali anni", keywords: ["raduni", "trieste", "anni", "quali"], answer: "A Trieste si sono svolti 3 Raduni Nazionali dei Bersaglieri: I° nel 1923, V° nel 1956, V° nel 1997.", category: "raduni_storici" },
    { id: "raduno_ci_sono_stati_venezia", question: "a venezia ci sono stati dei raduni", keywords: ["venezia", "raduni", "ci", "sono", "stati"], answer: "A Venezia si sono svolti 1 Raduni Nazionali dei Bersaglieri: III° nel 1974.", category: "raduni_storici" },
    { id: "raduno_quanti_venezia", question: "quanti raduni a venezia", keywords: ["quanti", "raduni", "venezia", "numero"], answer: "A Venezia si sono svolti 1 Raduni Nazionali dei Bersaglieri: III° nel 1974.", category: "raduni_storici" },
    { id: "raduno_storia_venezia", question: "venezia raduni storia", keywords: ["venezia", "raduni", "storia"], answer: "A Venezia si sono svolti 1 Raduni Nazionali dei Bersaglieri: III° nel 1974.", category: "raduni_storici" },
    { id: "raduno_quali_anni_venezia", question: "raduni venezia quali anni", keywords: ["raduni", "venezia", "anni", "quali"], answer: "A Venezia si sono svolti 1 Raduni Nazionali dei Bersaglieri: III° nel 1974.", category: "raduni_storici" },
    { id: "raduno_ci_sono_stati_vercelli", question: "a vercelli ci sono stati dei raduni", keywords: ["vercelli", "raduni", "ci", "sono", "stati"], answer: "A Vercelli si sono svolti 1 Raduni Nazionali dei Bersaglieri: IV° nel 2006.", category: "raduni_storici" },
    { id: "raduno_quanti_vercelli", question: "quanti raduni a vercelli", keywords: ["quanti", "raduni", "vercelli", "numero"], answer: "A Vercelli si sono svolti 1 Raduni Nazionali dei Bersaglieri: IV° nel 2006.", category: "raduni_storici" },
    { id: "raduno_storia_vercelli", question: "vercelli raduni storia", keywords: ["vercelli", "raduni", "storia"], answer: "A Vercelli si sono svolti 1 Raduni Nazionali dei Bersaglieri: IV° nel 2006.", category: "raduni_storici" },
    { id: "raduno_quali_anni_vercelli", question: "raduni vercelli quali anni", keywords: ["raduni", "vercelli", "anni", "quali"], answer: "A Vercelli si sono svolti 1 Raduni Nazionali dei Bersaglieri: IV° nel 2006.", category: "raduni_storici" },
    { id: "raduno_ci_sono_stati_viareggio", question: "a viareggio ci sono stati dei raduni", keywords: ["viareggio", "raduni", "ci", "sono", "stati"], answer: "A Viareggio si sono svolti 1 Raduni Nazionali dei Bersaglieri: I° nel 1983.", category: "raduni_storici" },
    { id: "raduno_quanti_viareggio", question: "quanti raduni a viareggio", keywords: ["quanti", "raduni", "viareggio", "numero"], answer: "A Viareggio si sono svolti 1 Raduni Nazionali dei Bersaglieri: I° nel 1983.", category: "raduni_storici" },
    { id: "raduno_storia_viareggio", question: "viareggio raduni storia", keywords: ["viareggio", "raduni", "storia"], answer: "A Viareggio si sono svolti 1 Raduni Nazionali dei Bersaglieri: I° nel 1983.", category: "raduni_storici" },
    { id: "raduno_quali_anni_viareggio", question: "raduni viareggio quali anni", keywords: ["raduni", "viareggio", "anni", "quali"], answer: "A Viareggio si sono svolti 1 Raduni Nazionali dei Bersaglieri: I° nel 1983.", category: "raduni_storici" },
    { id: "raduno_ci_sono_stati_vicenza", question: "a vicenza ci sono stati dei raduni", keywords: ["vicenza", "raduni", "ci", "sono", "stati"], answer: "A Vicenza si sono svolti 1 Raduni Nazionali dei Bersaglieri: III° nel 1995.", category: "raduni_storici" },
    { id: "raduno_quanti_vicenza", question: "quanti raduni a vicenza", keywords: ["quanti", "raduni", "vicenza", "numero"], answer: "A Vicenza si sono svolti 1 Raduni Nazionali dei Bersaglieri: III° nel 1995.", category: "raduni_storici" },
    { id: "raduno_storia_vicenza", question: "vicenza raduni storia", keywords: ["vicenza", "raduni", "storia"], answer: "A Vicenza si sono svolti 1 Raduni Nazionali dei Bersaglieri: III° nel 1995.", category: "raduni_storici" },
    { id: "raduno_quali_anni_vicenza", question: "raduni vicenza quali anni", keywords: ["raduni", "vicenza", "anni", "quali"], answer: "A Vicenza si sono svolti 1 Raduni Nazionali dei Bersaglieri: III° nel 1995.", category: "raduni_storici" },
    { id: "raduno_ci_sono_stati_vigevano", question: "a vigevano ci sono stati dei raduni", keywords: ["vigevano", "raduni", "ci", "sono", "stati"], answer: "A Vigevano si sono svolti 1 Raduni Nazionali dei Bersaglieri: IV° nel 2027.", category: "raduni_storici" },
    { id: "raduno_quanti_vigevano", question: "quanti raduni a vigevano", keywords: ["quanti", "raduni", "vigevano", "numero"], answer: "A Vigevano si sono svolti 1 Raduni Nazionali dei Bersaglieri: IV° nel 2027.", category: "raduni_storici" },
    { id: "raduno_storia_vigevano", question: "vigevano raduni storia", keywords: ["vigevano", "raduni", "storia"], answer: "A Vigevano si sono svolti 1 Raduni Nazionali dei Bersaglieri: IV° nel 2027.", category: "raduni_storici" },
    { id: "raduno_quali_anni_vigevano", question: "raduni vigevano quali anni", keywords: ["raduni", "vigevano", "anni", "quali"], answer: "A Vigevano si sono svolti 1 Raduni Nazionali dei Bersaglieri: IV° nel 2027.", category: "raduni_storici" },
{ id: "faq_1_main", question: "Quando e dove si terrà il Raduno Nazionale dei Bersaglieri 2027?", keywords: ["quando", "e", "dove", "si", "terr\u00e0", "informazioni", "generali", "e"], answer: "Il Raduno Nazionale dei Bersaglieri 2027 si terrà a Vigevano, una storica città ricca di storia e tradizioni situata nella provincia di Pavia, in Lombardia. Le giornate ufficiali sono da giovedì 20 maggio a domenica 23 maggio 2027, con un programma di celebrazioni, sfilate e commemorazioni e un'attesa di oltre 20.000 partecipanti.", category: "faq_bersaglieri" },
    { id: "faq_1_var1", question: "Quali sono le date ufficiali, il periodo esatto e la località del 74° Raduno Nazionale Bersaglieri?", keywords: ["quali", "sono", "le", "date", "ufficiali,", "il", "informazioni", "generali"], answer: "Il Raduno Nazionale dei Bersaglieri 2027 si terrà a Vigevano, una storica città ricca di storia e tradizioni situata nella provincia di Pavia, in Lombardia. Le giornate ufficiali sono da giovedì 20 maggio a domenica 23 maggio 2027, con un programma di celebrazioni, sfilate e commemorazioni e un'attesa di oltre 20.000 partecipanti.", category: "faq_bersaglieri" },
    { id: "faq_1_var2", question: "In che giorni c'è il raduno dei bersaglieri a Vigevano nel 2027? Quando arrivano?", keywords: ["in", "che", "giorni", "c'\u00e8", "il", "raduno", "informazioni", "generali"], answer: "Il Raduno Nazionale dei Bersaglieri 2027 si terrà a Vigevano, una storica città ricca di storia e tradizioni situata nella provincia di Pavia, in Lombardia. Le giornate ufficiali sono da giovedì 20 maggio a domenica 23 maggio 2027, con un programma di celebrazioni, sfilate e commemorazioni e un'attesa di oltre 20.000 partecipanti.", category: "faq_bersaglieri" },
    { id: "faq_1_var3", question: "date raduno vigevano 2027 periodo giorni luogo dove si tiene", keywords: ["date", "raduno", "vigevano", "2027", "periodo", "giorni", "informazioni", "generali"], answer: "Il Raduno Nazionale dei Bersaglieri 2027 si terrà a Vigevano, una storica città ricca di storia e tradizioni situata nella provincia di Pavia, in Lombardia. Le giornate ufficiali sono da giovedì 20 maggio a domenica 23 maggio 2027, con un programma di celebrazioni, sfilate e commemorazioni e un'attesa di oltre 20.000 partecipanti.", category: "faq_bersaglieri" },
    { id: "faq_2_main", question: "Qual è il legame storico tra la città di Vigevano e i Bersaglieri?", keywords: ["qual", "\u00e8", "il", "legame", "storico", "storia", "locale", "e"], answer: "La presenza dei Bersaglieri e la tradizione militare a Vigevano sono storicamente documentate ed eccezionali. Tra il 1960 e il 1968, il Castello Sforzesco è stato la sede del 3° Battaglione del 67° Reggimento Fanteria 'Legnano', unità appartenente alla prestigiosa Divisione Fanteria 'Legnano' che aveva combattuto nella Guerra di Liberazione. I militari di leva hanno svolto addestramento e servizi di guardia nel castello fino al 13 marzo 1968, giorno della dismissione della base e della cessione del castello al demanio e poi al Comune. Parallelamente, la città era legata ai veri Bersaglieri del 3° Reggimento Bersaglieri di stanza nella celebre Caserma 'Mameli' di Milano. Le compagnie distaccate del XXV e del XXVIII Battaglione Bersaglieri venivano periodicamente movimentate in Lomellina per esercitazioni sul campo, supporto logistico e presidio temporaneo. I testimoni dell'epoca ricordano i Bersaglieri passeggiare in 'libera uscita' per le vie di Vigevano, immediatamente riconoscibili dal tipico fez con il fiocco rosso cremisi, creando un profondo legame affettivo e un sentimento di partecipazione radicato nella memoria della comunità vigevanese.", category: "faq_bersaglieri" },
    { id: "faq_2_var1", question: "Quali reparti militari o storici legano la città di Vigevano alla tradizione dei Bersaglieri e della Divisione Legnano?", keywords: ["quali", "reparti", "militari", "o", "storici", "legano", "storia", "locale"], answer: "La presenza dei Bersaglieri e la tradizione militare a Vigevano sono storicamente documentate ed eccezionali. Tra il 1960 e il 1968, il Castello Sforzesco è stato la sede del 3° Battaglione del 67° Reggimento Fanteria 'Legnano', unità appartenente alla prestigiosa Divisione Fanteria 'Legnano' che aveva combattuto nella Guerra di Liberazione. I militari di leva hanno svolto addestramento e servizi di guardia nel castello fino al 13 marzo 1968, giorno della dismissione della base e della cessione del castello al demanio e poi al Comune. Parallelamente, la città era legata ai veri Bersaglieri del 3° Reggimento Bersaglieri di stanza nella celebre Caserma 'Mameli' di Milano. Le compagnie distaccate del XXV e del XXVIII Battaglione Bersaglieri venivano periodicamente movimentate in Lomellina per esercitazioni sul campo, supporto logistico e presidio temporaneo. I testimoni dell'epoca ricordano i Bersaglieri passeggiare in 'libera uscita' per le vie di Vigevano, immediatamente riconoscibili dal tipico fez con il fiocco rosso cremisi, creando un profondo legame affettivo e un sentimento di partecipazione radicato nella memoria della comunità vigevanese.", category: "faq_bersaglieri" },
    { id: "faq_2_var2", question: "Ma i bersaglieri sono mai stati di stanza a Vigevano nel passato? Qual era la loro caserma?", keywords: ["ma", "i", "bersaglieri", "sono", "mai", "stati", "storia", "locale"], answer: "La presenza dei Bersaglieri e la tradizione militare a Vigevano sono storicamente documentate ed eccezionali. Tra il 1960 e il 1968, il Castello Sforzesco è stato la sede del 3° Battaglione del 67° Reggimento Fanteria 'Legnano', unità appartenente alla prestigiosa Divisione Fanteria 'Legnano' che aveva combattuto nella Guerra di Liberazione. I militari di leva hanno svolto addestramento e servizi di guardia nel castello fino al 13 marzo 1968, giorno della dismissione della base e della cessione del castello al demanio e poi al Comune. Parallelamente, la città era legata ai veri Bersaglieri del 3° Reggimento Bersaglieri di stanza nella celebre Caserma 'Mameli' di Milano. Le compagnie distaccate del XXV e del XXVIII Battaglione Bersaglieri venivano periodicamente movimentate in Lomellina per esercitazioni sul campo, supporto logistico e presidio temporaneo. I testimoni dell'epoca ricordano i Bersaglieri passeggiare in 'libera uscita' per le vie di Vigevano, immediatamente riconoscibili dal tipico fez con il fiocco rosso cremisi, creando un profondo legame affettivo e un sentimento di partecipazione radicato nella memoria della comunità vigevanese.", category: "faq_bersaglieri" },
    { id: "faq_2_var3", question: "storia bersaglieri vigevano castello sforzesco 67 reggimento legnano divisione fanteria caserma mameli milano", keywords: ["storia", "bersaglieri", "vigevano", "castello", "sforzesco", "67", "storia", "locale"], answer: "La presenza dei Bersaglieri e la tradizione militare a Vigevano sono storicamente documentate ed eccezionali. Tra il 1960 e il 1968, il Castello Sforzesco è stato la sede del 3° Battaglione del 67° Reggimento Fanteria 'Legnano', unità appartenente alla prestigiosa Divisione Fanteria 'Legnano' che aveva combattuto nella Guerra di Liberazione. I militari di leva hanno svolto addestramento e servizi di guardia nel castello fino al 13 marzo 1968, giorno della dismissione della base e della cessione del castello al demanio e poi al Comune. Parallelamente, la città era legata ai veri Bersaglieri del 3° Reggimento Bersaglieri di stanza nella celebre Caserma 'Mameli' di Milano. Le compagnie distaccate del XXV e del XXVIII Battaglione Bersaglieri venivano periodicamente movimentate in Lomellina per esercitazioni sul campo, supporto logistico e presidio temporaneo. I testimoni dell'epoca ricordano i Bersaglieri passeggiare in 'libera uscita' per le vie di Vigevano, immediatamente riconoscibili dal tipico fez con il fiocco rosso cremisi, creando un profondo legame affettivo e un sentimento di partecipazione radicato nella memoria della comunità vigevanese.", category: "faq_bersaglieri" },
    { id: "faq_3_main", question: "Quali sono gli eventi e le attività in programma durante le giornate del Raduno?", keywords: ["quali", "sono", "gli", "eventi", "e", "programma", "e", "attivit\u00e0"], answer: "Il programma ufficiale del Raduno di Vigevano prevede una serie di eventi solenni e festosi suddivisi nelle varie giornate. Tra gli 'Eventi in Programma' troviamo l'inaugurazione del villaggio del bersagliere e l'esibizione delle fanfare in piazza. La 'Cerimonia di Apertura' prevede l'alzabandiera istituzionale e l'arrivo solenne del medagliere nazionale. L'area 'Intrattenimento' offre concerti, spettacoli, caroselli delle fanfare storiche e momenti di festa condivisi con la comunità vigevanese. Il momento culminante è la 'Grande Sfilata' della domenica, un evento principale che vede sfilare i Bersaglieri sia in uniforme d'epoca sia contemporanea, accompagnati dalle fanfare ufficiali e dal tradizionale e celebre Passo di Corsa, con le strade gremite di pubblico e l'esecuzione delle marce storiche.", category: "faq_bersaglieri" },
    { id: "faq_3_var1", question: "Quali eventi, cerimonie, intrattenimenti e spettacoli sono previsti nel calendario ufficiale del raduno?", keywords: ["quali", "eventi,", "cerimonie,", "intrattenimenti", "e", "spettacoli", "programma", "e"], answer: "Il programma ufficiale del Raduno di Vigevano prevede una serie di eventi solenni e festosi suddivisi nelle varie giornate. Tra gli 'Eventi in Programma' troviamo l'inaugurazione del villaggio del bersagliere e l'esibizione delle fanfare in piazza. La 'Cerimonia di Apertura' prevede l'alzabandiera istituzionale e l'arrivo solenne del medagliere nazionale. L'area 'Intrattenimento' offre concerti, spettacoli, caroselli delle fanfare storiche e momenti di festa condivisi con la comunità vigevanese. Il momento culminante è la 'Grande Sfilata' della domenica, un evento principale che vede sfilare i Bersaglieri sia in uniforme d'epoca sia contemporanea, accompagnati dalle fanfare ufficiali e dal tradizionale e celebre Passo di Corsa, con le strade gremite di pubblico e l'esecuzione delle marce storiche.", category: "faq_bersaglieri" },
    { id: "faq_3_var2", question: "Cosa fanno di bello i bersaglieri durante i giorni del festival? Qual è il programma della sfilata?", keywords: ["cosa", "fanno", "di", "bello", "i", "bersaglieri", "programma", "e"], answer: "Il programma ufficiale del Raduno di Vigevano prevede una serie di eventi solenni e festosi suddivisi nelle varie giornate. Tra gli 'Eventi in Programma' troviamo l'inaugurazione del villaggio del bersagliere e l'esibizione delle fanfare in piazza. La 'Cerimonia di Apertura' prevede l'alzabandiera istituzionale e l'arrivo solenne del medagliere nazionale. L'area 'Intrattenimento' offre concerti, spettacoli, caroselli delle fanfare storiche e momenti di festa condivisi con la comunità vigevanese. Il momento culminante è la 'Grande Sfilata' della domenica, un evento principale che vede sfilare i Bersaglieri sia in uniforme d'epoca sia contemporanea, accompagnati dalle fanfare ufficiali e dal tradizionale e celebre Passo di Corsa, con le strade gremite di pubblico e l'esecuzione delle marce storiche.", category: "faq_bersaglieri" },
    { id: "faq_3_var3", question: "programma ufficiale eventi inaugurazione villaggio bersagliere spettacoli fanfare alzabandiera medagliere nazionale caroselli", keywords: ["programma", "ufficiale", "eventi", "inaugurazione", "villaggio", "bersagliere", "programma", "e"], answer: "Il programma ufficiale del Raduno di Vigevano prevede una serie di eventi solenni e festosi suddivisi nelle varie giornate. Tra gli 'Eventi in Programma' troviamo l'inaugurazione del villaggio del bersagliere e l'esibizione delle fanfare in piazza. La 'Cerimonia di Apertura' prevede l'alzabandiera istituzionale e l'arrivo solenne del medagliere nazionale. L'area 'Intrattenimento' offre concerti, spettacoli, caroselli delle fanfare storiche e momenti di festa condivisi con la comunità vigevanese. Il momento culminante è la 'Grande Sfilata' della domenica, un evento principale che vede sfilare i Bersaglieri sia in uniforme d'epoca sia contemporanea, accompagnati dalle fanfare ufficiali e dal tradizionale e celebre Passo di Corsa, con le strade gremite di pubblico e l'esecuzione delle marce storiche.", category: "faq_bersaglieri" },
    { id: "faq_4_main", question: "Chi ha fondato i Bersaglieri e qual è la loro storia militare?", keywords: ["chi", "ha", "fondato", "i", "bersaglieri", "origine", "e", "storia"], answer: "I Bersaglieri nascono ufficialmente il 18 giugno 1836 per il Regno di Sardegna grazie all'intuizione del generale Alessandro La Marmora, che fondò questo corpo specializzato dell'Esercito italiano, concepito originariamente come un'unità di fanteria leggera e mobile. Caratterizzati dal rigido addestramento, da una disciplina rigorosa e dal celebre motto 'Velocità, Precisione, Prontezza', erano considerati soldati scelti per compiti di ricognizione, pattugliamento e operazioni tattiche ad alta difficoltà. Nella loro storia di quasi due secoli, hanno partecipato a tutti i momenti cruciali della storia d'Italia. I momenti storici significativi includono: la Prima Guerra d'Indipendenza (1848-1849) contro l'Austria; la Seconda Guerra d'Indipendenza (1859) con la gloriosa Battaglia di Solferino e San Martino; la Spedizione dei Mille (1860) per l'unificazione dell'Italia meridionale; la Terza Guerra d'Indipendenza (1866) per l'annessione del Veneto; la Prima Guerra Mondiale (1914-1918) con immensi sacrifici sui monti e nelle trincee; la Seconda Guerra Mondiale (1940-1945) con operazioni in Nord Africa e nei Balcani; fino al Dopoguerra con le moderne missioni internazionali di pace e stabilizzazione umanitaria (peacekeeping) in Bosnia, Kosovo, Afghanistan e altre zone di crisi.", category: "faq_bersaglieri" },
    { id: "faq_4_var1", question: "Qual è l'origine storica del corpo dei Bersaglieri, chi è il fondatore e quali sono i momenti storici piì significativi?", keywords: ["qual", "\u00e8", "l'origine", "storica", "del", "corpo", "origine", "e"], answer: "I Bersaglieri nascono ufficialmente il 18 giugno 1836 per il Regno di Sardegna grazie all'intuizione del generale Alessandro La Marmora, che fondò questo corpo specializzato dell'Esercito italiano, concepito originariamente come un'unità di fanteria leggera e mobile. Caratterizzati dal rigido addestramento, da una disciplina rigorosa e dal celebre motto 'Velocità, Precisione, Prontezza', erano considerati soldati scelti per compiti di ricognizione, pattugliamento e operazioni tattiche ad alta difficoltà. Nella loro storia di quasi due secoli, hanno partecipato a tutti i momenti cruciali della storia d'Italia. I momenti storici significativi includono: la Prima Guerra d'Indipendenza (1848-1849) contro l'Austria; la Seconda Guerra d'Indipendenza (1859) con la gloriosa Battaglia di Solferino e San Martino; la Spedizione dei Mille (1860) per l'unificazione dell'Italia meridionale; la Terza Guerra d'Indipendenza (1866) per l'annessione del Veneto; la Prima Guerra Mondiale (1914-1918) con immensi sacrifici sui monti e nelle trincee; la Seconda Guerra Mondiale (1940-1945) con operazioni in Nord Africa e nei Balcani; fino al Dopoguerra con le moderne missioni internazionali di pace e stabilizzazione umanitaria (peacekeeping) in Bosnia, Kosovo, Afghanistan e altre zone di crisi.", category: "faq_bersaglieri" },
    { id: "faq_4_var2", question: "Chi ha inventato i bersaglieri e in quali guerre hanno combattuto nella storia d'Italia?", keywords: ["chi", "ha", "inventato", "i", "bersaglieri", "e", "origine", "e"], answer: "I Bersaglieri nascono ufficialmente il 18 giugno 1836 per il Regno di Sardegna grazie all'intuizione del generale Alessandro La Marmora, che fondò questo corpo specializzato dell'Esercito italiano, concepito originariamente come un'unità di fanteria leggera e mobile. Caratterizzati dal rigido addestramento, da una disciplina rigorosa e dal celebre motto 'Velocità, Precisione, Prontezza', erano considerati soldati scelti per compiti di ricognizione, pattugliamento e operazioni tattiche ad alta difficoltà. Nella loro storia di quasi due secoli, hanno partecipato a tutti i momenti cruciali della storia d'Italia. I momenti storici significativi includono: la Prima Guerra d'Indipendenza (1848-1849) contro l'Austria; la Seconda Guerra d'Indipendenza (1859) con la gloriosa Battaglia di Solferino e San Martino; la Spedizione dei Mille (1860) per l'unificazione dell'Italia meridionale; la Terza Guerra d'Indipendenza (1866) per l'annessione del Veneto; la Prima Guerra Mondiale (1914-1918) con immensi sacrifici sui monti e nelle trincee; la Seconda Guerra Mondiale (1940-1945) con operazioni in Nord Africa e nei Balcani; fino al Dopoguerra con le moderne missioni internazionali di pace e stabilizzazione umanitaria (peacekeeping) in Bosnia, Kosovo, Afghanistan e altre zone di crisi.", category: "faq_bersaglieri" },
    { id: "faq_4_var3", question: "origine storia bersaglieri alessandro la marmora fanteria leggera esercito italiano velocità precisione prontezza", keywords: ["origine", "storia", "bersaglieri", "alessandro", "la", "marmora", "origine", "e"], answer: "I Bersaglieri nascono ufficialmente il 18 giugno 1836 per il Regno di Sardegna grazie all'intuizione del generale Alessandro La Marmora, che fondò questo corpo specializzato dell'Esercito italiano, concepito originariamente come un'unità di fanteria leggera e mobile. Caratterizzati dal rigido addestramento, da una disciplina rigorosa e dal celebre motto 'Velocità, Precisione, Prontezza', erano considerati soldati scelti per compiti di ricognizione, pattugliamento e operazioni tattiche ad alta difficoltà. Nella loro storia di quasi due secoli, hanno partecipato a tutti i momenti cruciali della storia d'Italia. I momenti storici significativi includono: la Prima Guerra d'Indipendenza (1848-1849) contro l'Austria; la Seconda Guerra d'Indipendenza (1859) con la gloriosa Battaglia di Solferino e San Martino; la Spedizione dei Mille (1860) per l'unificazione dell'Italia meridionale; la Terza Guerra d'Indipendenza (1866) per l'annessione del Veneto; la Prima Guerra Mondiale (1914-1918) con immensi sacrifici sui monti e nelle trincee; la Seconda Guerra Mondiale (1940-1945) con operazioni in Nord Africa e nei Balcani; fino al Dopoguerra con le moderne missioni internazionali di pace e stabilizzazione umanitaria (peacekeeping) in Bosnia, Kosovo, Afghanistan e altre zone di crisi.", category: "faq_bersaglieri" },
    { id: "faq_5_main", question: "Che cos'è il Decalogo del Bersagliere e quali sono i suoi 10 punti?", keywords: ["che", "cos'\u00e8", "il", "decalogo", "del", "il", "decalogo", "morale"], answer: "Il Decalogo del Bersagliere è il codice morale definitivo stabilito dal fondatore, il generale Alessandro Ferrero della Marmora. ê l'essenza stessa del corpo, basata su coraggio, disciplina, dedizione assoluta e spirito di sacrificio. Si compone rigidamente di 10 punti: 1) OBBEDIENZA (il fondamento della disciplina militare per un'esecuzione pronta e precisa degli ordini); 2) RISPETTO (verso i superiori, i camerati e la dignità della persona umana); 3) CONOSCENZA ASSOLUTA DELLA PROPRIA ARMA (padronanza tecnica e pratica del proprio equipaggiamento); 4) MOLTO ADDESTRAMENTO (preparazione continua e rigorosa per raggiungere l'eccellenza tattica); 5) GINNASTICA DI OGNI GENERE FINO ALLA FRENESIA (sviluppo fisico straordinario e resistenza senza limiti); 6) CAMERATISMO (solidarietà fraterna e lealtà incondizionata verso i compagni d'armi); 7) SENTIMENTO DELLA FAMIGLIA (amore e dedizione verso la propria famiglia come base morale); 8) ONORE AL CAPO DELLO STATO (fedeltà e lealtà verso le istituzioni costituite); 9) ONORE ALLA PATRIA (servizio disinteressato e sacrificio per l'Italia e i suoi valori); 10) FIDUCIA IN Së STESSI FINO ALLA PRESUNZIONE (sicurezza nelle proprie capacità e volontà indomita di affrontare ogni sfida).", category: "faq_bersaglieri" },
    { id: "faq_5_var1", question: "Quali sono le regole, i valori fondanti e il codice morale scritto da Alessandro Ferrero della Marmora?", keywords: ["quali", "sono", "le", "regole,", "i", "valori", "il", "decalogo"], answer: "Il Decalogo del Bersagliere è il codice morale definitivo stabilito dal fondatore, il generale Alessandro Ferrero della Marmora. ê l'essenza stessa del corpo, basata su coraggio, disciplina, dedizione assoluta e spirito di sacrificio. Si compone rigidamente di 10 punti: 1) OBBEDIENZA (il fondamento della disciplina militare per un'esecuzione pronta e precisa degli ordini); 2) RISPETTO (verso i superiori, i camerati e la dignità della persona umana); 3) CONOSCENZA ASSOLUTA DELLA PROPRIA ARMA (padronanza tecnica e pratica del proprio equipaggiamento); 4) MOLTO ADDESTRAMENTO (preparazione continua e rigorosa per raggiungere l'eccellenza tattica); 5) GINNASTICA DI OGNI GENERE FINO ALLA FRENESIA (sviluppo fisico straordinario e resistenza senza limiti); 6) CAMERATISMO (solidarietà fraterna e lealtà incondizionata verso i compagni d'armi); 7) SENTIMENTO DELLA FAMIGLIA (amore e dedizione verso la propria famiglia come base morale); 8) ONORE AL CAPO DELLO STATO (fedeltà e lealtà verso le istituzioni costituite); 9) ONORE ALLA PATRIA (servizio disinteressato e sacrificio per l'Italia e i suoi valori); 10) FIDUCIA IN Së STESSI FINO ALLA PRESUNZIONE (sicurezza nelle proprie capacità e volontà indomita di affrontare ogni sfida).", category: "faq_bersaglieri" },
    { id: "faq_5_var2", question: "Cosa dice il codice d'onore dei bersaglieri? Quali sono i comandamenti scritti dal fondatore?", keywords: ["cosa", "dice", "il", "codice", "d'onore", "dei", "il", "decalogo"], answer: "Il Decalogo del Bersagliere è il codice morale definitivo stabilito dal fondatore, il generale Alessandro Ferrero della Marmora. ê l'essenza stessa del corpo, basata su coraggio, disciplina, dedizione assoluta e spirito di sacrificio. Si compone rigidamente di 10 punti: 1) OBBEDIENZA (il fondamento della disciplina militare per un'esecuzione pronta e precisa degli ordini); 2) RISPETTO (verso i superiori, i camerati e la dignità della persona umana); 3) CONOSCENZA ASSOLUTA DELLA PROPRIA ARMA (padronanza tecnica e pratica del proprio equipaggiamento); 4) MOLTO ADDESTRAMENTO (preparazione continua e rigorosa per raggiungere l'eccellenza tattica); 5) GINNASTICA DI OGNI GENERE FINO ALLA FRENESIA (sviluppo fisico straordinario e resistenza senza limiti); 6) CAMERATISMO (solidarietà fraterna e lealtà incondizionata verso i compagni d'armi); 7) SENTIMENTO DELLA FAMIGLIA (amore e dedizione verso la propria famiglia come base morale); 8) ONORE AL CAPO DELLO STATO (fedeltà e lealtà verso le istituzioni costituite); 9) ONORE ALLA PATRIA (servizio disinteressato e sacrificio per l'Italia e i suoi valori); 10) FIDUCIA IN Së STESSI FINO ALLA PRESUNZIONE (sicurezza nelle proprie capacità e volontà indomita di affrontare ogni sfida).", category: "faq_bersaglieri" },
    { id: "faq_5_var3", question: "decalogo del bersagliere codice morale regole la marmora obbedienza rispetto ginnastica frenetica patria", keywords: ["decalogo", "del", "bersagliere", "codice", "morale", "regole", "il", "decalogo"], answer: "Il Decalogo del Bersagliere è il codice morale definitivo stabilito dal fondatore, il generale Alessandro Ferrero della Marmora. ê l'essenza stessa del corpo, basata su coraggio, disciplina, dedizione assoluta e spirito di sacrificio. Si compone rigidamente di 10 punti: 1) OBBEDIENZA (il fondamento della disciplina militare per un'esecuzione pronta e precisa degli ordini); 2) RISPETTO (verso i superiori, i camerati e la dignità della persona umana); 3) CONOSCENZA ASSOLUTA DELLA PROPRIA ARMA (padronanza tecnica e pratica del proprio equipaggiamento); 4) MOLTO ADDESTRAMENTO (preparazione continua e rigorosa per raggiungere l'eccellenza tattica); 5) GINNASTICA DI OGNI GENERE FINO ALLA FRENESIA (sviluppo fisico straordinario e resistenza senza limiti); 6) CAMERATISMO (solidarietà fraterna e lealtà incondizionata verso i compagni d'armi); 7) SENTIMENTO DELLA FAMIGLIA (amore e dedizione verso la propria famiglia come base morale); 8) ONORE AL CAPO DELLO STATO (fedeltà e lealtà verso le istituzioni costituite); 9) ONORE ALLA PATRIA (servizio disinteressato e sacrificio per l'Italia e i suoi valori); 10) FIDUCIA IN Së STESSI FINO ALLA PRESUNZIONE (sicurezza nelle proprie capacità e volontà indomita di affrontare ogni sfida).", category: "faq_bersaglieri" },
    { id: "faq_6_main", question: "Qual è la storia e il significato del cappello dei Bersaglieri?", keywords: ["qual", "\u00e8", "la", "storia", "e", "simboli:", "il", "cappello"], answer: "Il celebre cappello piumato dei Bersaglieri è un feltro nero a tesa larga introdotto nel 1836, simbolo mondiale di ®lite e distinzione. Prende il nome di 'Vaira' (o moretto) da Giuseppe Vayra, il primo soldato in assoluto a indossare la divisa nel 1836. Il cappello originariamente era rigido per proteggere la nuca. La sua caratteristica inclinazione o piegatura detta 'sulle ventitr®' nasce da un aneddoto durante la presentazione della divisa al re Carlo Alberto, dove l'inclinazione piacque molto al fondatore La Marmora. Il caratteristico mazzo di penne (chiamato piumetto) proviene rigorosamente da galli cedroni (urogallo). Originariamente le piume erano nere (fino al 1861, poi cambiate in cremisi) e avevano sia un valore estetico di ®lite sia una duplice funzione pratica sul campo di battaglia: offrivano un principio di mimetizzazione e proteggevano l'occhio destro del soldato dal riflesso del sole, facilitando la mira durante il tiro.", category: "faq_bersaglieri" },
    { id: "faq_6_var1", question: "Come si chiama il cappello piumato dei bersaglieri, perch® si indossa inclinato e qual è la funzione delle piume?", keywords: ["come", "si", "chiama", "il", "cappello", "piumato", "simboli:", "il"], answer: "Il celebre cappello piumato dei Bersaglieri è un feltro nero a tesa larga introdotto nel 1836, simbolo mondiale di ®lite e distinzione. Prende il nome di 'Vaira' (o moretto) da Giuseppe Vayra, il primo soldato in assoluto a indossare la divisa nel 1836. Il cappello originariamente era rigido per proteggere la nuca. La sua caratteristica inclinazione o piegatura detta 'sulle ventitr®' nasce da un aneddoto durante la presentazione della divisa al re Carlo Alberto, dove l'inclinazione piacque molto al fondatore La Marmora. Il caratteristico mazzo di penne (chiamato piumetto) proviene rigorosamente da galli cedroni (urogallo). Originariamente le piume erano nere (fino al 1861, poi cambiate in cremisi) e avevano sia un valore estetico di ®lite sia una duplice funzione pratica sul campo di battaglia: offrivano un principio di mimetizzazione e proteggevano l'occhio destro del soldato dal riflesso del sole, facilitando la mira durante il tiro.", category: "faq_bersaglieri" },
    { id: "faq_6_var2", question: "Perch® il cappello dei bersaglieri si chiama vaira e ha le penne di gallo cedrone?", keywords: ["perch\u00e9", "il", "cappello", "dei", "bersaglieri", "si", "simboli:", "il"], answer: "Il celebre cappello piumato dei Bersaglieri è un feltro nero a tesa larga introdotto nel 1836, simbolo mondiale di ®lite e distinzione. Prende il nome di 'Vaira' (o moretto) da Giuseppe Vayra, il primo soldato in assoluto a indossare la divisa nel 1836. Il cappello originariamente era rigido per proteggere la nuca. La sua caratteristica inclinazione o piegatura detta 'sulle ventitr®' nasce da un aneddoto durante la presentazione della divisa al re Carlo Alberto, dove l'inclinazione piacque molto al fondatore La Marmora. Il caratteristico mazzo di penne (chiamato piumetto) proviene rigorosamente da galli cedroni (urogallo). Originariamente le piume erano nere (fino al 1861, poi cambiate in cremisi) e avevano sia un valore estetico di ®lite sia una duplice funzione pratica sul campo di battaglia: offrivano un principio di mimetizzazione e proteggevano l'occhio destro del soldato dal riflesso del sole, facilitando la mira durante il tiro.", category: "faq_bersaglieri" },
    { id: "faq_6_var3", question: "cappello bersaglieri vaira moretto piumetto penne gallo cedrone origine inclinazione sulle ventitr®", keywords: ["cappello", "bersaglieri", "vaira", "moretto", "piumetto", "penne", "simboli:", "il"], answer: "Il celebre cappello piumato dei Bersaglieri è un feltro nero a tesa larga introdotto nel 1836, simbolo mondiale di ®lite e distinzione. Prende il nome di 'Vaira' (o moretto) da Giuseppe Vayra, il primo soldato in assoluto a indossare la divisa nel 1836. Il cappello originariamente era rigido per proteggere la nuca. La sua caratteristica inclinazione o piegatura detta 'sulle ventitr®' nasce da un aneddoto durante la presentazione della divisa al re Carlo Alberto, dove l'inclinazione piacque molto al fondatore La Marmora. Il caratteristico mazzo di penne (chiamato piumetto) proviene rigorosamente da galli cedroni (urogallo). Originariamente le piume erano nere (fino al 1861, poi cambiate in cremisi) e avevano sia un valore estetico di ®lite sia una duplice funzione pratica sul campo di battaglia: offrivano un principio di mimetizzazione e proteggevano l'occhio destro del soldato dal riflesso del sole, facilitando la mira durante il tiro.", category: "faq_bersaglieri" },
    { id: "faq_7_main", question: "Qual è la storia del Fez e delle fiamme cremisi sui veicoli e sulle divise?", keywords: ["qual", "\u00e8", "la", "storia", "del", "simboli:", "il", "fez"], answer: "Il Fez è il copricapo da fatica dei Bersaglieri, di colore rosso con un cordoncino e un fiocco. ê nato storicamente nel 1855: si tratta di un copricapo di origine marocchina ricevuto in dono dagli zuavi francesi durante la guerra di Crimea, come segno di profonda ammirazione per il valore dimostrato sul campo dai soldati italiani. Il cremisi è il colore ufficiale e distintivo dei Bersaglieri (definito 'Il Colore del Coraggio'). Presente sulle fiamme delle uniformi, sulle penne, sugli ornamenti e sugli accessori da centinaia di anni, rappresenta simbolicamente il fuoco, la passione, il coraggio e il sacrificio. La tradizione del piumetto è cosü forte che oggi viene montata persino sui veicoli militari moderni come simbolo identificativo del corpo.", category: "faq_bersaglieri" },
    { id: "faq_7_var1", question: "Da dove arriva il cappello rosso dei bersaglieri (fez) e cosa rappresenta il colore cremisi?", keywords: ["da", "dove", "arriva", "il", "cappello", "rosso", "simboli:", "il"], answer: "Il Fez è il copricapo da fatica dei Bersaglieri, di colore rosso con un cordoncino e un fiocco. ê nato storicamente nel 1855: si tratta di un copricapo di origine marocchina ricevuto in dono dagli zuavi francesi durante la guerra di Crimea, come segno di profonda ammirazione per il valore dimostrato sul campo dai soldati italiani. Il cremisi è il colore ufficiale e distintivo dei Bersaglieri (definito 'Il Colore del Coraggio'). Presente sulle fiamme delle uniformi, sulle penne, sugli ornamenti e sugli accessori da centinaia di anni, rappresenta simbolicamente il fuoco, la passione, il coraggio e il sacrificio. La tradizione del piumetto è cosü forte che oggi viene montata persino sui veicoli militari moderni come simbolo identificativo del corpo.", category: "faq_bersaglieri" },
    { id: "faq_7_var2", question: "Perch® i bersaglieri usano il fez dei marocchini e il colore rosso cremisi?", keywords: ["perch\u00e9", "i", "bersaglieri", "usano", "il", "fez", "simboli:", "il"], answer: "Il Fez è il copricapo da fatica dei Bersaglieri, di colore rosso con un cordoncino e un fiocco. ê nato storicamente nel 1855: si tratta di un copricapo di origine marocchina ricevuto in dono dagli zuavi francesi durante la guerra di Crimea, come segno di profonda ammirazione per il valore dimostrato sul campo dai soldati italiani. Il cremisi è il colore ufficiale e distintivo dei Bersaglieri (definito 'Il Colore del Coraggio'). Presente sulle fiamme delle uniformi, sulle penne, sugli ornamenti e sugli accessori da centinaia di anni, rappresenta simbolicamente il fuoco, la passione, il coraggio e il sacrificio. La tradizione del piumetto è cosü forte che oggi viene montata persino sui veicoli militari moderni come simbolo identificativo del corpo.", category: "faq_bersaglieri" },
    { id: "faq_7_var3", question: "fez origine zuavi francesi crimea fiamme cremisi colore del coraggio piumetto sui veicoli", keywords: ["fez", "origine", "zuavi", "francesi", "crimea", "fiamme", "simboli:", "il"], answer: "Il Fez è il copricapo da fatica dei Bersaglieri, di colore rosso con un cordoncino e un fiocco. ê nato storicamente nel 1855: si tratta di un copricapo di origine marocchina ricevuto in dono dagli zuavi francesi durante la guerra di Crimea, come segno di profonda ammirazione per il valore dimostrato sul campo dai soldati italiani. Il cremisi è il colore ufficiale e distintivo dei Bersaglieri (definito 'Il Colore del Coraggio'). Presente sulle fiamme delle uniformi, sulle penne, sugli ornamenti e sugli accessori da centinaia di anni, rappresenta simbolicamente il fuoco, la passione, il coraggio e il sacrificio. La tradizione del piumetto è cosü forte che oggi viene montata persino sui veicoli militari moderni come simbolo identificativo del corpo.", category: "faq_bersaglieri" },
    { id: "faq_8_main", question: "Che cos'è la Fanfara dei Bersaglieri e quali strumenti utilizza?", keywords: ["che", "cos'\u00e8", "la", "fanfara", "dei", "la", "musica", "e"], answer: "La fanfara è l'anima e la colonna sonora del Raduno, nonch® un elemento costitutivo dell'identità bersaglieresca e testimonianza sonora della memoria collettiva del corpo. Non è una semplice banda militare: la fanfara dei Bersaglieri è l'unica al mondo a suonare rigorosamente correndo. Utilizza prevalentemente strumenti a fiato in ottone (trombe, corni, tromboni), una combinazione che genera un suono brillante, incisivo ed energico in grado di catturare l'emozione del pubblico. La loro esecuzione musicale si fonde con il celebre 'Passo di Corsa', la leggendaria marcia veloce e ritmata che rappresenta l'esatta manifestazione corporea dei valori di velocità, precisione e prontezza. Il suono delle trombe e dei tamburi unito al rumore sincronizzato dei passi cadenzati crea un impatto sensoriale unico.", category: "faq_bersaglieri" },
    { id: "faq_8_var1", question: "Come funziona la fanfara, che strumenti musicali usa e qual è l'andatura del Passo di Corsa?", keywords: ["come", "funziona", "la", "fanfara,", "che", "strumenti", "la", "musica"], answer: "La fanfara è l'anima e la colonna sonora del Raduno, nonch® un elemento costitutivo dell'identità bersaglieresca e testimonianza sonora della memoria collettiva del corpo. Non è una semplice banda militare: la fanfara dei Bersaglieri è l'unica al mondo a suonare rigorosamente correndo. Utilizza prevalentemente strumenti a fiato in ottone (trombe, corni, tromboni), una combinazione che genera un suono brillante, incisivo ed energico in grado di catturare l'emozione del pubblico. La loro esecuzione musicale si fonde con il celebre 'Passo di Corsa', la leggendaria marcia veloce e ritmata che rappresenta l'esatta manifestazione corporea dei valori di velocità, precisione e prontezza. Il suono delle trombe e dei tamburi unito al rumore sincronizzato dei passi cadenzati crea un impatto sensoriale unico.", category: "faq_bersaglieri" },
    { id: "faq_8_var2", question: "Quali sono gli strumenti della banda dei bersaglieri che suona correndo al passo di corsa?", keywords: ["quali", "sono", "gli", "strumenti", "della", "banda", "la", "musica"], answer: "La fanfara è l'anima e la colonna sonora del Raduno, nonch® un elemento costitutivo dell'identità bersaglieresca e testimonianza sonora della memoria collettiva del corpo. Non è una semplice banda militare: la fanfara dei Bersaglieri è l'unica al mondo a suonare rigorosamente correndo. Utilizza prevalentemente strumenti a fiato in ottone (trombe, corni, tromboni), una combinazione che genera un suono brillante, incisivo ed energico in grado di catturare l'emozione del pubblico. La loro esecuzione musicale si fonde con il celebre 'Passo di Corsa', la leggendaria marcia veloce e ritmata che rappresenta l'esatta manifestazione corporea dei valori di velocità, precisione e prontezza. Il suono delle trombe e dei tamburi unito al rumore sincronizzato dei passi cadenzati crea un impatto sensoriale unico.", category: "faq_bersaglieri" },
    { id: "faq_8_var3", question: "fanfara bersaglieri strumenti ottoni trombe corni tromboni passo di corsa marcia leggendaria musica", keywords: ["fanfara", "bersaglieri", "strumenti", "ottoni", "trombe", "corni", "la", "musica"], answer: "La fanfara è l'anima e la colonna sonora del Raduno, nonch® un elemento costitutivo dell'identità bersaglieresca e testimonianza sonora della memoria collettiva del corpo. Non è una semplice banda militare: la fanfara dei Bersaglieri è l'unica al mondo a suonare rigorosamente correndo. Utilizza prevalentemente strumenti a fiato in ottone (trombe, corni, tromboni), una combinazione che genera un suono brillante, incisivo ed energico in grado di catturare l'emozione del pubblico. La loro esecuzione musicale si fonde con il celebre 'Passo di Corsa', la leggendaria marcia veloce e ritmata che rappresenta l'esatta manifestazione corporea dei valori di velocità, precisione e prontezza. Il suono delle trombe e dei tamburi unito al rumore sincronizzato dei passi cadenzati crea un impatto sensoriale unico.", category: "faq_bersaglieri" },
    { id: "faq_9_main", question: "Qual è la storia dei Raduni Nazionali e quanti se ne sono celebrati dal 1923?", keywords: ["qual", "\u00e8", "la", "storia", "dei", "storia", "e", "statistiche"], answer: "La tradizione dei Raduni Nazionali rappresenta un continuum storico di oltre un secolo. Ha inizio ufficiale nel 1923 a Trieste, quando i Bersaglieri si riunirono per la prima volta dopo la conclusione della Grande Guerra come momento solenne di riconciliazione, memoria e rigenerazione dell'identità. La storia dei raduni si divide in grandi periodi: 1) Era Fascista (1923-1940) con i primi 17 raduni annuali ben organizzati nelle grandi città (Torino, Roma, Milano, Verona, Firenze, Genova, Napoli) che univano veterani e autorità; 2) Periodo di Guerra (1939-1945), durante il quale i raduni vennero ufficialmente SOSPESI per via della Seconda Guerra Mondiale (il XIII° Raduno Nazionale del 1940 a Trieste fu formalmente annullato); 3) Dopoguerra (1945-1970) con i raduni dal XLVIII al LX che divennero fondamentali per la ricostruzione dell'identità nazionale e la commemorazione dei caduti; 4) Era Moderna (1970-2014) in cui l'organizzazione divenne sofisticata, toccando l'apogeo nel 62° Raduno ad Asti nel 2014 con oltre 20.000 partecipanti; 5) Era Contemporanea (2015-2027) con i raduni dal LXIII al LXXIII (tra cui Verona 2002, Firenze 2005, Torino 2011, e i prossimi di Marsala 2025 e Lignano Sabbiadoro 2026). Guardando i dati statistici verificati su 104 anni di tradizione, si contano oltre 73 raduni storici celebrati fino al 2026, con una media di 80.000 partecipanti per i grandi raduni complessivi e ben 23 regioni coinvolte come città ospitanti.", category: "faq_bersaglieri" },
    { id: "faq_9_var1", question: "Qual è la timeline storica dei raduni, quanti sono stati celebrati e quali sono i dati statistici della sfilata?", keywords: ["qual", "\u00e8", "la", "timeline", "storica", "dei", "storia", "e"], answer: "La tradizione dei Raduni Nazionali rappresenta un continuum storico di oltre un secolo. Ha inizio ufficiale nel 1923 a Trieste, quando i Bersaglieri si riunirono per la prima volta dopo la conclusione della Grande Guerra come momento solenne di riconciliazione, memoria e rigenerazione dell'identità. La storia dei raduni si divide in grandi periodi: 1) Era Fascista (1923-1940) con i primi 17 raduni annuali ben organizzati nelle grandi città (Torino, Roma, Milano, Verona, Firenze, Genova, Napoli) che univano veterani e autorità; 2) Periodo di Guerra (1939-1945), durante il quale i raduni vennero ufficialmente SOSPESI per via della Seconda Guerra Mondiale (il XIII° Raduno Nazionale del 1940 a Trieste fu formalmente annullato); 3) Dopoguerra (1945-1970) con i raduni dal XLVIII al LX che divennero fondamentali per la ricostruzione dell'identità nazionale e la commemorazione dei caduti; 4) Era Moderna (1970-2014) in cui l'organizzazione divenne sofisticata, toccando l'apogeo nel 62° Raduno ad Asti nel 2014 con oltre 20.000 partecipanti; 5) Era Contemporanea (2015-2027) con i raduni dal LXIII al LXXIII (tra cui Verona 2002, Firenze 2005, Torino 2011, e i prossimi di Marsala 2025 e Lignano Sabbiadoro 2026). Guardando i dati statistici verificati su 104 anni di tradizione, si contano oltre 73 raduni storici celebrati fino al 2026, con una media di 80.000 partecipanti per i grandi raduni complessivi e ben 23 regioni coinvolte come città ospitanti.", category: "faq_bersaglieri" },
    { id: "faq_9_var2", question: "Dove si è tenuto il primo raduno dei bersaglieri e quanti partecipanti ci sono di solito?", keywords: ["dove", "si", "\u00e8", "tenuto", "il", "primo", "storia", "e"], answer: "La tradizione dei Raduni Nazionali rappresenta un continuum storico di oltre un secolo. Ha inizio ufficiale nel 1923 a Trieste, quando i Bersaglieri si riunirono per la prima volta dopo la conclusione della Grande Guerra come momento solenne di riconciliazione, memoria e rigenerazione dell'identità. La storia dei raduni si divide in grandi periodi: 1) Era Fascista (1923-1940) con i primi 17 raduni annuali ben organizzati nelle grandi città (Torino, Roma, Milano, Verona, Firenze, Genova, Napoli) che univano veterani e autorità; 2) Periodo di Guerra (1939-1945), durante il quale i raduni vennero ufficialmente SOSPESI per via della Seconda Guerra Mondiale (il XIII° Raduno Nazionale del 1940 a Trieste fu formalmente annullato); 3) Dopoguerra (1945-1970) con i raduni dal XLVIII al LX che divennero fondamentali per la ricostruzione dell'identità nazionale e la commemorazione dei caduti; 4) Era Moderna (1970-2014) in cui l'organizzazione divenne sofisticata, toccando l'apogeo nel 62° Raduno ad Asti nel 2014 con oltre 20.000 partecipanti; 5) Era Contemporanea (2015-2027) con i raduni dal LXIII al LXXIII (tra cui Verona 2002, Firenze 2005, Torino 2011, e i prossimi di Marsala 2025 e Lignano Sabbiadoro 2026). Guardando i dati statistici verificati su 104 anni di tradizione, si contano oltre 73 raduni storici celebrati fino al 2026, con una media di 80.000 partecipanti per i grandi raduni complessivi e ben 23 regioni coinvolte come città ospitanti.", category: "faq_bersaglieri" },
    { id: "faq_9_var3", question: "cronistoria raduni timeline raduno trieste 1923 dati statistici partecipanti era moderna era contemporanea", keywords: ["cronistoria", "raduni", "timeline", "raduno", "trieste", "1923", "storia", "e"], answer: "La tradizione dei Raduni Nazionali rappresenta un continuum storico di oltre un secolo. Ha inizio ufficiale nel 1923 a Trieste, quando i Bersaglieri si riunirono per la prima volta dopo la conclusione della Grande Guerra come momento solenne di riconciliazione, memoria e rigenerazione dell'identità. La storia dei raduni si divide in grandi periodi: 1) Era Fascista (1923-1940) con i primi 17 raduni annuali ben organizzati nelle grandi città (Torino, Roma, Milano, Verona, Firenze, Genova, Napoli) che univano veterani e autorità; 2) Periodo di Guerra (1939-1945), durante il quale i raduni vennero ufficialmente SOSPESI per via della Seconda Guerra Mondiale (il XIII° Raduno Nazionale del 1940 a Trieste fu formalmente annullato); 3) Dopoguerra (1945-1970) con i raduni dal XLVIII al LX che divennero fondamentali per la ricostruzione dell'identità nazionale e la commemorazione dei caduti; 4) Era Moderna (1970-2014) in cui l'organizzazione divenne sofisticata, toccando l'apogeo nel 62° Raduno ad Asti nel 2014 con oltre 20.000 partecipanti; 5) Era Contemporanea (2015-2027) con i raduni dal LXIII al LXXIII (tra cui Verona 2002, Firenze 2005, Torino 2011, e i prossimi di Marsala 2025 e Lignano Sabbiadoro 2026). Guardando i dati statistici verificati su 104 anni di tradizione, si contano oltre 73 raduni storici celebrati fino al 2026, con una media di 80.000 partecipanti per i grandi raduni complessivi e ben 23 regioni coinvolte come città ospitanti.", category: "faq_bersaglieri" },
    { id: "faq_10_main", question: "Quali monumenti storici e attrazioni artistiche offre la città di Vigevano?", keywords: ["quali", "monumenti", "storici", "e", "attrazioni", "patrimonio", "artistico", "e"], answer: "Vigevano, scelta accuratamente dall'Associazione Nazionale Bersaglieri, è una capitale ducale con profonde radici medievali e un patrimonio rinascimentale unico, perfetto per ospitare un evento di portata nazionale. Le sue attrazioni principali sono: 1) Piazza Ducale: definita dal maestro Arturo Toscanini 'una sinfonia musicale su quattro lati', è un capolavoro quattrocentesco lungo 134 metri e largo 48 voluto da Ludovico il Moro e progettato con il contributo di Donato Bramante e Leonardo da Vinci; 2) La Torre del Bramante: costruita nel 1198 e trasformata da Bramante, sorge sul punto piì alto e domina la piazza offrendo una vista panoramica per seguire la sfilata; 3) Il Castello Sforzesco: una delle piì grandi fortificazioni d'Europa con oltre 70 mila metri quadri di superficie, rimodellato da Bramante; 4) Museo Internazionale della Calzatura: collocato dentro il castello, celebra Vigevano come centro mondiale della scarpa esponendo capolavori dal Rinascimento agli anni '70; 5) Museo della Leonardiana: interamente dedicato alla vita e alle opere di Leonardo da Vinci, che visse e lavorò in questa zona lasciando il segno del suo ingegno.", category: "faq_bersaglieri" },
    { id: "faq_10_var1", question: "Cosa c'è da vedere e visitare a Vigevano oltre al raduno? Quali sono le bellezze architettoniche e i musei?", keywords: ["cosa", "c'\u00e8", "da", "vedere", "e", "visitare", "patrimonio", "artistico"], answer: "Vigevano, scelta accuratamente dall'Associazione Nazionale Bersaglieri, è una capitale ducale con profonde radici medievali e un patrimonio rinascimentale unico, perfetto per ospitare un evento di portata nazionale. Le sue attrazioni principali sono: 1) Piazza Ducale: definita dal maestro Arturo Toscanini 'una sinfonia musicale su quattro lati', è un capolavoro quattrocentesco lungo 134 metri e largo 48 voluto da Ludovico il Moro e progettato con il contributo di Donato Bramante e Leonardo da Vinci; 2) La Torre del Bramante: costruita nel 1198 e trasformata da Bramante, sorge sul punto piì alto e domina la piazza offrendo una vista panoramica per seguire la sfilata; 3) Il Castello Sforzesco: una delle piì grandi fortificazioni d'Europa con oltre 70 mila metri quadri di superficie, rimodellato da Bramante; 4) Museo Internazionale della Calzatura: collocato dentro il castello, celebra Vigevano come centro mondiale della scarpa esponendo capolavori dal Rinascimento agli anni '70; 5) Museo della Leonardiana: interamente dedicato alla vita e alle opere di Leonardo da Vinci, che visse e lavorò in questa zona lasciando il segno del suo ingegno.", category: "faq_bersaglieri" },
    { id: "faq_10_var2", question: "Quali sono i monumenti principali come la Piazza Ducale, la Torre o il Castello?", keywords: ["quali", "sono", "i", "monumenti", "principali", "come", "patrimonio", "artistico"], answer: "Vigevano, scelta accuratamente dall'Associazione Nazionale Bersaglieri, è una capitale ducale con profonde radici medievali e un patrimonio rinascimentale unico, perfetto per ospitare un evento di portata nazionale. Le sue attrazioni principali sono: 1) Piazza Ducale: definita dal maestro Arturo Toscanini 'una sinfonia musicale su quattro lati', è un capolavoro quattrocentesco lungo 134 metri e largo 48 voluto da Ludovico il Moro e progettato con il contributo di Donato Bramante e Leonardo da Vinci; 2) La Torre del Bramante: costruita nel 1198 e trasformata da Bramante, sorge sul punto piì alto e domina la piazza offrendo una vista panoramica per seguire la sfilata; 3) Il Castello Sforzesco: una delle piì grandi fortificazioni d'Europa con oltre 70 mila metri quadri di superficie, rimodellato da Bramante; 4) Museo Internazionale della Calzatura: collocato dentro il castello, celebra Vigevano come centro mondiale della scarpa esponendo capolavori dal Rinascimento agli anni '70; 5) Museo della Leonardiana: interamente dedicato alla vita e alle opere di Leonardo da Vinci, che visse e lavorò in questa zona lasciando il segno del suo ingegno.", category: "faq_bersaglieri" },
    { id: "faq_10_var3", question: "patrimonio storico vigevano piazza ducale torre del bramante castello sforzesco museo calzatura leonardiana leonardo da vinci ludovico il moro", keywords: ["patrimonio", "storico", "vigevano", "piazza", "ducale", "torre", "patrimonio", "artistico"], answer: "Vigevano, scelta accuratamente dall'Associazione Nazionale Bersaglieri, è una capitale ducale con profonde radici medievali e un patrimonio rinascimentale unico, perfetto per ospitare un evento di portata nazionale. Le sue attrazioni principali sono: 1) Piazza Ducale: definita dal maestro Arturo Toscanini 'una sinfonia musicale su quattro lati', è un capolavoro quattrocentesco lungo 134 metri e largo 48 voluto da Ludovico il Moro e progettato con il contributo di Donato Bramante e Leonardo da Vinci; 2) La Torre del Bramante: costruita nel 1198 e trasformata da Bramante, sorge sul punto piì alto e domina la piazza offrendo una vista panoramica per seguire la sfilata; 3) Il Castello Sforzesco: una delle piì grandi fortificazioni d'Europa con oltre 70 mila metri quadri di superficie, rimodellato da Bramante; 4) Museo Internazionale della Calzatura: collocato dentro il castello, celebra Vigevano come centro mondiale della scarpa esponendo capolavori dal Rinascimento agli anni '70; 5) Museo della Leonardiana: interamente dedicato alla vita e alle opere di Leonardo da Vinci, che visse e lavorò in questa zona lasciando il segno del suo ingegno.", category: "faq_bersaglieri" },
    { id: "faq_11_main", question: "Quali sono i piatti tipici di Vigevano e quali leggende caratterizzano la città?", keywords: ["quali", "sono", "i", "piatti", "tipici", "leggende", "gastronomia", "locale"], answer: "La gastronomia locale di Vigevano e della provincia di Pavia offre eccellenze culinarie straordinarie da scoprire durante il Raduno: il Patè e il pregiato Salame d'Oca (eccellenze uniche del territorio), i Risotti e le Minestre di Riso (dove il riso della Lomellina regna sovrano come protagonista assoluto della cucina pavese), il tutto accompagnato dall'eleganza dei rinomati Vini dell'Oltrepò Pavese. A questo patrimonio si affiancano affascinanti leggende locali: la leggenda del Cavallo Bianco di Ludovico il Moro, il destriero prediletto che galoppò in Piazza Ducale dopo la sconfitta del duca cercando il padrone fino a svanire nel sottosuolo; e la leggenda di San Bernardo e il Diavolo, una festa popolare che ricorda come il Santo sottomise il diavolo usandolo come ruota per la sua carrozza pur di raggiungere Vigevano a predicare, simboleggiando la vittoria della virtì sulla tentazione.", category: "faq_bersaglieri" },
    { id: "faq_11_var1", question: "Cosa si mangia di tipico nella cucina vigevanese e pavese? Quali sono le storie e i miti popolari del posto?", keywords: ["cosa", "si", "mangia", "di", "tipico", "nella", "leggende", "gastronomia"], answer: "La gastronomia locale di Vigevano e della provincia di Pavia offre eccellenze culinarie straordinarie da scoprire durante il Raduno: il Patè e il pregiato Salame d'Oca (eccellenze uniche del territorio), i Risotti e le Minestre di Riso (dove il riso della Lomellina regna sovrano come protagonista assoluto della cucina pavese), il tutto accompagnato dall'eleganza dei rinomati Vini dell'Oltrepò Pavese. A questo patrimonio si affiancano affascinanti leggende locali: la leggenda del Cavallo Bianco di Ludovico il Moro, il destriero prediletto che galoppò in Piazza Ducale dopo la sconfitta del duca cercando il padrone fino a svanire nel sottosuolo; e la leggenda di San Bernardo e il Diavolo, una festa popolare che ricorda come il Santo sottomise il diavolo usandolo come ruota per la sua carrozza pur di raggiungere Vigevano a predicare, simboleggiando la vittoria della virtì sulla tentazione.", category: "faq_bersaglieri" },
    { id: "faq_11_var2", question: "Prodotti locali della Lomellina, vini dell'Oltrepò e leggende di Ludovico il Moro o San Bernardo?", keywords: ["prodotti", "locali", "della", "lomellina,", "vini", "dell'oltrep\u00f2", "leggende", "gastronomia"], answer: "La gastronomia locale di Vigevano e della provincia di Pavia offre eccellenze culinarie straordinarie da scoprire durante il Raduno: il Patè e il pregiato Salame d'Oca (eccellenze uniche del territorio), i Risotti e le Minestre di Riso (dove il riso della Lomellina regna sovrano come protagonista assoluto della cucina pavese), il tutto accompagnato dall'eleganza dei rinomati Vini dell'Oltrepò Pavese. A questo patrimonio si affiancano affascinanti leggende locali: la leggenda del Cavallo Bianco di Ludovico il Moro, il destriero prediletto che galoppò in Piazza Ducale dopo la sconfitta del duca cercando il padrone fino a svanire nel sottosuolo; e la leggenda di San Bernardo e il Diavolo, una festa popolare che ricorda come il Santo sottomise il diavolo usandolo come ruota per la sua carrozza pur di raggiungere Vigevano a predicare, simboleggiando la vittoria della virtì sulla tentazione.", category: "faq_bersaglieri" },
    { id: "faq_11_var3", question: "gastronomia cucina vigevano salame d'oca risotto lomellina vini oltrepò leggenda cavallo bianco san bernardo diavolo", keywords: ["gastronomia", "cucina", "vigevano", "salame", "d'oca", "risotto", "leggende", "gastronomia"], answer: "La gastronomia locale di Vigevano e della provincia di Pavia offre eccellenze culinarie straordinarie da scoprire durante il Raduno: il Patè e il pregiato Salame d'Oca (eccellenze uniche del territorio), i Risotti e le Minestre di Riso (dove il riso della Lomellina regna sovrano come protagonista assoluto della cucina pavese), il tutto accompagnato dall'eleganza dei rinomati Vini dell'Oltrepò Pavese. A questo patrimonio si affiancano affascinanti leggende locali: la leggenda del Cavallo Bianco di Ludovico il Moro, il destriero prediletto che galoppò in Piazza Ducale dopo la sconfitta del duca cercando il padrone fino a svanire nel sottosuolo; e la leggenda di San Bernardo e il Diavolo, una festa popolare che ricorda come il Santo sottomise il diavolo usandolo come ruota per la sua carrozza pur di raggiungere Vigevano a predicare, simboleggiando la vittoria della virtì sulla tentazione.", category: "faq_bersaglieri" },
    { id: "faq_12_main", question: "Come funzionano i parcheggi, gli alloggi e come posso contattare la segreteria del Raduno?", keywords: ["come", "funzionano", "i", "parcheggi,", "gli", "informazioni", "pratiche,", "logistica"], answer: "Per qualsiasi esigenza legata al Raduno Nazionale del 2027 sono attivi canali ufficiali e servizi logistici dedicati: 1) Contatti principali: per informazioni generali ed esigenze logistiche l'indirizzo email ufficiale è info@radunobersaglieri2027.com; 2) Logistica e Trasporti: la città predisporrà parcheggi dedicati per auto e pullman, un trasporto pubblico potenziato e percorsi totalmente accessibili per persone disabili; 3) Alloggi e Hotel: sono attive convenzioni con le strutture ricettive locali. Per l'elenco delle strutture e le prenotazioni è necessario contattare direttamente la segreteria organizzativa; 4) Modalità di Partecipazione: per i cittadini e i simpatizzanti l'accesso alle piazze per assistere agli eventi è totalmente libero e gratuito senza iscrizione. Per i Media e la stampa è obbligatorio richiedere l'accreditamento all'indirizzo press@radunobersaglieri2027.com; 5) Iscrizione Fanfare: le fanfare che desiderano partecipare alla Grande Sfilata e richiedere l'ospitalità ufficiale devono accedere e compilare l'apposito 'Modulo Fanfare' presente sul sito.", category: "faq_bersaglieri" },
    { id: "faq_12_var1", question: "Quali sono i contatti email ufficiali, come ci si iscrive al raduno e come funzionano i servizi logistici e gli hotel convenzionati?", keywords: ["quali", "sono", "i", "contatti", "email", "ufficiali,", "informazioni", "pratiche,"], answer: "Per qualsiasi esigenza legata al Raduno Nazionale del 2027 sono attivi canali ufficiali e servizi logistici dedicati: 1) Contatti principali: per informazioni generali ed esigenze logistiche l'indirizzo email ufficiale è info@radunobersaglieri2027.com; 2) Logistica e Trasporti: la città predisporrà parcheggi dedicati per auto e pullman, un trasporto pubblico potenziato e percorsi totalmente accessibili per persone disabili; 3) Alloggi e Hotel: sono attive convenzioni con le strutture ricettive locali. Per l'elenco delle strutture e le prenotazioni è necessario contattare direttamente la segreteria organizzativa; 4) Modalità di Partecipazione: per i cittadini e i simpatizzanti l'accesso alle piazze per assistere agli eventi è totalmente libero e gratuito senza iscrizione. Per i Media e la stampa è obbligatorio richiedere l'accreditamento all'indirizzo press@radunobersaglieri2027.com; 5) Iscrizione Fanfare: le fanfare che desiderano partecipare alla Grande Sfilata e richiedere l'ospitalità ufficiale devono accedere e compilare l'apposito 'Modulo Fanfare' presente sul sito.", category: "faq_bersaglieri" },
    { id: "faq_12_var2", question: "A chi devo scrivere per informazioni, per accreditare i giornalisti o per ospitare una fanfara?", keywords: ["a", "chi", "devo", "scrivere", "per", "informazioni,", "informazioni", "pratiche,"], answer: "Per qualsiasi esigenza legata al Raduno Nazionale del 2027 sono attivi canali ufficiali e servizi logistici dedicati: 1) Contatti principali: per informazioni generali ed esigenze logistiche l'indirizzo email ufficiale è info@radunobersaglieri2027.com; 2) Logistica e Trasporti: la città predisporrà parcheggi dedicati per auto e pullman, un trasporto pubblico potenziato e percorsi totalmente accessibili per persone disabili; 3) Alloggi e Hotel: sono attive convenzioni con le strutture ricettive locali. Per l'elenco delle strutture e le prenotazioni è necessario contattare direttamente la segreteria organizzativa; 4) Modalità di Partecipazione: per i cittadini e i simpatizzanti l'accesso alle piazze per assistere agli eventi è totalmente libero e gratuito senza iscrizione. Per i Media e la stampa è obbligatorio richiedere l'accreditamento all'indirizzo press@radunobersaglieri2027.com; 5) Iscrizione Fanfare: le fanfare che desiderano partecipare alla Grande Sfilata e richiedere l'ospitalità ufficiale devono accedere e compilare l'apposito 'Modulo Fanfare' presente sul sito.", category: "faq_bersaglieri" },
    { id: "faq_12_var3", question: "contatti mail info@radunobersaglieri2027.com logistica parcheggi bus alloggi hotel convenzionati modulo fanfare accreditamento stampa press", keywords: ["contatti", "mail", "info@radunobersaglieri2027.com", "logistica", "parcheggi", "bus", "informazioni", "pratiche,"], answer: "Per qualsiasi esigenza legata al Raduno Nazionale del 2027 sono attivi canali ufficiali e servizi logistici dedicati: 1) Contatti principali: per informazioni generali ed esigenze logistiche l'indirizzo email ufficiale è info@radunobersaglieri2027.com; 2) Logistica e Trasporti: la città predisporrà parcheggi dedicati per auto e pullman, un trasporto pubblico potenziato e percorsi totalmente accessibili per persone disabili; 3) Alloggi e Hotel: sono attive convenzioni con le strutture ricettive locali. Per l'elenco delle strutture e le prenotazioni è necessario contattare direttamente la segreteria organizzativa; 4) Modalità di Partecipazione: per i cittadini e i simpatizzanti l'accesso alle piazze per assistere agli eventi è totalmente libero e gratuito senza iscrizione. Per i Media e la stampa è obbligatorio richiedere l'accreditamento all'indirizzo press@radunobersaglieri2027.com; 5) Iscrizione Fanfare: le fanfare che desiderano partecipare alla Grande Sfilata e richiedere l'ospitalità ufficiale devono accedere e compilare l'apposito 'Modulo Fanfare' presente sul sito.", category: "faq_bersaglieri" },

    // ==================== VIGEVANO 2027 ====================
    {
      id: "vigevano_2027_generale",
      question: "informazioni generali sul raduno vigevano 2027",
      keywords: ["vigevano", "2027", "raduno", "maggio", "date", "programma", "evento", "nazionale"],
      answer: "Il LXXIV° Raduno Nazionale dei Bersaglieri 2027 si svolge a Vigevano dal 20 al 23 maggio 2027 (giovedì-domenica). Vigevano, la storica città della Lombardia con radici medievali e una ricca tradizione culturale, è stata scelta come sede. Il programma comprende: Giovedì 20 maggio - Accoglienza Ufficiale; Venerdì 21 maggio - Lo Spettacolo Continuo; Sabato 22 maggio - Cultura e Tradizione; Domenica 23 maggio - La Grande Sfilata (evento principale).",
      category: "vigevano_2027"
    },
    {
      id: "vigevano_eredita_militare",
      question: "quale è la tradizione militare di vigevano",
      keywords: ["vigevano", "tradizione", "militare", "67° reggimento", "fanteria", "legnano", "castello sforzesco"],
      answer: "La presenza dei Bersaglieri a Vigevano è strettamente legata alla storia del 67° Reggimento Fanteria 'Legnano', il cui 3° Battaglione fu di stanza nel Castello Sforzesco fino al 1968. Questo reggimento apparteneva alla prestigiosa Divisione Fanteria 'Legnano', un'unità erede dei reparti che avevano combattuto nella Guerra di Liberazione. Parallelamente, compagnie distaccate del XXV e XXVIII Battaglione Bersaglieri venivano periodicamente movimentate in Lomellina per esercitazioni sul campo, supporto logistico e presidio temporaneo. Bersaglieri ricordati passeggiare per le vie di Vigevano in 'libera uscita', riconoscibili dal tipico fez con fiocco rosso cremisi.",
      category: "vigevano_2027"
    },
    {
      id: "vigevano_piazza_ducale",
      question: "quale è l'importanza della piazza ducale di vigevano",
      keywords: ["piazza ducale", "vigevano", "bramante", "leonardo", "134", "48", "rinascimentale", "capolavoro"],
      answer: "La Piazza Ducale di Vigevano è stata creata per volere di Ludovico il Moro ed è considerata una delle più belle piazze d'Italia. Con i suoi 134 metri di lunghezza e 48 di larghezza, questo capolavoro quattrocentesco del Bramante e Leonardo da Vinci rappresenta l'eleganza e l'armonia rinascimentale. Fu definita dal maestro Arturo Toscanini 'una sinfonia musicale su quattro lati'. Durante il Raduno 2027, la Piazza Ducale sarà il palcoscenico principale per le cerimonie ufficiali, le fanfare e i momenti di maggior solennità dell'evento.",
      category: "vigevano_2027"
    },
    {
      id: "vigevano_castello_sforzesco",
      question: "quale è il significato del castello sforzesco per vigevano",
      keywords: ["castello sforzesco", "vigevano", "70000", "mq", "ludovico moro", "bramante", "rinascimentale"],
      answer: "Il Castello Sforzesco è una delle più grandi fortificazioni d'Europa, estendendosi su oltre 70 mila metri quadri di superficie. Costruito tra il 1344 e la fine del '400 per volere di Ludovico il Moro e rimodellato da Bramante, il castello rappresenta la magnificenza del potere rinascimentale. La sua architettura grandiosa farà da sfondo affascinante alle attività del Raduno, creando un'atmosfera di grande solennità e grandiosità.",
      category: "vigevano_2027"
    },
    {
      id: "vigevano_torre_bramante",
      question: "quale è l'importanza della torre bramante",
      keywords: ["torre bramante", "vigevano", "1198", "donato bramante", "panoramica", "simbolo"],
      answer: "La Torre del Bramante sorge sul punto più alto della città. Costruita nel 1198 e trasformata nel suo aspetto attuale dal genio di Donato Bramante, è un simbolo storico di Vigevano. Offre una vista panoramica completa sulla piazza, sul castello e sull'intera città. Durante il Raduno, la Torre sarà uno dei punti di osservazione privilegiati per seguire la Grande Sfilata domenicale: un vantaggio unico per chi vuole ammirare lo spettacolo da una prospettiva straordinaria.",
      category: "vigevano_2027"
    },
    {
      id: "vigevano_leonardo_da_vinci",
      question: "quale connessione ha vigevano con leonardo da vinci",
      keywords: ["vigevano", "leonardo da vinci", "museo leonardiana", "piazza ducale", "progetti", "genio"],
      answer: "Vigevano ospita il Museo della Leonardiana, dedicato alla vita e alle opere di Leonardo da Vinci, che trascorse diversi anni di vita in questa zona. Il genio rinascimentale contribuì personalmente ai progetti della Piazza Ducale, lasciando il segno del suo ingegno su questa città straordinaria. Un luogo dove il genio artistico e la tradizione militare si incontrano perfettamente.",
      category: "vigevano_2027"
    },
    {
      id: "vigevano_calzatura",
      question: "per cosa è famosa vigevano",
      keywords: ["vigevano", "calzatura", "scarpa", "museo", "internazionale", "centro", "eccellenza"],
      answer: "Vigevano è conosciuta in tutto il mondo come uno dei principali centri della produzione calzaturiera italiana. Il Museo Internazionale della Calzatura, ubicato all'interno del Castello Sforzesco, espone capolavori di questo accessorio che hanno fatto la storia dal Rinascimento agli anni '70 del XX secolo. Una tradizione di eccellenza che risuona perfettamente con i valori di qualità e precisione che i Bersaglieri rappresentano.",
      category: "vigevano_2027"
    },

    // ==================== LE FANFARE ====================
    {
      id: "fanfare_tradizione",
      question: "qual è il ruolo della fanfara nei bersaglieri",
      keywords: ["fanfara", "bersaglieri", "musica", "tradizione", "ottoni", "marcia", "anima"],
      answer: "La fanfara è l'anima musicale del corpo dei Bersaglieri. Non si tratta solamente di una banda militare, ma di un elemento costitutivo dell'identità bersaglieresca, strettamente legato alla tradizione e alla storia del corpo. Le fanfare dei Bersaglieri sono riconoscibili nel mondo intero per il loro suono caratteristico e per le marce storiche che eseguono. La fanfara utilizza prevalentemente ottoni (trombe, corni, tromboni). Questa combinazione crea il caratteristico suono brillante e incisivo che accompagna le marce dei Bersaglieri.",
      category: "fanfare"
    },
    {
      id: "passo_corsa_marcia",
      question: "qual è la marcia più celebre dei bersaglieri",
      keywords: ["passo di corsa", "marcia", "celebre", "ritmo", "velocità", "energico", "storia"],
      answer: "La marcia più celebre e riconoscibile dei Bersaglieri è il 'Passo di Corsa'. Composta nel 1860, accompagna ogni movimento, ogni parata, ogni momento solenne. Non è semplice musica d'accompagnamento, ma l'esatta manifestazione sonora della velocità, precisione e prontezza che caratterizzano il corpo. Il 'Passo di Corsa' possiede un ritmo energico e coinvolgente che sincronizza perfettamente con i movimenti dei Bersaglieri in marcia. Il suono della fanfara, unito al rumore ritmato dei passi cadenzati, crea un effetto sensoriale indimenticabile.",
      category: "fanfare"
    },
    {
      id: "repertorio_fanfare",
      question: "quali sono le marce storiche della fanfara",
      keywords: ["marce", "fanfara", "repertorio", "bersaglieri", "flik flok", "bersagliere romano"],
      answer: "Le fanfare bersagliere suoneranno durante il Raduno di Vigevano 2027 il ricchissimo repertorio della tradizione bersagliereska. Marce Principali: Marcia d'Ordinanza, La Corsa, La Variata, Alla Fronte il Cappello Piumato, Il Reggimento di Papà. Canzoni e Inni Storici: Flik Flok (La Fanfara dei Bersaglieri), Bersagliere Romano, Piume Baciatemi, Vent'anni Allegramente, Libera Uscita e La Bella Gigogin. Inni Reggimentali: Inno 1° Reggimento Bersaglieri, Inno 6° Reggimento Bersaglieri, Inno 7° Reggimento Bersaglieri, Inno 8° Reggimento Bersaglieri, Inno 11° Reggimento Bersaglieri. Composizioni Commemorative: Preghiera del Bersagliere, Va Pensiero, 18 Giugno Cremisi, Ciliegi Rosa, Piume Scaligere.",
      category: "fanfare"
    },

    // ==================== BATTAGLIE STORICHE ====================
    {
      id: "battaglia_rivoli_1848",
      question: "cos'è la battaglia di rivoli",
      keywords: ["rivoli", "1848", "22 luglio", "prima guerra", "indipendenza", "bersaglieri"],
      answer: "La Battaglia di Rivoli si svolse il 22 luglio 1848 durante la Prima Guerra d'Indipendenza. I Bersaglieri combatterono valorosamente in questa battaglia che rappresenta uno dei momenti più eroici del corpo durante questa campagna.",
      category: "battaglie_storiche"
    },
    {
      id: "battaglia_cernaia_1855",
      question: "cosa accadde nella battaglia della cernaia",
      keywords: ["cernaia", "1855", "16 agosto", "crimea", "guerra", "la marmora", "zuavi"],
      answer: "La Battaglia della Cernaia si svolse il 16 agosto 1855 durante la Guerra di Crimea. Questa fu la prima 'missione all'estero' di truppe italiane. Nel 1855, il Re di Sardegna inviò il Corpo di Spedizione Italiano per aiutare francesi e inglesi contro i russi. I Bersaglieri combatterono a Cernaia con straordinario valore. Lo stesso Alessandro La Marmora, il fondatore dei Bersaglieri, morì in questa campagna. Il sacrificio del loro creatore cementa ulteriormente l'identità del Corpo. La perdita di La Marmora durante questa missione rappresenta uno dei momenti più significativi della storia bersagliereska.",
      category: "battaglie_storiche"
    },
    {
      id: "battaglia_custoza_1866",
      question: "cosa successe nella battaglia di custoza del 1866",
      keywords: ["custoza", "1866", "24 giugno", "terza guerra", "indipendenza", "austria", "bersaglieri"],
      answer: "La Battaglia di Custoza del 24 giugno 1866 inaugurò la Terza Guerra d'Indipendenza italiana. L'esercito italiano disponeva di circa 120.000 uomini, tra cui i valorosi Bersaglieri, che affrontarono le truppe austriache dell'Arciduca Alberto. Nonostante fosse una sconfitta tattica (perdite: 714 morti e 2.576 feriti italiani; 4.101 dispersi e prigionieri), il comportamento dei Bersaglieri rimase leggendario. L'Arciduca Alberto nel suo rapporto ufficiale scrisse: 'Non si può negare all'avversario la testimonianza d'essersi battuto con tenacia e valore'. La sconfitta non fu tuttavia decisiva poiché la Prussia, alleata dell'Italia, inflisse una decisiva sconfitta all'Austria a Sadova il 3 luglio 1866, permettendo all'Italia di ottenere comunque il Veneto.",
      category: "battaglie_storiche"
    },
    {
      id: "porta_pia_1870",
      question: "cosa fu la breccia di porta pia",
      keywords: ["porta pia", "breccia", "1870", "20 settembre", "roma", "bersaglieri", "unificazione"],
      answer: "La Breccia di Porta Pia rappresenta uno dei momenti più iconici della storia italiana. Il 20 settembre 1870, i Bersaglieri del Generale Raffaele Cadorna compirono l'impresa che marcò la fine del potere temporale dei Papi e l'ingresso trionfale di Roma nella nazione italiana unita. L'esercito italiano era costituito da circa 50.000 uomini articolati in cinque divisioni. L'attacco alle mura iniziò alle 5:10 del mattino. Tre colonne di attacco furono formate dal Generale Cadorna: il 12° Battaglione Bersaglieri; il 34° Battaglione Bersaglieri; il 35° Battaglione Bersaglieri. Quando il 12° Battaglione Bersaglieri suonò la carica e irruppe nella breccia verso le 10:15, il primo uomo a oltrepassarla fu il sottotenente Federico Cocito del 12° Bersaglieri. Il Maggiore Giacomo Pagliari, comandante del 34° Battaglione Bersaglieri, cadde mortalmente colpito da fuocheria pontificia, ma il suo sacrificio rimane immortale negli annali militari. In meno di un'ora dall'apertura della breccia, Roma era agli italiani.",
      category: "battaglie_storiche"
    },

    // ==================== ITINERARI VIGEVANO ====================
    {
      id: "itinerari_centro_storico",
      question: "quali sono i principali monumenti di vigevano",
      keywords: ["vigevano", "centro storico", "monumenti", "piazza", "castello", "cattedrale"],
      answer: "Vigevano offre un straordinario centro storico con i suoi monumenti più importanti: Piazza Ducale (capolavoro del Bramante del XV-XVI secolo); Castello Sforzesco (fortificazione medievale trasformata in residenza ducale); Cattedrale di Sant'Ambrogio (chiesa barocca del XVII-XVIII secolo con affreschi di grande valore artistico); Torre Bramante (simbolo storico dal 1198). L'itinerario dura circa 1.5-2 ore.",
      category: "itinerari_vigevano"
    },
    {
      id: "itinerari_parco_ticino",
      question: "cosa è il parco del ticino",
      keywords: ["parco ticino", "vigevano", "918 km", "primo parco", "regionale", "1974", "biodiversità"],
      answer: "Il Parco Naturale Valle del Ticino è il primo parco regionale italiano (1974) e primo parco fluviale europeo: un'oasi di biodiversità preservata. Con 918 km² di ecosistema integro, presenta foreste planiziali, zone umide, fauna selvatica rarissima. Costituisce un mosaico di ambienti naturali unici in Europa. Offre biodiversità straordinaria: Avifauna ricchissima (aironi grigi, picchi, martin pescatore, civette, allocchi, lodolaio, sparvieri, germani reali); Mammiferi protetti (lupi, lynx, caprioli, cinghiali, martore, puzzole, tassi, scoiattoli rossi); Anfibi Endemici (Rana di Lataste, pelobate fosco, rana agile, tritoni). L'itinerario dura 2-4 ore.",
      category: "itinerari_vigevano"
    },
    {
      id: "itinerari_calzatura",
      question: "cosa visitare per la tradizione calzaturiera di vigevano",
      keywords: ["calzatura", "vigevano", "museo", "scarpa", "laboratori", "artigianali", "outlet"],
      answer: "Per scoprire la tradizione calzaturiera vigevanese: Museo della Scarpa (collezione straordinaria di calzature d'epoca e contemporanee, testimonianza dal XVI secolo ad oggi); Laboratori Artigianali Storici (visita ai maestri calzolai ancora attivi nella tradizione, dimostrazioni di tecniche artigianali tramandate); Outlet e Botteghe Storiche (acquista direttamente dai produttori locali a prezzi convenzionati). L'itinerario dura 2-3 ore.",
      category: "itinerari_vigevano"
    },

    // ==================== GASTRONOMIA ====================
    {
      id: "gastronomia_risotto",
      question: "qual è il piatto tipico di vigevano",
      keywords: ["risotto", "vigevano", "carnaroli", "riso", "piatto", "tipico", "tradizionale"],
      answer: "Il Risotto alla Vigevano è il piatto tipico di Vigevano, preparato con riso carnaroli della provincia, cucinato secondo ricette tradizionali. La provincia di Pavia è ricca di riserie storiche che producono il riso di qualità utilizzato per questa specialità.",
      category: "gastronomia"
    },
    {
      id: "gastronomia_salame",
      question: "cos'è il salame d'oca di mortara",
      keywords: ["salame", "oca", "mortara", "IGP", "specialità", "mortara", "vigevano", "14 km"],
      answer: "Il Salame d'Oca di Mortara è una specialità unica della provincia, preparata secondo ricetta storica certificata con IGP (Indicazione Geografica Protetta). Mortara è distante 14 km da Vigevano. È una specialità gastronomica straordinaria che rappresenta l'eccellenza culinaria locale.",
      category: "gastronomia"
    },
    {
      id: "gastronomia_vini",
      question: "quali sono i vini tipici della zona",
      keywords: ["vini", "oltrepò", "vigevano", "provincia", "pavia", "tradizione", "vitivinicola"],
      answer: "I Vini dell'Oltrepò rappresentano una tradizione vitivinicola rinomata che accompagna i piatti tipici con eleganza. La provincia di Pavia offre eccellenti vini che si abbinano perfettamente ai risotti e alle specialità locali.",
      category: "gastronomia"
    },

    // ==================== CONTATTI E INFORMAZIONI ====================
    {
      id: "contatti_info_generali",
      question: "come posso contattare l'organizzazione del raduno",
      keywords: ["contatti", "email", "raduno", "vigevano", "2027", "informazioni", "informazioni generali"],
      answer: "Per informazioni generali sul Raduno Nazionale Bersaglieri 2027 di Vigevano: Email: info@radunobersaglieri2027.com | Stampa/Press: press@radunobersaglieri2027.com | Fanfare: fanfare@radunobersaglieri2027.com | Amministrazione: amministrazione@radunobersaglieri2027.com | Associazione Nazionale Bersaglieri: assobersaglieri.it | Comune di Vigevano: comune.vigevano.pv.it",
      category: "contatti_informazioni"
    },
    {
      id: "chi_contatto",
      question: "chi contatto per informazioni",
      keywords: ["chi", "contatto", "contatti", "chi contatto", "email", "info", "recapiti", "recapito", "telefono", "informazioni", "vigevano", "organizzazione", "raduno", "2027", "riferimenti", "comunicazione", "contattare", "raggiungere", "come contattare", "supporto", "aiuto", "chi chiamo", "numero", "address", "domanda", "contatto?", "aiuto"],
      answer: "Per contattare l'organizzazione del Raduno 2027: **Email principale:** info@radunobersaglieri2027.com | **Stampa e Media:** press@radunobersaglieri2027.com | **Fanfare e Musica:** fanfare@radunobersaglieri2027.com | **Amministrazione:** amministrazione@radunobersaglieri2027.com | Per informazioni generali sulle associazioni: **Associazione Nazionale Bersaglieri:** www.assobersaglieri.it | **Comune di Vigevano:** www.comune.vigevano.pv.it",
      category: "contatti_informazioni"
    },
    {
      id: "chi_contatto_alt",
      question: "chi contatto",
      keywords: ["chi", "contatto", "contatti", "email", "info", "recapito", "informazioni", "supporto", "aiuto", "domanda", "numero", "indirizzo", "dove"],
      answer: "Per contattare l'organizzazione del Raduno 2027: **Email principale:** info@radunobersaglieri2027.com | **Stampa e Media:** press@radunobersaglieri2027.com | **Fanfare e Musica:** fanfare@radunobersaglieri2027.com | **Amministrazione:** amministrazione@radunobersaglieri2027.com",
      category: "contatti_informazioni"
    },
    {
      id: "contatti_diretti",
      question: "contatti",
      keywords: ["contatti", "email", "info", "numero", "indirizzo", "recapito", "vigevano", "raduno", "informazioni", "chi", "contatto", "support", "help"],
      answer: "Per contattare l'organizzazione del Raduno 2027: **Email principale:** info@radunobersaglieri2027.com | **Stampa e Media:** press@radunobersaglieri2027.com | **Fanfare e Musica:** fanfare@radunobersaglieri2027.com | **Amministrazione:** amministrazione@radunobersaglieri2027.com",
      category: "contatti_informazioni"
    },
    {
      id: "come_partecipare",
      question: "come posso partecipare al raduno",
      keywords: ["partecipare", "partecipa", "come partecipare", "iscrizione", "iscriversi", "come", "raduno", "2027", "vigevano", "bersaglieri", "partecipazione", "evento", "registrazione", "adesione"],
      answer: "Per partecipare al Raduno Nazionale dei Bersaglieri 2027 a Vigevano: 1) **Membri iscritti** all'Associazione Nazionale Bersaglieri possono contattare la propria sezione locale; 2) **Bersaglieri in servizio attivo** devono verificare con il loro comando di appartenenza; 3) **Pubblico e simpatizzanti** possono partecipare alle celebrazioni pubbliche e agli eventi di piazza; 4) Contattare **info@radunobersaglieri2027.com** per dettagli specifici su come iscriversi e partecipare. L'evento è aperto a tutti per celebrare insieme la tradizione e i valori dei Bersaglieri.",
      category: "contatti_informazioni"
    },

    // ==================== INFORMAZIONI PRATICHE ====================
    {
      id: "info_raggiungimento",
      question: "come raggiungere vigevano",
      keywords: ["vigevano", "raggiungere", "distanza", "milano", "autostrada", "a7", "a21", "ferroviaria"],
      answer: "Vigevano dista 41 km da Milano, 14 km da Mortara, 41 km da Pavia. È facilmente raggiungibile via autostrada A7 (Milano-Genova) e A21 (Torino-Brescia). Vigevano dispone di una stazione ferroviaria con collegamenti per Milano e altre città.",
      category: "informazioni_pratiche"
    },
    {
      id: "info_alloggi",
      question: "dove alloggiare durante il raduno",
      keywords: ["alloggi", "vigevano", "hotel", "prenotazione", "convenzioni", "bed breakfast", "agriturismi"],
      answer: "Vigevano offre un'ampia offerta di hotel, bed & breakfast, agriturismi e ristoranti con piatti tipici della tradizione pavese. Specialità: risotto carnaroli, salame d'oca IGP di Mortara, panettone. Convenzion con strutture locali disponibili. La prenotazione è consigliata durante il Raduno 2027 a causa dell'alta affluenza di visitatori.",
      category: "informazioni_pratiche"
    },

    // ==================== NAVIGAZIONE SITO ====================
    { id: "nav_indice_pagine", question: "quali sono le pagine di questo sito", keywords: ["pagine", "sito", "indice", "elenco", "tutte le pagine", "indicami pagine", "menu", "sitemap", "cosa c'è", "indicami", "pagine sito"], answer: "Ecco tutte le pagine del sito:\n• **Chi Siamo** - Storia e tradizione: [pages/about.html](pages/about.html)\n• **Programma** - Evento 2027: [pages/program.html](pages/program.html)\n• **Raduni Storici** - Dal 1923 ad oggi: [pages/raduni-storici.html](pages/raduni-storici.html)\n• **Le Fanfare** - Informazioni: [pages/fanfare.html](pages/fanfare.html)\n• **Modulo Fanfare** - Iscrizione ospitalità: [pages/fanfare-form.html](pages/fanfare-form.html)\n• **Galleria** - Foto: [pages/gallery.html](pages/gallery.html)\n• **Itinerari** - Punti di interesse: [pages/itinerari.html](pages/itinerari.html)\n• **Contatti** - Informazioni di contatto: [pages/contact.html](pages/contact.html)", category: "navigazione_sito" },
    { id: "nav_indice_pagine_var", question: "indicami le pagine di questo sito", keywords: ["indicami", "pagine", "sito", "indice", "elenco", "tutte le pagine", "menu", "sitemap", "cosa c'è"], answer: "Ecco tutte le pagine del sito:\n• **Chi Siamo** - Storia e tradizione: [pages/about.html](pages/about.html)\n• **Programma** - Evento 2027: [pages/program.html](pages/program.html)\n• **Raduni Storici** - Dal 1923 ad oggi: [pages/raduni-storici.html](pages/raduni-storici.html)\n• **Le Fanfare** - Informazioni: [pages/fanfare.html](pages/fanfare.html)\n• **Modulo Fanfare** - Iscrizione ospitalità: [pages/fanfare-form.html](pages/fanfare-form.html)\n• **Galleria** - Foto: [pages/gallery.html](pages/gallery.html)\n• **Itinerari** - Punti di interesse: [pages/itinerari.html](pages/itinerari.html)\n• **Contatti** - Informazioni di contatto: [pages/contact.html](pages/contact.html)", category: "navigazione_sito" },
    
    { id: "nav_storia_bersaglieri", question: "dove trovo la storia dei bersaglieri", keywords: ["storia", "bersaglieri", "dove", "link", "pagina", "chi siamo", "chi siamo", "tradizione", "storia bersaglieri", "storia", "informazioni bersaglieri", "about"], answer: "Puoi trovare la storia dei Bersaglieri e la tradizione del corpo nella pagina **Chi Siamo**: [pages/about.html](pages/about.html)", category: "navigazione_sito" },
    { id: "nav_storia_link", question: "storia tradizione bersaglieri link", keywords: ["storia", "tradizione", "link", "pagina", "chi siamo", "bersaglieri storia", "about", "history"], answer: "Visita la pagina **Chi Siamo** per conoscere la storia e la tradizione dei Bersaglieri: [pages/about.html](pages/about.html)", category: "navigazione_sito" },
    
    { id: "nav_programma", question: "qual è il programma del raduno", keywords: ["programma", "events", "schedule", "giorni", "cosa fare", "attività", "programma raduno", "schedule", "orari", "eventi", "programma", "programma vigevano"], answer: "Il programma completo del Raduno 2027 è disponibile nella pagina **Programma**: [pages/program.html](pages/program.html)", category: "navigazione_sito" },
    { id: "nav_programma_link", question: "programma raduno link", keywords: ["programma", "link", "pagina", "schedule", "programma vigevano", "events", "programma", "raduno"], answer: "Vedi il programma degli eventi nella pagina **Programma**: [pages/program.html](pages/program.html)", category: "navigazione_sito" },
    
    { id: "nav_raduni_storici", question: "dove trovo la storia dei raduni", keywords: ["raduni", "storici", "storia", "dove", "link", "pagina", "raduni storici", "history raduni"], answer: "La storia completa dei Raduni Nazionali dei Bersaglieri dal 1923 ad oggi è disponibile nella pagina **Raduni Storici**: [pages/raduni-storici.html](pages/raduni-storici.html)", category: "navigazione_sito" },
    { id: "nav_raduni_link", question: "raduni storici link pagina", keywords: ["raduni", "storici", "link", "pagina", "storia", "raduni storici", "historical"], answer: "Scopri tutta la storia dei raduni nella pagina **Raduni Storici**: [pages/raduni-storici.html](pages/raduni-storici.html)", category: "navigazione_sito" },
    
    { id: "nav_fanfare_info", question: "cosa sono le fanfare", keywords: ["fanfare", "cosa", "informazioni", "bersaglieri", "musica", "fanfare bersaglieri", "ottoni", "info fanfare"], answer: "Scopri le fanfare e il loro ruolo nella tradizione dei Bersaglieri nella pagina **Le Fanfare**: [pages/fanfare.html](pages/fanfare.html)", category: "navigazione_sito" },
    { id: "nav_fanfare_link", question: "fanfare link pagina", keywords: ["fanfare", "link", "pagina", "informazioni", "fanfare bersaglieri"], answer: "Visita la pagina **Le Fanfare** per saperne di più: [pages/fanfare.html](pages/fanfare.html)", category: "navigazione_sito" },
    
    { id: "nav_iscrizione_fanfare", question: "come iscrivo una fanfara", keywords: ["iscrizione", "fanfare", "modulo", "form", "partecipare", "ospitalità", "iscrivere fanfara", "registrare fanfara", "iscrizione fanfara", "form fanfara", "iscrivo", "come iscrivo", "fanfara", "modulo ospitalità", "ospitalità fanfare"], answer: "Per iscrivere una fanfara, compila il **Modulo di Iscrizione Fanfare** disponibile qui: [pages/fanfare-form.html](pages/fanfare-form.html)", category: "navigazione_sito" },
    { id: "nav_modulo_fanfare", question: "modulo fanfare", keywords: ["modulo", "fanfare", "form", "iscrizione", "link", "modulo iscrizione fanfare", "form fanfara", "richiesta ospitalità", "ospitalità", "modulo ospitalità", "dove ospitalità fanfare"], answer: "Accedi al **Modulo di Iscrizione Fanfare** per richiedere l'ospitalità: [pages/fanfare-form.html](pages/fanfare-form.html)", category: "navigazione_sito" },
    
    { id: "nav_galleria", question: "dove vedo le foto del raduno", keywords: ["foto", "galleria", "immagini", "picture", "gallery", "dove", "galleria foto", "photos"], answer: "Visualizza le foto e i momenti salienti nella pagina **Galleria**: [pages/gallery.html](pages/gallery.html)", category: "navigazione_sito" },
    { id: "nav_galleria_link", question: "galleria foto link", keywords: ["galleria", "foto", "link", "pagina", "immagini", "gallery photos"], answer: "Sfoglia le foto nella pagina **Galleria**: [pages/gallery.html](pages/gallery.html)", category: "navigazione_sito" },
    
    { id: "nav_itinerari", question: "quali sono gli itinerari a vigevano", keywords: ["itinerari", "punti interesse", "cosa vedere", "vigevano", "dove andare", "monumenti", "itinerari vigevano", "cosa visitare"], answer: "Scopri gli itinerari e i punti di interesse di Vigevano nella pagina **Itinerari e Punti di Interesse**: [pages/itinerari.html](pages/itinerari.html)", category: "navigazione_sito" },
    { id: "nav_itinerari_link", question: "itinerari vigevano link", keywords: ["itinerari", "link", "pagina", "punti interesse", "vigevano attractions"], answer: "Visita la pagina **Itinerari e Punti di Interesse** per scoprire Vigevano: [pages/itinerari.html](pages/itinerari.html)", category: "navigazione_sito" },
    
    { id: "nav_contatti", question: "come contatto l'organizzazione", keywords: ["contatti", "email", "telefono", "informazioni", "come", "link", "organizzazione contatti", "contact info", "come contattare", "contatto"], answer: "Tutti i recapiti e le informazioni di contatto sono disponibili nella pagina **Contatti**: [pages/contact.html](pages/contact.html)", category: "navigazione_sito" },
    { id: "nav_contatti_link", question: "contatti email", keywords: ["contatti", "email", "link", "pagina", "organizzazione", "contact information"], answer: "Accedi alla pagina **Contatti** per tutte le informazioni: [pages/contact.html](pages/contact.html)", category: "navigazione_sito" }
  ],

  // ==================== SEARCH ALGORITHM ====================

  /**
   * Extract years from question (PRIORITY: +200 points!)
   */
  extractYears: function(normalizedQuestion) {
    const yearPattern = /\b(19|20)\d{2}\b/g;
    return normalizedQuestion.match(yearPattern) || [];
  },

  /**
   * Convert Italian numbers to digits
   */
  italianNumberToDigit: function(word) {
    const map = {
      "novantasette": 97, "novantasei": 96, "novantacinque": 95,
      "novantaquattro": 94, "novantatre": 93, "novantadue": 92,
      "novantuno": 91, "novanta": 90,
      "ottantanove": 89, "ottantotto": 88, "ottantasette": 87,
      "ottantasei": 86, "ottantacinque": 85, "ottantaquattro": 84,
      "ottantatre": 83, "ottantadue": 82, "ottantuno": 81, "ottanta": 80,
      "settantanove": 79, "settantotto": 78, "settantasette": 77,
      "settantasei": 76, "settantacinque": 75, "settantaquattro": 74,
      "settantatre": 73, "settantadue": 72, "settantuno": 71, "settanta": 70,
      "sessantanove": 69, "sessantotto": 68, "sessantasette": 67,
      "sessantasei": 66, "sessantacinque": 65, "sessantaquattro": 64,
      "sessantatre": 63, "sessantadue": 62, "sessantuno": 61, "sessanta": 60,
      "cinquantanove": 59, "cinquantotto": 58, "cinquantasette": 57,
      "cinquantasei": 56, "cinquantacinque": 55, "cinquantaquattro": 54,
      "cinquantatre": 53, "cinquantadue": 52, "cinquantuno": 51, "cinquanta": 50,
      "quarantanove": 49, "quarantotto": 48, "quarantasette": 47,
      "quarantasei": 46, "quarantacinque": 45, "quarantaquattro": 44,
      "quarantatre": 43, "quarantadue": 42, "quarantuno": 41, "quaranta": 40,
      "trentanove": 39, "trentotto": 38, "trentasette": 37,
      "trentasei": 36, "trentacinque": 35, "trentaquattro": 34,
      "trentatre": 33, "trentadue": 32, "trentuno": 31, "trenta": 30
    };
    return map[word.toLowerCase()] || null;
  },

  /**
   * Semantic expansion - synonyms per entry
   */
  semanticExpansion: {
    "raduno": ["riunione", "raduni", "radunata", "assemblea", "convegno"],
    "bersaglieri": ["bersagliere", "fanteria", "corpo militare"],
    "vigevano": ["vigevano", "lombardia"],
    "2027": ["2027", "duemilaventiسette", "vigevano"],
    "battaglia": ["combattimento", "battaglia", "scontro", "battaglia", "battaglia"],
    "anno": ["anno", "quando", "che anno", "quale anno", "in che anno"]
  },

  /**
   * Levenshtein distance (fuzzy matching)
   */
  levenshteinDistance: function(a, b) {
    if (!a) return b.length;
    if (!b) return a.length;
    const matrix = [];
    for (let i = 0; i <= b.length; i++) {
      matrix[i] = [i];
    }
    for (let j = 0; j <= a.length; j++) {
      matrix[0][j] = j;
    }
    for (let i = 1; i <= b.length; i++) {
      for (let j = 1; j <= a.length; j++) {
        if (b.charAt(i - 1) === a.charAt(j - 1)) {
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
    return matrix[b.length][a.length];
  },

  /**
   * Trigram similarity
   */
  trigramSimilarity: function(a, b) {
    const getTrigrams = (str) => {
      const trigrams = new Set();
      for (let i = 0; i <= str.length - 3; i++) {
        trigrams.add(str.substring(i, i + 3));
      }
      return trigrams;
    };
    const trigramsA = getTrigrams(a);
    const trigramsB = getTrigrams(b);
    const intersection = [...trigramsA].filter(t => trigramsB.has(t)).length;
    const union = new Set([...trigramsA, ...trigramsB]).size;
    return union === 0 ? 0 : intersection / union;
  },

  /**
   * MAIN SEARCH FUNCTION - 10-LEVEL SCORING
   */
  findAnswer: function(userQuestion) {
    if (!userQuestion || userQuestion.trim().length === 0) {
      return {
        found: false,
        answer: "Per favore, fai una domanda sui Bersaglieri, il Raduno di Vigevano 2027, o altri argomenti legati all'evento.",
        confidence: 0,
        category: null
      };
    }

    // Normalize question WITHOUT removing accents (to preserve 'è', 'à', etc.)
    const normalizedQuestion = userQuestion.toLowerCase().trim();

    const results = [];

    // STEP 1: Extract years (PRIORITY!)
    const yearsSearched = this.extractYears(normalizedQuestion);

    // STEP 2: Score ALL entries (10-level system)
    for (const entry of this.entries) {
      let score = 0;

      // Level 1: Question exact match (100 points)
      if (entry.question === normalizedQuestion) {
        score += 100;
      }
      // Level 2: Question partial match (80 points)
      else if (entry.question.includes(normalizedQuestion) || normalizedQuestion.includes(entry.question)) {
        score += 80;
      }

      // Level 3: Year match (200 points - HIGHEST!)
      for (const yearSearched of yearsSearched) {
        if (entry.keywords.some(kw => kw.includes(yearSearched))) {
          score += 200;
        }
      }

      // Level 4: Exact keyword match (50 points each)
      for (const keyword of entry.keywords) {
        if (normalizedQuestion.includes(keyword)) {
          score += 50;
        }
      }

      // Level 5: Partial keyword match (30 points each)
      for (const keyword of entry.keywords) {
        const similarity = this.trigramSimilarity(normalizedQuestion, keyword);
        if (similarity > 0.6) {
          score += Math.floor(30 * similarity);
        }
      }

      // Level 6: Levenshtein fuzzy matching on keywords (20 points)
      for (const keyword of entry.keywords) {
        const distance = this.levenshteinDistance(normalizedQuestion, keyword);
        if (distance <= 3) {
          score += Math.max(20 - distance * 5, 0);
        }
      }

      // Level 7: Semantic expansion (15 points)
      for (const [baseWord, synonyms] of Object.entries(this.semanticExpansion)) {
        if (normalizedQuestion.includes(baseWord)) {
          for (const synonym of synonyms) {
            if (entry.keywords.some(kw => kw.includes(synonym))) {
              score += 15;
            }
          }
        }
      }

      // Level 8: Category relevance (10 points)
      if (normalizedQuestion.includes(entry.category)) {
        score += 10;
      }

      // Level 9: Word frequency (5 points per matching word)
      const questionWords = normalizedQuestion.split(/\s+/);
      for (const word of questionWords) {
        if (word.length > 3 && entry.answer.toLowerCase().includes(word)) {
          score += 5;
        }
      }

      // Level 10: Length bonus (longer matches more specific)
      if (normalizedQuestion.length > 20) {
        score += 5;
      }

      if (score > 0) {
        results.push({
          entry: entry,
          score: score,
          confidence: Math.min(score / 500, 1.0) // Normalize to 0-1
        });
      }
    }

    // Sort by score descending
    results.sort((a, b) => b.score - a.score);

    // Return best result if above threshold
    if (results.length > 0 && results[0].confidence >= this.MIN_CONFIDENCE_THRESHOLD) {
      return {
        found: true,
        answer: results[0].entry.answer,
        confidence: results[0].confidence,
        category: results[0].entry.id
      };
    }

    // Fallback - suggest related topics
    const suggestionAnswerText = "Mi scusa, non ho trovato una risposta specifica sulla tua domanda. 💡 **Puoi provare a chiedere:** • Quando si svolge il raduno 2027? • Dove si svolge il raduno? • Come posso partecipare? • Qual è il motto dei Bersaglieri? • Quali sono i monumenti di Vigevano? • Quali sono le fanfare storiche? 📧 Per informazioni complete, contatta: **info@radunobersaglieri2027.com**";

    return {
      found: false,
      answer: suggestionAnswerText,
      confidence: 0,
      category: null
    };
  }
};

// Export for browser
if (typeof window !== 'undefined') {
  window.RAGKnowledgeBase = RAGKnowledgeBase;
}
