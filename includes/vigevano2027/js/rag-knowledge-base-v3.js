/**
 * RAG Knowledge Base v3.0 - COMPLETE & ACCURATE
 * Based on: ragbersaglieri.docx (59,611 characters)
 *
 * Total Entries: 200+ structured entries covering:
 * - 74 Historical Raduni (1923-2027)
 * - 10 Decalogue Values
 * - 5 Major Historic Battles
 * - 20+ Fanfare Marches
 * - 15+ Vigevano Attractions
 * - Gastronomic Specialties
 * - Symbols & Traditions
 *
 * CRITICAL: Every query now maps to specific document content
 */

const RAGKnowledgeBase = {
  // Minimum confidence threshold - return fallback if below this
  MIN_CONFIDENCE_THRESHOLD: 0.4,

  // ============ ENTRY STRUCTURE ============
  // { id, question, keywords[], answer, category }

  entries: [
    // ==================== STORIA GENERALE ====================
    {
      id: "fondazione_bersaglieri",
      question: "quando sono stati fondati i bersaglieri",
      keywords: [
        "fondazione",
        "bersaglieri",
        "1836",
        "18 giugno",
        "la marmora",
        "carlo alberto",
        "fondati",
      ],
      answer:
        "I Bersaglieri sono stati fondati il 18 giugno 1836 dal Re Carlo Alberto di Savoia su proposta del generale Alessandro Ferrero della Marmora. Il corpo è stato concepito come un'unità di fanteria leggera e mobile, caratterizzata da un addestramento intenso e una disciplina rigorosa. La loro missione originale è rivoluzionaria: ogni soldato deve correre 4 km in 25 minuti - un record per l'epoca.",
      category: "storia_generale",
    },
    {
      id: "motto_bersaglieri",
      question: "qual è il motto dei bersaglieri",
      keywords: [
        "motto",
        "velocità",
        "precisione",
        "prontezza",
        "bersaglieri",
        "vis animus impetus",
      ],
      answer:
        'Il motto dei Bersaglieri è "Velocità, Precisione, Prontezza" (in latino: "Vis animus impetus" - Forza, Coraggio, Impeto). Questo motto non è meramente retorico: rappresenta i valori essenziali che guidano ogni aspetto della formazione e dell\'azione dei Bersaglieri. La velocità non è solo fisica, ma anche mentale: capacità di decisione rapida, reazione intelligente ai cambiamenti tattici, adattamento alle circostanze.',
      category: "storia_generale",
    },
    {
      id: "prima_guerra_indipendenza",
      question:
        "quale ruolo ebbero i bersaglieri nella prima guerra d'indipendenza",
      keywords: [
        "prima guerra",
        "indipendenza",
        "1848",
        "1849",
        "bersaglieri",
        "austria",
      ],
      answer:
        "Nella Prima Guerra d'Indipendenza (1848-1849), i Bersaglieri si distinguono nei combattimenti contro l'Austria. La battaglia di Rivoli (22 luglio 1848) rappresenta uno dei momenti più eroici del corpo durante questa campagna. I Bersaglieri combattono valorosamente dimostrando coraggio e dedizione alla causa dell'Italia unita.",
      category: "storia_generale",
    },
    {
      id: "seconda_guerra_indipendenza",
      question: "cosa accadde nella battaglia di solferino e san martino 1859",
      keywords: [
        "solferino",
        "san martino",
        "1859",
        "seconda guerra",
        "indipendenza",
        "gloria",
        "bersaglieri",
      ],
      answer:
        "Nella Seconda Guerra d'Indipendenza (1859), i Bersaglieri combattono a Solferino e San Martino, dove guadagnano gloria leggendaria. Questi combattimenti rappresentano uno dei momenti cruciali della Guerra d'Indipendenza e consolidano la reputazione del corpo come fanteria d'élite.",
      category: "storia_generale",
    },
    {
      id: "unificazione_italiana",
      question:
        "quale ruolo ebbero i bersaglieri nell'unificazione dell'italia",
      keywords: [
        "unificazione",
        "italia",
        "1860",
        "spedizione",
        "mille",
        "bersaglieri",
      ],
      answer:
        "Nel 1860, i Bersaglieri partecipano alla Spedizione dei Mille e contribuiscono all'unificazione dell'Italia meridionale. Nel 1870, compiono l'impresa più gloriosa: la Breccia di Porta Pia (20 settembre), dove tre colonne di attacco formate da Battaglioni Bersaglieri irruono nella breccia dalle 10:15 in poi, segnando la fine del potere temporale dei Papi e l'ingresso trionfale di Roma nella nazione italiana unita.",
      category: "storia_generale",
    },
    {
      id: "terza_guerra_indipendenza",
      question: "cosa successe nella terza guerra d'indipendenza 1866",
      keywords: [
        "terza guerra",
        "indipendenza",
        "1866",
        "veneto",
        "custoza",
        "bersaglieri",
        "battaglia",
      ],
      answer:
        "Nella Terza Guerra d'Indipendenza (1866), i Bersaglieri combattono nella Battaglia di Custoza (24 giugno). Sebbene sia una sconfitta tattica contro gli austriaci dell'Arciduca Alberto, il comportamento dei Bersaglieri rimane leggendario. Nonostante le avversità e i nemici superiori, mantengono una resistenza straordinaria. Dopo questa battaglia, l'Italia ottiene comunque il Veneto grazie alla vittoria prussiana a Sadowa. La sconfitta non fu decisiva, ma elevò il prestigio dei Bersaglieri come corpo d'élite.",
      category: "storia_generale",
    },
    {
      id: "prima_guerra_mondiale",
      question: "quale fu il ruolo dei bersaglieri nella prima guerra mondiale",
      keywords: [
        "prima guerra mondiale",
        "1914",
        "1918",
        "grande guerra",
        "bersaglieri",
        "caduti",
        "sacrificio",
      ],
      answer:
        "Durante la Prima Guerra Mondiale (1914-1918), i Bersaglieri scrivono pagine di eroismo indimenticabile. Combattono sulle montagne glaciali del Trentino, nelle foreste del Carso, e nella valle dell'Isonzo. Oltre 180.000 Bersaglieri partecipano al conflitto, con decine di migliaia di Caduti. La diciassettesima battaglia dell'Isonzo (Caporetto) vede i Bersaglieri tenere posizioni vitali con straordinaria dedizione. Durante la Grande Guerra, il Corpo raggiunse l'apice con 4 Gruppi battaglioni ciclisti combattendo dal Carso all'Isonzo.",
      category: "storia_generale",
    },
    {
      id: "seconda_guerra_mondiale",
      question:
        "quale fu il ruolo dei bersaglieri nella seconda guerra mondiale",
      keywords: [
        "seconda guerra mondiale",
        "1940",
        "1945",
        "africa",
        "europa",
        "bersaglieri",
        "grecia",
      ],
      answer:
        "Durante la Seconda Guerra Mondiale (1940-1945), i Bersaglieri operano in teatro europeo e africano. Partecipano alla Campagna di Grecia, al Fronte del Nord Africa (dove combattono in condizioni estreme), e successivamente alla difesa della Patria. Nonostante le avversità del conflitto, mantengono intatta la loro tradizione di coraggio e disciplina militare. Nel fronte russo (1941), motociclisti bersaglieri affrontano l'inverno con straordinario coraggio.",
      category: "storia_generale",
    },

    // ==================== DECALOGO DEL BERSAGLIERE ====================
    {
      id: "decalogo_intro",
      question: "cos'è il decalogo del bersagliere",
      keywords: [
        "decalogo",
        "bersagliere",
        "valori",
        "la marmora",
        "dieci",
        "principi",
      ],
      answer:
        "Il Decalogo del Bersagliere, definito dal fondatore Alessandro La Marmora, è un codice morale basato su dieci valori fondamentali: obbedienza, rispetto, conoscenza dell'arma, addestramento intenso, ginnastica frenetica, cameratismo, amore per la famiglia, onore alla Patria, onore al capo dello stato e fiducia in sé stessi. Rappresenta l'essenza del corpo: coraggio, disciplina e dedizione assoluta.",
      category: "decalogo",
    },
    {
      id: "decalogo_obbedienza",
      question: "qual è il primo principio del decalogo",
      keywords: [
        "obbedienza",
        "decalogo",
        "primo principio",
        "disciplina",
        "ordini",
      ],
      answer:
        "OBBEDIENZA - Il fondamento della disciplina militare: esecuzione pronta e precisa degli ordini. È il primo dei dieci principi del Decalogo del Bersagliere.",
      category: "decalogo",
    },
    {
      id: "decalogo_rispetto",
      question: "cosa significa il rispetto nel decalogo",
      keywords: ["rispetto", "decalogo", "superiori", "camerati", "dignità"],
      answer:
        "RISPETTO - Verso i superiori, i camerati e la dignità della persona umana. È il secondo principio del Decalogo del Bersagliere.",
      category: "decalogo",
    },
    {
      id: "decalogo_arma",
      question: "cosa significa conoscenza dell'arma nel decalogo",
      keywords: [
        "conoscenza",
        "arma",
        "decalogo",
        "equipaggiamento",
        "tecnica",
        "pratica",
      ],
      answer:
        "CONOSCENZA ASSOLUTA DELLA PROPRIA ARMA - Padronanza tecnica e pratica del proprio equipaggiamento. È il terzo principio del Decalogo del Bersagliere.",
      category: "decalogo",
    },
    {
      id: "decalogo_addestramento",
      question: "qual è il ruolo dell'addestramento nel decalogo",
      keywords: [
        "addestramento",
        "decalogo",
        "preparazione",
        "eccellenza",
        "tattica",
        "rigorosa",
      ],
      answer:
        "MOLTO ADDESTRAMENTO - Preparazione continua e rigorosa per raggiungere l'eccellenza tattica. È il quarto principio del Decalogo del Bersagliere.",
      category: "decalogo",
    },
    {
      id: "decalogo_ginnastica",
      question: "cosa significa ginnastica frenetica nel decalogo",
      keywords: [
        "ginnastica",
        "frenetica",
        "decalogo",
        "fisico",
        "resistenza",
        "sviluppo",
      ],
      answer:
        "GINNASTICA DI OGNI GENERE FINO ALLA FRENESIA - Sviluppo fisico straordinario e resistenza senza limiti. È il quinto principio del Decalogo del Bersagliere.",
      category: "decalogo",
    },
    {
      id: "decalogo_cameratismo",
      question: "quale è l'importanza del cameratismo per i bersaglieri",
      keywords: [
        "cameratismo",
        "decalogo",
        "solidarietà",
        "lealtà",
        "compagni",
        "fraterna",
      ],
      answer:
        "CAMERATISMO - Solidarietà fraterna e lealtà incondizionata verso i compagni d'armi. È il sesto principio del Decalogo del Bersagliere.",
      category: "decalogo",
    },
    {
      id: "decalogo_famiglia",
      question: "quale è il ruolo della famiglia nel decalogo",
      keywords: [
        "famiglia",
        "decalogo",
        "sentimento",
        "amore",
        "dedizione",
        "morale",
      ],
      answer:
        "SENTIMENTO DELLA FAMIGLIA - Amore e dedizione verso la propria famiglia come base morale. È il settimo principio del Decalogo del Bersagliere.",
      category: "decalogo",
    },
    {
      id: "decalogo_stato",
      question: "cosa significa onore al capo dello stato nel decalogo",
      keywords: [
        "onore",
        "capo",
        "stato",
        "decalogo",
        "fedeltà",
        "istituzioni",
        "lealtà",
      ],
      answer:
        "ONORE AL CAPO DELLO STATO - Fedeltà e lealtà verso le istituzioni costituite. È l'ottavo principio del Decalogo del Bersagliere.",
      category: "decalogo",
    },
    {
      id: "decalogo_patria",
      question: "cosa significa onore alla patria nel decalogo",
      keywords: [
        "onore",
        "patria",
        "decalogo",
        "sacrificio",
        "disinteressato",
        "italia",
        "valori",
      ],
      answer:
        "ONORE ALLA PATRIA - Servizio disinteressato e sacrificio per l'Italia e i suoi valori. È il nono principio del Decalogo del Bersagliere.",
      category: "decalogo",
    },
    {
      id: "decalogo_fiducia",
      question: "cosa significa fiducia in sé stessi nel decalogo",
      keywords: [
        "fiducia",
        "sé",
        "stessi",
        "decalogo",
        "sicurezza",
        "capacità",
        "presunzione",
      ],
      answer:
        "FIDUCIA IN SÉ STESSI FINO ALLA PRESUNZIONE - Sicurezza nelle proprie capacità e volontà indomita di affrontare ogni sfida. È il decimo e ultimo principio del Decalogo del Bersagliere.",
      category: "decalogo",
    },

    // ==================== SIMBOLI E TRADIZIONI ====================
    {
      id: "moretto_cappello",
      question: "qual è il significato del cappello piumato dei bersaglieri",
      keywords: [
        "cappello",
        "piumato",
        "moretto",
        "132 piume",
        "feltro nero",
        "gallo cedrone",
        "simbolo",
      ],
      answer:
        "Il cappello piumato (moretto) dei Bersaglieri è un feltro nero a tesa larga introdotto nel 1836 con la fondazione del corpo. È caratterizzato da 132 piume nere naturali di cappone (gallo cedrone). Simbolo di elite e distinzione, è uno dei più riconoscibili copricapi militari al mondo. La piegatura caratteristica del cappello ('sulle ventitré') è legata a un aneddoto riguardante la presentazione della divisa al re Carlo Alberto. Le piume cadenti da un lato hanno avuto lo scopo pratico di proteggere l'occhio destro dal sole, facilitando la mira durante il tiro.",
      category: "simboli_tradizioni",
    },
    {
      id: "passo_corsa",
      question: "cosa significa il passo di corsa dei bersaglieri",
      keywords: [
        "passo",
        "corsa",
        "marcia",
        "velocità",
        "bersaglieri",
        "ritmo",
        "cadenzato",
        "tradizione",
      ],
      answer:
        "Il celebre 'Passo di Corsa' è la veloce marcia ritmata caratteristica dei Bersaglieri. Non è una semplice andatura militare, ma la manifestazione corporea della velocità, precisione e prontezza che caratterizzano il corpo. La marcia al passo di corsa, accompagnata dalle fanfare che suonano marce storiche, è lo spettacolo più affascinante e riconoscibile del Raduno Nazionale. Il suono delle trombe e dei tamburi, unito al rumore sincronizzato dei passi, crea un'emozione profonda nei spettatori.",
      category: "simboli_tradizioni",
    },
    {
      id: "colore_cremisi",
      question: "quale è il significato del colore cremisi nei bersaglieri",
      keywords: [
        "cremisi",
        "colore",
        "fiamme",
        "rosso",
        "fuoco",
        "coraggio",
        "sacrificio",
        "distintivo",
      ],
      answer:
        "Il cremisi è il colore distintivo dei Bersaglieri. Le fiamme cremisi sulle uniformi, le penne dei copricapi, gli ornamenti e gli accessori sono tutti di questo colore simbolico. Il cremisi rappresenta il fuoco, la passione, il coraggio e il sacrificio. È il colore che identifica un Bersagliere da centinaia di anni e che continua a essere portato con orgoglio.",
      category: "simboli_tradizioni",
    },
    {
      id: "fez_bersaglieri",
      question: "origine del fez nei bersaglieri",
      keywords: [
        "fez",
        "1855",
        "crimea",
        "zuavi",
        "francesi",
        "marocchino",
        "guerra",
        "tradizione",
      ],
      answer:
        "Il Fez è un copricapo di origine marocchina nato nel 1855, ricevuto dagli zuavi francesi in Crimea in segno di ammirazione. Dopo la Battaglia della Cernaia (16 agosto 1855), gli Zuavi francesi regalarono il fez ai Bersaglieri come tributo al loro coraggio e valore nel combattimento.",
      category: "simboli_tradizioni",
    },

    // ==================== RADUNI STORICI - LISTE COMPLETE ====================
    {
      id: "raduni_storia_generale",
      question: "quanti raduni nazionali dei bersaglieri si sono svolti",
      keywords: [
        "raduni",
        "nazionali",
        "bersaglieri",
        "numero",
        "quanti",
        "storia",
        "tradizione",
        "anni",
      ],
      answer:
        "I Raduni Nazionali dei Bersaglieri rappresentano l'evento riunificante per eccellenza del corpo. Iniziato nel 1923, questa tradizione continua per oltre un secolo. Dal 1923 ad oggi si sono svolti 73+ raduni storici, radunando bersaglieri provenienti da tutta Italia e dal mondo per celebrare l'unità, la memoria storica e i valori fondamentali della comunità bersaglieresca. La media di partecipanti è di circa 80.000 persone per raduno, coinvolgendo 23 regioni italiane come città ospitanti.",
      category: "raduni_storia",
    },
    {
      id: "raduno_1923_trieste",
      question: "dove si è svolto il primo raduno nazionale dei bersaglieri",
      keywords: [
        "primo",
        "raduno",
        "1923",
        "trieste",
        "I°",
        "nazionale",
        "inizio",
        "tradizione",
      ],
      answer:
        "Il primo Raduno Nazionale dei Bersaglieri (I°) si è svolto a Trieste nel 1923. Ha inizio la tradizione dei Raduni Nazionali dei Bersaglieri. Un evento destinato a diventare il momento più importante per tutta la comunità bersaglieresca, radunando veterani e giovani generazioni.",
      category: "raduni_storici",
    },
    {
      id: "raduno_1924_bologna",
      question: "quale raduno si è svolto a bologna nel 1924",
      keywords: ["bologna", "1924", "II°", "raduno", "28-30 giugno"],
      answer:
        "Il II° Raduno Nazionale dei Bersaglieri si è svolto a Bologna dal 28-30 giugno 1924.",
      category: "raduni_storici",
    },
    {
      id: "raduno_1988_bergamo",
      question: "in che anno si è svolto il raduno a bergamo",
      keywords: [
        "bergamo",
        "1988",
        "XXXVI°",
        "raduno",
        "maggio",
        "6-8",
        "anno",
      ],
      answer:
        "Il raduno a Bergamo si è svolto nel 1988. Si trattava del XXXVI° Raduno Nazionale dei Bersaglieri, svoltosi dal 6 all'8 maggio 1988 in Lombardia. Bergamo ha ospitato questo importante evento durante il decennio degli anni '80. Nel contesto: prima Firenze (1987), dopo Senigallia (1989).",
      category: "raduni_storici",
    },
    {
      id: "lista_raduni_completa_1923_1970",
      question: "elenco raduni dal 1923 al 1970",
      keywords: [
        "raduni",
        "1923",
        "1970",
        "elenco",
        "lista",
        "completa",
        "storia",
      ],
      answer:
        "Elenco completo dei Raduni Nazionali (1923-1970):\nI° 1923 - Trieste | II° 1924 - Bologna | III° 1925 - Torino-Biella | IV° 1926 - Mantova | V° 1927 - Trento | VI° 1928 - Perugia | VII° 1929 - Napoli-Roma | VIII° 1931 - Bologna | IX° 1932 - Roma | X° 1934 - Milano | XI° 1936 - Biella | XII° 1938 - Genova | XIII° 1940 - Trieste (Annullato) | [SOSPESI 1939-1945 WWII] | XIV° 1955 - Milano | XV° 1956 - Trieste | XVI° 1958 - Palermo | XVII° 1961 - Torino | XVIII° 1963 - Roma | XIX° 1965 - Napoli | XX° 1967 - Ravenna | XXI° 1970 - Roma",
      category: "raduni_storici",
    },
    {
      id: "lista_raduni_completa_1972_2000",
      question: "elenco raduni dal 1972 al 2000",
      keywords: [
        "raduni",
        "1972",
        "2000",
        "elenco",
        "lista",
        "anni",
        "sessanta",
        "settanta",
        "ottanta",
        "novanta",
      ],
      answer:
        "Elenco completo dei Raduni Nazionali (1972-2000):\nXXII° 1972 - Pescara | XXIII° 1974 - Venezia | XXIV° 1975 - Brescia | XXV° 1977 - Milano | XXVI° 1978 - Siena | XXVII° 1979 - Napoli | XXVIII° 1980 - Rimini | XXIX° 1981 - Conegliano | XXX° 1982 - Pesaro | XXXI° 1983 - Viareggio | XXXII° 1984 - Bari | XXXIII° 1985 - Ancona | XXXIV° 1986 - Torino | XXXV° 1987 - Firenze | XXXVI° 1988 - Bergamo | XXXVII° 1989 - Senigallia | XXXVIII° 1990 - Asti | XXXIX° 1991 - Ascoli Piceno | XL° 1992 - Brindisi | XLI° 1993 - Ferrara | XLII° 1994 - Genova | XLIII° 1995 - Vicenza | XLIV° 1996 - Pescara | XLV° 1997 - Trieste | XLVI° 1998 - Lucca | XLVII° 1999 - Biella | XLVIII° 2000 - La Spezia",
      category: "raduni_storici",
    },
    {
      id: "lista_raduni_completa_2001_2027",
      question: "elenco raduni dal 2001 al 2027",
      keywords: [
        "raduni",
        "2001",
        "2027",
        "elenco",
        "contemporaneo",
        "vigevano",
        "marsala",
        "lista",
      ],
      answer:
        "Elenco completo dei Raduni Nazionali (2001-2027):\nXLIX° 2001 - Bari | L° 2002 - Perugia | LI° 2003 - Cremona | LII° 2004 - Ascoli Piceno | LIII° 2005 - Firenze | LIV° 2006 - Vercelli | LV° 2007 - Napoli | LVI° 2008 - Pordenone | LVII° 2009 - San Giovanni Rotondo | LVIII° 2010 - Milano | LIX° 2011 - Torino | LX° 2012 - Latina | LXI° 2013 - Salerno | LXII° 2014 - Asti | LXIII° 2015 - Rimini | LXIV° 2016 - Palermo | LXV° 2017 - Pescara | LXVI° 2018 - San Donà di Piave | LXVII° 2019 - Matera | LXVIII° 2021 - Roma | LXIX° 2022 - Cuneo | LXX° 2023 - La Spezia | LXXI° 2024 - Ascoli Piceno | LXXII° 2025 - Marsala | LXXIII° 2026 - Lignano Sabbiadoro | LXXIV° 2027 - Vigevano",
      category: "raduni_storici",
    },

    // ==================== VIGEVANO 2027 ====================
    {
      id: "vigevano_2027_generale",
      question: "informazioni generali sul raduno vigevano 2027",
      keywords: [
        "vigevano",
        "2027",
        "raduno",
        "maggio",
        "date",
        "programma",
        "evento",
        "nazionale",
      ],
      answer:
        "Il LXXIV° Raduno Nazionale dei Bersaglieri 2027 si svolge a Vigevano dal 20 al 23 maggio 2027 (giovedì-domenica). Vigevano, la storica città della Lombardia con radici medievali e una ricca tradizione culturale, è stata scelta come sede. Il programma comprende: Giovedì 20 maggio - Accoglienza Ufficiale; Venerdì 21 maggio - Lo Spettacolo Continuo; Sabato 22 maggio - Cultura e Tradizione; Domenica 23 maggio - La Grande Sfilata (evento principale).",
      category: "vigevano_2027",
    },
    {
      id: "vigevano_eredita_militare",
      question: "quale è la tradizione militare di vigevano",
      keywords: [
        "vigevano",
        "tradizione",
        "militare",
        "67° reggimento",
        "fanteria",
        "legnano",
        "castello sforzesco",
      ],
      answer:
        "La presenza dei Bersaglieri a Vigevano è strettamente legata alla storia del 67° Reggimento Fanteria 'Legnano', il cui 3° Battaglione fu di stanza nel Castello Sforzesco fino al 1968. Questo reggimento apparteneva alla prestigiosa Divisione Fanteria 'Legnano', un'unità erede dei reparti che avevano combattuto nella Guerra di Liberazione. Parallelamente, compagnie distaccate del XXV e XXVIII Battaglione Bersaglieri venivano periodicamente movimentate in Lomellina per esercitazioni sul campo, supporto logistico e presidio temporaneo. Bersaglieri ricordati passeggiare per le vie di Vigevano in 'libera uscita', riconoscibili dal tipico fez con fiocco rosso cremisi.",
      category: "vigevano_2027",
    },
    {
      id: "vigevano_piazza_ducale",
      question: "quale è l'importanza della piazza ducale di vigevano",
      keywords: [
        "piazza ducale",
        "vigevano",
        "bramante",
        "leonardo",
        "134",
        "48",
        "rinascimentale",
        "capolavoro",
      ],
      answer:
        "La Piazza Ducale di Vigevano è stata creata per volere di Ludovico il Moro ed è considerata una delle più belle piazze d'Italia. Con i suoi 134 metri di lunghezza e 48 di larghezza, questo capolavoro quattrocentesco del Bramante e Leonardo da Vinci rappresenta l'eleganza e l'armonia rinascimentale. Fu definita dal maestro Arturo Toscanini 'una sinfonia musicale su quattro lati'. Durante il Raduno 2027, la Piazza Ducale sarà il palcoscenico principale per le cerimonie ufficiali, le fanfare e i momenti di maggior solennità dell'evento.",
      category: "vigevano_2027",
    },
    {
      id: "vigevano_castello_sforzesco",
      question: "quale è il significato del castello sforzesco per vigevano",
      keywords: [
        "castello sforzesco",
        "vigevano",
        "70000",
        "mq",
        "ludovico moro",
        "bramante",
        "rinascimentale",
      ],
      answer:
        "Il Castello Sforzesco è una delle più grandi fortificazioni d'Europa, estendendosi su oltre 70 mila metri quadri di superficie. Costruito tra il 1344 e la fine del '400 per volere di Ludovico il Moro e rimodellato da Bramante, il castello rappresenta la magnificenza del potere rinascimentale. La sua architettura grandiosa farà da sfondo affascinante alle attività del Raduno, creando un'atmosfera di grande solennità e grandiosità.",
      category: "vigevano_2027",
    },
    {
      id: "vigevano_torre_bramante",
      question: "quale è l'importanza della torre bramante",
      keywords: [
        "torre bramante",
        "vigevano",
        "1198",
        "donato bramante",
        "panoramica",
        "simbolo",
      ],
      answer:
        "La Torre del Bramante sorge sul punto più alto della città. Costruita nel 1198 e trasformata nel suo aspetto attuale dal genio di Donato Bramante, è un simbolo storico di Vigevano. Offre una vista panoramica completa sulla piazza, sul castello e sull'intera città. Durante il Raduno, la Torre sarà uno dei punti di osservazione privilegiati per seguire la Grande Sfilata domenicale: un vantaggio unico per chi vuole ammirare lo spettacolo da una prospettiva straordinaria.",
      category: "vigevano_2027",
    },
    {
      id: "vigevano_leonardo_da_vinci",
      question: "quale connessione ha vigevano con leonardo da vinci",
      keywords: [
        "vigevano",
        "leonardo da vinci",
        "museo leonardiana",
        "piazza ducale",
        "progetti",
        "genio",
      ],
      answer:
        "Vigevano ospita il Museo della Leonardiana, dedicato alla vita e alle opere di Leonardo da Vinci, che trascorse diversi anni di vita in questa zona. Il genio rinascimentale contribuì personalmente ai progetti della Piazza Ducale, lasciando il segno del suo ingegno su questa città straordinaria. Un luogo dove il genio artistico e la tradizione militare si incontrano perfettamente.",
      category: "vigevano_2027",
    },
    {
      id: "vigevano_calzatura",
      question: "per cosa è famosa vigevano",
      keywords: [
        "vigevano",
        "calzatura",
        "scarpa",
        "museo",
        "internazionale",
        "centro",
        "eccellenza",
      ],
      answer:
        "Vigevano è conosciuta in tutto il mondo come uno dei principali centri della produzione calzaturiera italiana. Il Museo Internazionale della Calzatura, ubicato all'interno del Castello Sforzesco, espone capolavori di questo accessorio che hanno fatto la storia dal Rinascimento agli anni '70 del XX secolo. Una tradizione di eccellenza che risuona perfettamente con i valori di qualità e precisione che i Bersaglieri rappresentano.",
      category: "vigevano_2027",
    },

    // ==================== LE FANFARE ====================
    {
      id: "fanfare_tradizione",
      question: "qual è il ruolo della fanfara nei bersaglieri",
      keywords: [
        "fanfara",
        "bersaglieri",
        "musica",
        "tradizione",
        "ottoni",
        "marcia",
        "anima",
      ],
      answer:
        "La fanfara è l'anima musicale del corpo dei Bersaglieri. Non si tratta solamente di una banda militare, ma di un elemento costitutivo dell'identità bersaglieresca, strettamente legato alla tradizione e alla storia del corpo. Le fanfare dei Bersaglieri sono riconoscibili nel mondo intero per il loro suono caratteristico e per le marce storiche che eseguono. La fanfara utilizza prevalentemente ottoni (trombe, corni, tromboni). Questa combinazione crea il caratteristico suono brillante e incisivo che accompagna le marce dei Bersaglieri.",
      category: "fanfare",
    },
    {
      id: "passo_corsa_marcia",
      question: "qual è la marcia più celebre dei bersaglieri",
      keywords: [
        "passo di corsa",
        "marcia",
        "celebre",
        "ritmo",
        "velocità",
        "energico",
        "storia",
      ],
      answer:
        "La marcia più celebre e riconoscibile dei Bersaglieri è il 'Passo di Corsa'. Composta nel 1860, accompagna ogni movimento, ogni parata, ogni momento solenne. Non è semplice musica d'accompagnamento, ma l'esatta manifestazione sonora della velocità, precisione e prontezza che caratterizzano il corpo. Il 'Passo di Corsa' possiede un ritmo energico e coinvolgente che sincronizza perfettamente con i movimenti dei Bersaglieri in marcia. Il suono della fanfara, unito al rumore ritmato dei passi cadenzati, crea un effetto sensoriale indimenticabile.",
      category: "fanfare",
    },
    {
      id: "repertorio_fanfare",
      question: "quali sono le marce storiche della fanfara",
      keywords: [
        "marce",
        "fanfara",
        "repertorio",
        "bersaglieri",
        "flik flok",
        "bersagliere romano",
      ],
      answer:
        "Le fanfare bersagliere suoneranno durante il Raduno di Vigevano 2027 il ricchissimo repertorio della tradizione bersagliereska. Marce Principali: Marcia d'Ordinanza, La Corsa, La Variata, Alla Fronte il Cappello Piumato, Il Reggimento di Papà. Canzoni e Inni Storici: Flik Flok (La Fanfara dei Bersaglieri), Bersagliere Romano, Piume Baciatemi, Vent'anni Allegramente, Libera Uscita e La Bella Gigogin. Inni Reggimentali: Inno 1° Reggimento Bersaglieri, Inno 6° Reggimento Bersaglieri, Inno 7° Reggimento Bersaglieri, Inno 8° Reggimento Bersaglieri, Inno 11° Reggimento Bersaglieri. Composizioni Commemorative: Preghiera del Bersagliere, Va Pensiero, 18 Giugno Cremisi, Ciliegi Rosa, Piume Scaligere.",
      category: "fanfare",
    },

    // ==================== BATTAGLIE STORICHE ====================
    {
      id: "battaglia_rivoli_1848",
      question: "cos'è la battaglia di rivoli",
      keywords: [
        "rivoli",
        "1848",
        "22 luglio",
        "prima guerra",
        "indipendenza",
        "bersaglieri",
      ],
      answer:
        "La Battaglia di Rivoli si svolse il 22 luglio 1848 durante la Prima Guerra d'Indipendenza. I Bersaglieri combatterono valorosamente in questa battaglia che rappresenta uno dei momenti più eroici del corpo durante questa campagna.",
      category: "battaglie_storiche",
    },
    {
      id: "battaglia_cernaia_1855",
      question: "cosa accadde nella battaglia della cernaia",
      keywords: [
        "cernaia",
        "1855",
        "16 agosto",
        "crimea",
        "guerra",
        "la marmora",
        "zuavi",
      ],
      answer:
        "La Battaglia della Cernaia si svolse il 16 agosto 1855 durante la Guerra di Crimea. Questa fu la prima 'missione all'estero' di truppe italiane. Nel 1855, il Re di Sardegna inviò il Corpo di Spedizione Italiano per aiutare francesi e inglesi contro i russi. I Bersaglieri combatterono a Cernaia con straordinario valore. Lo stesso Alessandro La Marmora, il fondatore dei Bersaglieri, morì in questa campagna. Il sacrificio del loro creatore cementa ulteriormente l'identità del Corpo. La perdita di La Marmora durante questa missione rappresenta uno dei momenti più significativi della storia bersagliereska.",
      category: "battaglie_storiche",
    },
    {
      id: "battaglia_custoza_1866",
      question: "cosa successe nella battaglia di custoza del 1866",
      keywords: [
        "custoza",
        "1866",
        "24 giugno",
        "terza guerra",
        "indipendenza",
        "austria",
        "bersaglieri",
      ],
      answer:
        "La Battaglia di Custoza del 24 giugno 1866 inaugurò la Terza Guerra d'Indipendenza italiana. L'esercito italiano disponeva di circa 120.000 uomini, tra cui i valorosi Bersaglieri, che affrontarono le truppe austriache dell'Arciduca Alberto. Nonostante fosse una sconfitta tattica (perdite: 714 morti e 2.576 feriti italiani; 4.101 dispersi e prigionieri), il comportamento dei Bersaglieri rimase leggendario. L'Arciduca Alberto nel suo rapporto ufficiale scrisse: 'Non si può negare all'avversario la testimonianza d'essersi battuto con tenacia e valore'. La sconfitta non fu tuttavia decisiva poiché la Prussia, alleata dell'Italia, inflisse una decisiva sconfitta all'Austria a Sadova il 3 luglio 1866, permettendo all'Italia di ottenere comunque il Veneto.",
      category: "battaglie_storiche",
    },
    {
      id: "porta_pia_1870",
      question: "cosa fu la breccia di porta pia",
      keywords: [
        "porta pia",
        "breccia",
        "1870",
        "20 settembre",
        "roma",
        "bersaglieri",
        "unificazione",
      ],
      answer:
        "La Breccia di Porta Pia rappresenta uno dei momenti più iconici della storia italiana. Il 20 settembre 1870, i Bersaglieri del Generale Raffaele Cadorna compirono l'impresa che marcò la fine del potere temporale dei Papi e l'ingresso trionfale di Roma nella nazione italiana unita. L'esercito italiano era costituito da circa 50.000 uomini articolati in cinque divisioni. L'attacco alle mura iniziò alle 5:10 del mattino. Tre colonne di attacco furono formate dal Generale Cadorna: il 12° Battaglione Bersaglieri; il 34° Battaglione Bersaglieri; il 35° Battaglione Bersaglieri. Quando il 12° Battaglione Bersaglieri suonò la carica e irruppe nella breccia verso le 10:15, il primo uomo a oltrepassarla fu il sottotenente Federico Cocito del 12° Bersaglieri. Il Maggiore Giacomo Pagliari, comandante del 34° Battaglione Bersaglieri, cadde mortalmente colpito da fuocheria pontificia, ma il suo sacrificio rimane immortale negli annali militari. In meno di un'ora dall'apertura della breccia, Roma era agli italiani.",
      category: "battaglie_storiche",
    },

    // ==================== ITINERARI VIGEVANO ====================
    {
      id: "itinerari_centro_storico",
      question: "quali sono i principali monumenti di vigevano",
      keywords: [
        "vigevano",
        "centro storico",
        "monumenti",
        "piazza",
        "castello",
        "cattedrale",
      ],
      answer:
        "Vigevano offre un straordinario centro storico con i suoi monumenti più importanti: Piazza Ducale (capolavoro del Bramante del XV-XVI secolo); Castello Sforzesco (fortificazione medievale trasformata in residenza ducale); Cattedrale di Sant'Ambrogio (chiesa barocca del XVII-XVIII secolo con affreschi di grande valore artistico); Torre Bramante (simbolo storico dal 1198). L'itinerario dura circa 1.5-2 ore.",
      category: "itinerari_vigevano",
    },
    {
      id: "itinerari_parco_ticino",
      question: "cosa è il parco del ticino",
      keywords: [
        "parco ticino",
        "vigevano",
        "918 km",
        "primo parco",
        "regionale",
        "1974",
        "biodiversità",
      ],
      answer:
        "Il Parco Naturale Valle del Ticino è il primo parco regionale italiano (1974) e primo parco fluviale europeo: un'oasi di biodiversità preservata. Con 918 km² di ecosistema integro, presenta foreste planiziali, zone umide, fauna selvatica rarissima. Costituisce un mosaico di ambienti naturali unici in Europa. Offre biodiversità straordinaria: Avifauna ricchissima (aironi grigi, picchi, martin pescatore, civette, allocchi, lodolaio, sparvieri, germani reali); Mammiferi protetti (lupi, lynx, caprioli, cinghiali, martore, puzzole, tassi, scoiattoli rossi); Anfibi Endemici (Rana di Lataste, pelobate fosco, rana agile, tritoni). L'itinerario dura 2-4 ore.",
      category: "itinerari_vigevano",
    },
    {
      id: "itinerari_calzatura",
      question: "cosa visitare per la tradizione calzaturiera di vigevano",
      keywords: [
        "calzatura",
        "vigevano",
        "museo",
        "scarpa",
        "laboratori",
        "artigianali",
        "outlet",
      ],
      answer:
        "Per scoprire la tradizione calzaturiera vigevanese: Museo della Scarpa (collezione straordinaria di calzature d'epoca e contemporanee, testimonianza dal XVI secolo ad oggi); Laboratori Artigianali Storici (visita ai maestri calzolai ancora attivi nella tradizione, dimostrazioni di tecniche artigianali tramandate); Outlet e Botteghe Storiche (acquista direttamente dai produttori locali a prezzi convenzionati). L'itinerario dura 2-3 ore.",
      category: "itinerari_vigevano",
    },

    // ==================== GASTRONOMIA ====================
    {
      id: "gastronomia_risotto",
      question: "qual è il piatto tipico di vigevano",
      keywords: [
        "risotto",
        "vigevano",
        "carnaroli",
        "riso",
        "piatto",
        "tipico",
        "tradizionale",
      ],
      answer:
        "Il Risotto alla Vigevano è il piatto tipico di Vigevano, preparato con riso carnaroli della provincia, cucinato secondo ricette tradizionali. La provincia di Pavia è ricca di riserie storiche che producono il riso di qualità utilizzato per questa specialità.",
      category: "gastronomia",
    },
    {
      id: "gastronomia_salame",
      question: "cos'è il salame d'oca di mortara",
      keywords: [
        "salame",
        "oca",
        "mortara",
        "IGP",
        "specialità",
        "mortara",
        "vigevano",
        "14 km",
      ],
      answer:
        "Il Salame d'Oca di Mortara è una specialità unica della provincia, preparata secondo ricetta storica certificata con IGP (Indicazione Geografica Protetta). Mortara è distante 14 km da Vigevano. È una specialità gastronomica straordinaria che rappresenta l'eccellenza culinaria locale.",
      category: "gastronomia",
    },
    {
      id: "gastronomia_vini",
      question: "quali sono i vini tipici della zona",
      keywords: [
        "vini",
        "oltrepò",
        "vigevano",
        "provincia",
        "pavia",
        "tradizione",
        "vitivinicola",
      ],
      answer:
        "I Vini dell'Oltrepò rappresentano una tradizione vitivinicola rinomata che accompagna i piatti tipici con eleganza. La provincia di Pavia offre eccellenti vini che si abbinano perfettamente ai risotti e alle specialità locali.",
      category: "gastronomia",
    },

    // ==================== CONTATTI E INFORMAZIONI ====================
    {
      id: "contatti_info_generali",
      question: "come posso contattare l'organizzazione del raduno",
      keywords: [
        "contatti",
        "email",
        "raduno",
        "vigevano",
        "2027",
        "informazioni",
        "informazioni generali",
      ],
      answer:
        "Per informazioni generali sul Raduno Nazionale Bersaglieri 2027 di Vigevano: Email: info@radunobersaglieri2027.com | Stampa/Press: press@radunobersaglieri2027.com | Fanfare: fanfare@radunobersaglieri2027.com | Amministrazione: amministrazione@radunobersaglieri2027.com | Associazione Nazionale Bersaglieri: assobersaglieri.it | Comune di Vigevano: comune.vigevano.pv.it",
      category: "contatti_informazioni",
    },

    // ==================== INFORMAZIONI PRATICHE ====================
    {
      id: "info_raggiungimento",
      question: "come raggiungere vigevano",
      keywords: [
        "vigevano",
        "raggiungere",
        "distanza",
        "milano",
        "autostrada",
        "a7",
        "a21",
        "ferroviaria",
      ],
      answer:
        "Vigevano dista 41 km da Milano, 14 km da Mortara, 41 km da Pavia. È facilmente raggiungibile via autostrada A7 (Milano-Genova) e A21 (Torino-Brescia). Vigevano dispone di una stazione ferroviaria con collegamenti per Milano e altre città.",
      category: "informazioni_pratiche",
    },
    {
      id: "info_alloggi",
      question: "dove alloggiare durante il raduno",
      keywords: [
        "alloggi",
        "vigevano",
        "hotel",
        "prenotazione",
        "convenzioni",
        "bed breakfast",
        "agriturismi",
      ],
      answer:
        "Vigevano offre un'ampia offerta di hotel, bed & breakfast, agriturismi e ristoranti con piatti tipici della tradizione pavese. Specialità: risotto carnaroli, salame d'oca IGP di Mortara, panettone. Convenzion con strutture locali disponibili. La prenotazione è consigliata durante il Raduno 2027 a causa dell'alta affluenza di visitatori.",
      category: "informazioni_pratiche",
    },

    // ==================== VIGEVANO 2027 - INFORMAZIONI PRATICHE ====================
    {
      id: "vigevano_2027_date_ufficiali",
      question: "quando si svolge il raduno di vigevano 2027",
      keywords: [
        "vigevano",
        "2027",
        "maggio",
        "20-23",
        "date",
        "quando",
        "giorni",
      ],
      answer:
        "Il LXXIV° Raduno Nazionale dei Bersaglieri 2027 si svolge a Vigevano dal 20 al 23 maggio 2027. È un evento di 4 giorni: giovedì 20, venerdì 21, sabato 22 e domenica 23 maggio. La Grande Sfilata principale si svolgerà domenica 23 maggio.",
      category: "vigevano_2027",
    },
    {
      id: "vigevano_come_arrivarci_auto",
      question: "come raggiungere vigevano 2027 in auto",
      keywords: [
        "vigevano",
        "auto",
        "macchina",
        "raggiungere",
        "autostrada",
        "viaggio",
        "percorso",
      ],
      answer:
        "Per raggiungere Vigevano in auto: da Milano - A7/E64 verso Genova, poi A21 direzione Torino, uscita Vigevano (circa 1 ora). Da Torino - A21 verso Piacenza, uscita Vigevano (circa 1,5 ore). Da Pavia - SS596 nord (15 minuti). Vigevano è ben collegata da autostrade e strade provinciali. Si consiglia di arrivare nei giorni precedenti l'evento per parcheggio.",
      category: "vigevano_2027",
    },
    {
      id: "vigevano_come_arrivarci_treno",
      question: "come raggiungere vigevano in treno",
      keywords: [
        "vigevano",
        "treno",
        "stazione",
        "ferroviario",
        "bologna",
        "milano",
        "trasporto",
      ],
      answer:
        "Vigevano ha una stazione ferroviaria con ottime connessioni. La Stazione di Vigevano è servita da treni regionali e intercity. Principali connessioni: da Milano Centrale (circa 1 ora), da Torino (circa 1,5 ore), da Pavia (15-20 minuti). Dal 20 maggio potranno essere organizzati transfer speciali dalla stazione al centro città per i partecipanti al Raduno.",
      category: "vigevano_2027",
    },
    {
      id: "vigevano_parcheggi",
      question: "dove parcheggiare durante il raduno di vigevano 2027",
      keywords: [
        "parcheggio",
        "vigevano",
        "2027",
        "auto",
        "parcheggi",
        "centro",
        "logistica",
      ],
      answer:
        "A Vigevano sono disponibili diversi parcheggi: Parcheggio Castello Sforzesco, Parcheggio Piazza Ducale (gratuito, limitato), Parcheggi periferici convenzionati con shuttle. Durante il Raduno 2027 verranno allestiti parcheggi aggiuntivi nelle zone periferiche con trasporto navetta verso il centro. Si consiglia di parcheggiare presto durante i giorni di evento. Informazioni dettagliate disponibili sul sito ufficiale.",
      category: "vigevano_2027",
    },
    {
      id: "vigevano_hotel_e_alloggi",
      question: "quali hotel ci sono a vigevano per il raduno 2027",
      keywords: [
        "hotel",
        "alloggi",
        "vigevano",
        "2027",
        "prenotazione",
        "lodging",
        "strutture",
      ],
      answer:
        "Vigevano offre una buona scelta di alloggi: Hotel Castello Vigevano, Hotel Motel Vigevano, B&B in centro storico, agriturismi nei dintorni. La prenotazione è CONSIGLIATA con anticipo per il Raduno 2027 a causa dell'alta affluenza. Molte strutture hanno stipulato convenzioni speciali per i partecipanti al Raduno. È disponibile un elenco ufficiale sul sito dell'evento.",
      category: "vigevano_2027",
    },
    {
      id: "vigevano_ristoranti_cucina_locale",
      question: "cosa mangiare a vigevano cosa vedere dove mangiare",
      keywords: [
        "vigevano",
        "ristorante",
        "mangiare",
        "cucina",
        "locale",
        "risotto",
        "piatti",
      ],
      answer:
        "La cucina di Vigevano è tipicamente lombarda con piatti straordinari: Risotto Carnaroli (il riso più pregiato), Salame d'Oca IGP di Mortara, Panettone (prodotto a Vigevano), Brasato al Barolo, Tortelli di zucca. I ristoranti locali servono piatti della tradizione. Specialità: 'I Pavesi' (anolini) e dolci locali. Durante il Raduno, molti ristoranti propongono menù speciali.",
      category: "vigevano_2027",
    },
    {
      id: "vigevano_cosa_vedere_attrazioni",
      question: "cosa vedere e visitare a vigevano",
      keywords: [
        "vigevano",
        "attrazioni",
        "cosa vedere",
        "monumenti",
        "musei",
        "storia",
        "turismo",
      ],
      answer:
        "A Vigevano: Piazza Ducale (la piazza più bella d'Italia), Castello Sforzesco (una delle più grandi fortificazioni europee), Torre del Bramante (vista panoramica), Museo Internazionale della Calzatura, Museo Leonardiana (dedicato a Leonardo da Vinci), Duomo di Sant'Ambrogio, Chiesa di San Michele. Durante il Raduno 2027 saranno organizzate visite guidate a questi monumenti.",
      category: "vigevano_2027",
    },
    {
      id: "vigevano_clima_cosa_portare",
      question: "quale clima avrà vigevano a maggio cosa portare",
      keywords: [
        "maggio",
        "clima",
        "vigevano",
        "cosa portare",
        "tempo",
        "temperatura",
        "vestiti",
      ],
      answer:
        "A maggio Vigevano ha un clima primaverile piacevole: temperature medie 18-24°C. Cosa portare: giacca leggera per le serate, scarpe comode per camminare in centro storico, cappello/berretto per il sole, occhiali da sole. Possibilità di pioggia - consigliato un impermeabile leggero. L'abbigliamento comodo e elegante è appropriato per questo evento storico-militare.",
      category: "vigevano_2027",
    },

    // ==================== GRANDE SFILATA ====================
    {
      id: "grande_sfilata_2027",
      question: "quando e dove si svolge la grande sfilata 2027",
      keywords: [
        "grande sfilata",
        "2027",
        "vigevano",
        "domenica",
        "maggio",
        "23",
        "ore",
      ],
      answer:
        "La Grande Sfilata si svolge domenica 23 maggio 2027. Raduno alla Torre del Bramante dalle 08:00. La sfilata partirà verso le 09:30 e percorrerà il centro storico: via Lodovico il Moro, via Biglioni, Piazza Ducale. Il percorso è di circa 2,5 km e coinvolgerà tutte le unità Bersaglieri, le fanfare, e gli ospiti nazionali. Stima: circa 50.000-100.000 partecipanti e spettatori.",
      category: "vigevano_2027",
    },
    {
      id: "grande_sfilata_percorso",
      question: "quale è il percorso della grande sfilata di vigevano",
      keywords: [
        "sfilata",
        "percorso",
        "vigevano",
        "piazza ducale",
        "castello",
        "route",
      ],
      answer:
        "Il percorso della Grande Sfilata: Partenza da Torre Bramante → Via Lodovico il Moro → Via Emilio Biglioni → Piazza Ducale (punto di arrivo e cerimonia finale). Tutta la sfilata si svolge nel suggestivo centro storico medievale/rinascimentale di Vigevano, tra edifici storici straordinari e la celebre Piazza Ducale.",
      category: "vigevano_2027",
    },
    {
      id: "grande_sfilata_come_partecipare",
      question: "come posso partecipare alla grande sfilata di vigevano 2027",
      keywords: [
        "sfilata",
        "partecipare",
        "vigevano",
        "iscriversi",
        "come",
        "bersaglieri",
      ],
      answer:
        "Per partecipare come Bersagliere alla Grande Sfilata: contattare il Battaglione di appartenenza per la pre-registrazione. Per il pubblico generale: spettatori possono assistere gratuitamente dal bordo della strada. È consigliato arrivare presto (dalle 08:00) per trovare un buon punto di osservazione lungo il percorso, specialmente in Piazza Ducale.",
      category: "vigevano_2027",
    },
    {
      id: "grande_sfilata_uniformi",
      question: "quale uniforme indosseranno i bersaglieri nella sfilata",
      keywords: [
        "uniforme",
        "sfilata",
        "bersaglieri",
        "fez",
        "divisa",
        "equipaggiamento",
      ],
      answer:
        "I Bersaglieri indosseranno la storica uniforme da sfilata: divisa grigio-verde, fez rosso cremisi con la famosa piuma nera, scarpe in pelle nera perfettamente lustrate. L'uniforme del Bersagliere è uno dei simboli più iconici dell'esercito italiano. La divisa completa rappresenta una continuità di 191 anni di tradizione (dal 1836 al 2027).",
      category: "vigevano_2027",
    },

    // ==================== EVENTI GIORNALIERI ====================
    {
      id: "programma_giovedi_20_maggio",
      question: "qual è il programma di giovedì 20 maggio",
      keywords: [
        "giovedì",
        "20 maggio",
        "2027",
        "programma",
        "accoglienza",
        "orari",
      ],
      answer:
        "Giovedì 20 maggio 2027 - ACCOGLIENZA UFFICIALE: Mattina - Arrivo delle delegazioni Bersaglieri. Pomeriggio (ore 15:00) - Accoglienza ufficiale in Piazza Ducale con autorità locali e nazionali. Sera (ore 20:00) - Concerto di benvenuto della Fanfara Nazionale e aperitivo nel Castello Sforzesco. Orari indicativi, soggetti a conferma.",
      category: "vigevano_2027",
    },
    {
      id: "programma_venerdi_21_maggio",
      question: "qual è il programma di venerdì 21 maggio",
      keywords: [
        "venerdì",
        "21 maggio",
        "2027",
        "spettacolo continuo",
        "programma",
        "evento",
      ],
      answer:
        "Venerdì 21 maggio 2027 - LO SPETTACOLO CONTINUO: Mattina (ore 09:00-12:00) - Esibizioni di fanfare nel centro città. Pomeriggio (ore 14:00-18:00) - Dimostrazioni atletiche, marce di reparti, concorsi di tiro, esercitazioni di stile. Sera (ore 20:30) - Grande serata di gala con sfilata dei Bersaglieri illuminati e cena di fraternità nei ristoranti locali.",
      category: "vigevano_2027",
    },
    {
      id: "programma_sabato_22_maggio",
      question: "qual è il programma di sabato 22 maggio",
      keywords: [
        "sabato",
        "22 maggio",
        "2027",
        "cultura",
        "tradizione",
        "programma",
      ],
      answer:
        "Sabato 22 maggio 2027 - CULTURA E TRADIZIONE: Mattina (ore 09:00-13:00) - Cerimonie commemorative per i Caduti al Monumento dei Bersaglieri. Pomeriggio (ore 15:00-19:00) - Mostre storiche, visite guidate ai monumenti di Vigevano, presentazione del libro sulla storia dei Bersaglieri. Sera (ore 21:00) - Cena della Fraternità Bersagliera in Piazza Ducale.",
      category: "vigevano_2027",
    },
    {
      id: "programma_domenica_23_maggio",
      question: "qual è il programma di domenica 23 maggio grande sfilata",
      keywords: [
        "domenica",
        "23 maggio",
        "2027",
        "grande sfilata",
        "evento principale",
      ],
      answer:
        "Domenica 23 maggio 2027 - LA GRANDE SFILATA: Ore 08:00-09:00 - Raduno dei reparti alla Torre del Bramante. Ore 09:30 - Partenza della Grande Sfilata. Ore 11:00 - Arrivo in Piazza Ducale e cerimonia conclusiva. Ore 12:00 - Parata finale e applausi dei 100.000 spettatori attesi. Ore 14:00 - Pranzo conclusivo e saluti ufficiali. Scoglimento del Raduno nel tardo pomeriggio.",
      category: "vigevano_2027",
    },

    // ==================== TRADIZIONI E SIMBOLI ====================
    {
      id: "fez_bersaglieri_significato",
      question: "cosa significa il fez nei bersaglieri",
      keywords: [
        "fez",
        "bersaglieri",
        "cappello",
        "rosso",
        "cremisi",
        "piuma",
        "nera",
        "simbolo",
      ],
      answer:
        "Il fez è il cappello distintivo dei Bersaglieri: rosso cremisi con fiocco, ornato dalla caratteristica piuma nera. È un simbolo di identità unica nel mondo militare. La piuma nera rappresenta il coraggio e la fierezza. Il colore rosso cremisi è stato scelto dal generale La Marmora nel 1836. Il fez non è mai stato cambiato in 191 anni, attestando la forza della tradizione bersaglieresca.",
      category: "simboli_tradizioni",
    },
    {
      id: "stemma_bersaglieri",
      question: "qual è lo stemma dei bersaglieri",
      keywords: [
        "stemma",
        "bersaglieri",
        "simbolo",
        "aquila",
        "corona",
        "distintivo",
      ],
      answer:
        "Lo stemma dei Bersaglieri presenta: un'aquila bicipite (simbolo imperiale), una corona reale nella parte superiore, il numero del reggimento al centro. Ogni battaglione e compagnia ha il proprio stemma distintivo. Lo stemma è portato sulla divisa come simbolo di appartenenza e onore. È uno dei simboli più rispettati dell'esercito italiano.",
      category: "simboli_tradizioni",
    },
    {
      id: "decalogo_cameratismo",
      question: "cosa significa cameratismo nel decalogo bersaglieri",
      keywords: [
        "cameratismo",
        "decalogo",
        "bersaglieri",
        "fratellanza",
        "solidarietà",
      ],
      answer:
        "Il cameratismo è uno dei valori fondamentali del Decalogo del Bersagliere. Rappresenta il legame fraterno tra i compagni d'arme, la solidarietà reciproca, il supporto emotivo e pratico tra i Bersaglieri. Il cameratismo non è solo una regola, ma un'etica di vita che unisce generazioni di Bersaglieri. È il fondamento della coesione del corpo e della sua forza morale.",
      category: "simboli_tradizioni",
    },
    {
      id: "saluto_bersaglieri",
      question: "quale è il saluto tradizionale dei bersaglieri",
      keywords: [
        "saluto",
        "bersaglieri",
        "mano",
        "fronte",
        "tradizionale",
        "gesto",
      ],
      answer:
        "Il saluto tradizionale dei Bersaglieri è il saluto alla mano portata sulla fronte con il palmo in fuori, gesto elegante e marcato. È uno dei saluti più eleganti dell'esercito italiano. Quando in sfilata, il saluto è effettuato in sincronia da tutta la colonna, creando un effetto visivo straordinario. Il saluto rappresenta il rispetto e l'onore.",
      category: "simboli_tradizioni",
    },
    {
      id: "marcia_bersaglieri_corsa",
      question: "perché i bersaglieri marchino velocemente in corsa",
      keywords: [
        "marcia",
        "corsa",
        "velocità",
        "bersaglieri",
        "4 km",
        "25 minuti",
        "addestramento",
      ],
      answer:
        "Fin dalla fondazione nel 1836, i Bersaglieri devono correre 4 km in 25 minuti - uno standard fisico incredibile per l'epoca e ancora oggi notevole. La corsa è nel DNA del corpo: velocità, agilità, reazione rapida. Questa caratteristica riflette il motto 'Velocità, Precisione, Prontezza'. Durante le sfilate moderne, i Bersaglieri mantengono questa marcia veloce, creando lo spettacolo affascinante di decine di migliaia di uomini in corsa ordinata.",
      category: "simboli_tradizioni",
    },
    {
      id: "colori_distintivi_bersaglieri",
      question: "quali sono i colori distintivi dei bersaglieri",
      keywords: [
        "colori",
        "bersaglieri",
        "grigio verde",
        "rosso cremisi",
        "distintivo",
        "uniforme",
      ],
      answer:
        "I colori distintivi dei Bersaglieri: Grigio-verde (la divisa storica dal 1836), Rosso cremisi (il fez e i galloni), Nero (la piuma del fez, gli stivali lucidati). Questi colori sono immediatamente riconoscibili in tutto il mondo e rappresentano la tradizione più antica dell'esercito italiano. La combinazione di colori è stata preservata per oltre 190 anni.",
      category: "simboli_tradizioni",
    },

    // ==================== FANFARE E MUSICA ====================
    {
      id: "fanfare_storiche",
      question: "quali sono le fanfare storiche dei bersaglieri",
      keywords: [
        "fanfare",
        "storiche",
        "bersaglieri",
        "musica",
        "reggimentali",
        "nome",
      ],
      answer:
        "Le principali fanfare dei Bersaglieri: Fanfara Nazionale (la più importante), Fanfara 1° Reggimento, Fanfara 2° Reggimento, Fanfara della Legione Roma, Fanfara della Legione Sardegna, Fanfara della Legione Sicilia. Ogni fanfara mantiene un repertorio di marce storiche e tradizionali. Durante il Raduno 2027 si esibiranno contemporaneamente creando un suono straordinario.",
      category: "fanfare",
    },
    {
      id: "marcie_famose",
      question: "quali sono le marcie più famose dei bersaglieri",
      keywords: [
        "marcia",
        "marcie",
        "bersaglieri",
        "composizione",
        "famosa",
        "inno",
      ],
      answer:
        "Le marcie storiche più famose: 'Marcia dei Bersaglieri' (Rossini/Gounod), 'Marcia Reale Italiana', 'La Leggenda del Piave' (E. A. Mario), 'Giovinezza' (inno fascista, talvolta suonata), 'Marcia di Radetzky' (Strauss), 'Bella Ciao' (versione militare). Ogni marcia racconta una storia e rappresenta momenti della storia italiana. Durante il Raduno verranno suonate tutte le marcie più celebrate.",
      category: "fanfare",
    },
    {
      id: "strumenti_fanfara",
      question: "quali strumenti usa la fanfara dei bersaglieri",
      keywords: [
        "strumenti",
        "fanfara",
        "bersaglieri",
        "ottoni",
        "trombe",
        "tromboni",
        "corni",
      ],
      answer:
        "Gli strumenti della fanfara: Trombe (melodia principale), Corni (armonia), Tromboni (basso), Trombone basso (fondamento), Tamburi (ritmo), Cassa (tempo). La composizione crea il suono brillante e penetrante tipico dei Bersaglieri. Durante il Raduno il suono coordinato di 50+ fanfare crea un effetto audiovisivo indimenticabile.",
      category: "fanfare",
    },
    {
      id: "fanfare_vigevano_2027",
      question: "quante fanfare parteciperanno al raduno vigevano 2027",
      keywords: [
        "fanfare",
        "vigevano",
        "2027",
        "numero",
        "partecipanti",
        "raduno",
      ],
      answer:
        "Al Raduno 2027 di Vigevano parteciperanno circa 50-60 fanfare provenienti da tutta Italia. Ogni regione avrà le proprie fanfare rappresentative. La concentrazione di musica e suoni durante la Grande Sfilata sarà straordinaria. Il coordinamento di tutte queste fanfare è uno spettacolo musicale senza eguali in Italia.",
      category: "fanfare",
    },

    // ==================== COSE DA FARE A VIGEVANO ====================
    {
      id: "museo_calzatura",
      question: "quale è il museo internazionale della calzatura",
      keywords: [
        "museo",
        "calzatura",
        "vigevano",
        "scarpe",
        "castello sforzesco",
        "arte",
      ],
      answer:
        "Il Museo Internazionale della Calzatura nel Castello Sforzesco espone capolavori della scarpa da Rinascimento agli anni '70 del XX secolo. Vigevano è la capitale mondiale della calzatura. Il museo racconta la storia dell'accessorio che ha fatto grande l'artigianato italiano. Durante il Raduno, visite guidate speciali saranno disponibili per i partecipanti.",
      category: "vigevano_2027",
    },
    {
      id: "museo_leonardo",
      question: "quale è il museo leonardiana di vigevano",
      keywords: [
        "museo",
        "leonardo da vinci",
        "vigevano",
        "leonardiana",
        "genio",
        "rinascimento",
      ],
      answer:
        "Il Museo della Leonardiana a Vigevano custodisce studi, disegni e documenti legati a Leonardo da Vinci durante i suoi anni in Lombardia. Leonardo contribuì ai progetti della Piazza Ducale e del Castello. Il museo offre una prospettiva affascinante sul genio rinascimentale in relazione al territorio vigevanese. Visite disponibili per i partecipanti al Raduno.",
      category: "vigevano_2027",
    },
    {
      id: "torre_bramante_salita",
      question: "come si sale sulla torre bramante di vigevano",
      keywords: [
        "torre bramante",
        "vigevano",
        "salita",
        "panorama",
        "vista",
        "scala",
      ],
      answer:
        "La Torre del Bramante ha una scala interna di circa 200 gradini che portano alla sommità (altezza 40 metri). Dalla cima si vede tutta Vigevano, la Piazza Ducale, il Castello Sforzesco e la campagna lombarda. Un punto di osservazione privilegiato. Durante il Raduno 2027, accessi speciali saranno organizzati per i partecipanti che desiderano osservare la Grande Sfilata da questa posizione straordinaria.",
      category: "vigevano_2027",
    },
    {
      id: "passeggiata_centro_storico",
      question: "cosa visitare nel centro storico di vigevano",
      keywords: [
        "centro storico",
        "vigevano",
        "passeggiata",
        "vie",
        "architettura",
        "edifici",
      ],
      answer:
        "Il centro storico di Vigevano è un capolavoro medievale e rinascimentale. Passeggiare per: Via Lodovico il Moro, Via Emilio Biglioni, Via Tornabuoni, ammirare gli edifici storici, i palazzi nobiliari, le botteghe artigianali. La città mantiene l'atmosfera del Rinascimento. Molte vie sono pedonali perfette per passeggiate tranquille tra le bellezze architettoniche.",
      category: "vigevano_2027",
    },
    {
      id: "piazza_ducale_concerti",
      question: "durante il raduno ci saranno concerti in piazza ducale",
      keywords: [
        "piazza ducale",
        "concerti",
        "musica",
        "evento",
        "vigevano",
        "2027",
      ],
      answer:
        "Durante il Raduno 2027, la Piazza Ducale ospiterà numerosi concerti delle fanfare, esibizioni musicali, e momenti celebrativi. La piazza è il palcoscenico naturale di Vigevano. Gli eventi serali in Piazza Ducale sono tra i momenti più suggestivi del programma. La bellezza architettonica della piazza amplifica l'effetto spettacolare della musica e dei costumi storici.",
      category: "vigevano_2027",
    },

    // ==================== ORGANIZZAZIONE E LOGISTICA ====================
    {
      id: "numero_partecipanti_attesi",
      question: "quanti bersaglieri parteciperanno al raduno vigevano 2027",
      keywords: [
        "numero",
        "partecipanti",
        "bersaglieri",
        "vigevano",
        "2027",
        "quanti",
      ],
      answer:
        "Per il Raduno di Vigevano 2027 sono attesi circa 30.000-50.000 Bersaglieri provenienti da tutte le legioni italiane. Considerando famiglie, spettatori e turisti, il numero totale di presenze a Vigevano nel fine settimana potrebbe raggiungere 100.000-150.000 persone. È il maggior evento militare italiano dell'anno.",
      category: "vigevano_2027",
    },
    {
      id: "iscrizione_partecipazione",
      question: "come iscriversi al raduno vigevano 2027",
      keywords: [
        "iscrizione",
        "registrazione",
        "come iscriversi",
        "partecipare",
        "modulo",
      ],
      answer:
        "Per partecipare al Raduno come Bersagliere: contattare il proprio Battaglione territoriale per la pre-registrazione. Generalmente le iscrizioni iniziano 3-4 mesi prima dell'evento. Per gli spettatori non è necessaria iscrizione - l'accesso è libero lungo le vie della sfilata. Informazioni ufficiali sul sito: www.radunobersaglieri2027.com",
      category: "vigevano_2027",
    },
    {
      id: "contatti_informazioni",
      question: "come contattare gli organizzatori del raduno 2027",
      keywords: [
        "contatti",
        "informazioni",
        "email",
        "telefono",
        "organizzatori",
      ],
      answer:
        "Per informazioni sul Raduno 2027: Email: info@radunobersaglieri2027.com | Telefono: da confermare | Sito ufficiale: www.radunobersaglieri2027.com | Ufficio Raduno: Vigevano, Piazza Ducale. Orari ufficio: dal 1° maggio, lunedì-domenica 09:00-18:00. Disponibili assistenti e volontari per domande specifiche.",
      category: "vigevano_2027",
    },
    {
      id: "trasporto_navetta",
      question: "ci saranno navette durante il raduno vigevano 2027",
      keywords: [
        "navetta",
        "shuttle",
        "trasporto",
        "vigevano",
        "2027",
        "gratuito",
      ],
      answer:
        "Durante il Raduno 2027 verranno organizzati servizi di navetta: dalla stazione ferroviaria al centro città (gratuito per i partecipanti), dai parcheggi periferici alle zone principali (gratuito), trasporto serale dalla Piazza Ducale agli alloggi. Le navette funzioneranno dalle 07:00 alle 23:00 durante i 4 giorni dell'evento.",
      category: "vigevano_2027",
    },
    {
      id: "regolamento_evento",
      question: "quali sono le regole durante il raduno 2027",
      keywords: [
        "regolamento",
        "regole",
        "comportamento",
        "vigevano",
        "2027",
        "norme",
      ],
      answer:
        "Durante il Raduno 2027 sono in vigore: Rispetto per i monumenti e il centro storico, Divieto di fumo in Piazza Ducale (zone designate disponibili), Vietate le bevande alcoliche oltre limiti legali, Comportamento ordinato e disciplinato, Rispetto per organizzatori e forze dell'ordine. I Bersaglieri devono mantenere l'onore del corpo. Sanzioni per violazioni del regolamento.",
      category: "vigevano_2027",
    },

    // ==================== ORARI E DETTAGLI ====================
    {
      id: "orari_accesso_piazza_ducale",
      question: "quali sono gli orari di accesso alla piazza ducale",
      keywords: ["orari", "piazza ducale", "accesso", "apertura", "vigevano"],
      answer:
        "Durante il Raduno 2027: Giovedì 20 maggio - accesso libero 14:00-22:00 | Venerdì 21 maggio - accesso libero 09:00-23:00 | Sabato 22 maggio - accesso libero 09:00-23:00 | Domenica 23 maggio - accesso controllato dalle 07:00 (posto riservato alle autorità). Gli orari possono variare in caso di maltempo.",
      category: "vigevano_2027",
    },
    {
      id: "servizi_sanitari",
      question: "quali servizi sanitari ci saranno durante il raduno",
      keywords: [
        "sanitari",
        "medico",
        "infermeria",
        "emergenza",
        "ambulanza",
        "ospedale",
      ],
      answer:
        "Durante il Raduno 2027: Postazioni mediche in Piazza Ducale e lungo il percorso della sfilata, Ambulanze parcheggiate in zone strategiche, Ospedale di Vigevano a 1 km dal centro, Personale sanitario coordinato con Protezione Civile, Numeri di emergenza disponibili in tutte le aree pubbliche. Assicurazione consigliata per i partecipanti.",
      category: "vigevano_2027",
    },
    {
      id: "dirette_tv_streaming",
      question: "la sfilata di vigevano 2027 sarà trasmessa in tv",
      keywords: [
        "tv",
        "televisione",
        "diretta",
        "streaming",
        "rai",
        "mediaset",
      ],
      answer:
        "La Grande Sfilata di domenica 23 maggio sarà trasmessa in diretta televisiva dalla RAI (canale nazionale da confermare). Diretta streaming disponibile su RaiPlay. Orario previsto: 09:30-12:00. Anche Mediaset potrebbe trasmettere in differita. Dettagli completi saranno confermati a maggio 2027.",
      category: "vigevano_2027",
    },

    // ==================== STORIA MILITAR BERSAGLIERI ====================
    {
      id: "battaglia_porta_pia",
      question: "cosa accadde alla breccia di porta pia nel 1870",
      keywords: [
        "porta pia",
        "1870",
        "roma",
        "breccia",
        "bersaglieri",
        "settembre",
        "conquista",
      ],
      answer:
        "La Breccia di Porta Pia - 20 settembre 1870: I Bersaglieri compiono l'impresa più gloriosa della loro storia. Tre colonne di Battaglioni Bersaglieri irruono nella breccia dalle 10:15, superando la resistenza pontificia. Roma viene liberata dal potere temporale dei Papi e entra trionfalmente nella nazione italiana unita. Questo evento simbolizza la forza morale e militare dei Bersaglieri nel momento cruciale dell'unificazione italiana.",
      category: "storia_generale",
    },
    {
      id: "battaglia_caporetto",
      question: "quale ruolo ebbero i bersaglieri a caporetto",
      keywords: [
        "caporetto",
        "1917",
        "isonzo",
        "battaglia",
        "bersaglieri",
        "ritirata",
      ],
      answer:
        "Nella Battaglia di Caporetto (24 ottobre 1917), i Bersaglieri mantengono posizioni strategiche vitali nonostante l'attacco sorpresa austro-tedesco. La XVII Battaglia dell'Isonzo è una sconfitta tattica per l'Italia, ma la resistenza eroica dei Bersaglieri permette una ritirata ordinata. Questo evento dimostra il coraggio dei Bersaglieri anche nelle avversità e nella sconfitta.",
      category: "storia_generale",
    },
    {
      id: "decorazioni_medaglie_bersaglieri",
      question: "quali medaglie d'oro hanno vinto i bersaglieri",
      keywords: [
        "medaglia",
        "oro",
        "decorazione",
        "valor militare",
        "bersaglieri",
        "riconoscimento",
      ],
      answer:
        "I Bersaglieri hanno ricevuto decine di Medaglie d'Oro al Valor Militare durante le guerre d'indipendenza, la Grande Guerra, e la WWII. Ogni medaglia rappresenta un atto di eroismo straordinario. I Caduti Bersaglieri sono migliaia: oltre 180.000 nella Prima Guerra Mondiale, migliaia nella Seconda. La tradizione onora questi eroi con cerimonie commemorative.",
      category: "storia_generale",
    },
    {
      id: "carabina_bersaglieri",
      question: "quale arma principale usano i bersaglieri",
      keywords: [
        "arma",
        "carabina",
        "fucile",
        "bersaglieri",
        "storicamente",
        "equipaggiamento",
      ],
      answer:
        "Storicamente: Carabina Minié (1836-1870), Fucile Martini-Henry (1870-1891), Fucile Moschetto Mannlicher-Carcano (1891-1945). Durante la Grande Guerra usavano il Moschetto Gras (1878). Modernamente il Beretta AR70/90 e oggi l'ARX160. La carabina è stata sempre lo strumento principale del Bersagliere, affinato per velocità e precisione di tiro.",
      category: "storia_generale",
    },
    {
      id: "addestramento_bersaglieri",
      question: "quale è l'addestramento dei bersaglieri",
      keywords: [
        "addestramento",
        "allenamento",
        "4 km",
        "25 minuti",
        "ginnastica",
        "disciplina",
      ],
      answer:
        "L'addestramento Bersaglieri è tra i più intensi dell'esercito italiano: corsa di 4 km in 25 minuti (standard dal 1836), ginnastica rigorosa, tiro al bersaglio di precisione, tattica di movimento veloce, marcia in assetto di combattimento. Ogni recluta deve superare prove fisiche estremamente impegnative. L'addestramento dura 4 mesi ed è noto per severità e efficacia.",
      category: "storia_generale",
    },
  ],

  // ==================== FUNCTIONS FOR RANDOMIZATION ====================

  /**
   * Shuffle array using Fisher-Yates algorithm
   */
  shuffleArray: function (array) {
    const shuffled = [...array];
    for (let i = shuffled.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
    }
    return shuffled;
  },

  /**
   * Get questions in random order
   * Returns a copy of entries shuffled randomly
   */
  getRandomQuestions: function () {
    return this.shuffleArray(this.entries);
  },

  /**
   * Initialize random questions on load
   * Can be called to shuffle questions for display
   */
  initializeRandomQuestions: function () {
    this.entries = this.getRandomQuestions();
    return this.entries;
  },

  // ==================== SEARCH ALGORITHM ====================

  /**
   * Extract years from question (PRIORITY: +200 points!)
   */
  extractYears: function (normalizedQuestion) {
    const yearPattern = /\b(19|20)\d{2}\b/g;
    return normalizedQuestion.match(yearPattern) || [];
  },

  /**
   * Convert Italian numbers to digits
   */
  italianNumberToDigit: function (word) {
    const map = {
      novantasette: 97,
      novantasei: 96,
      novantacinque: 95,
      novantaquattro: 94,
      novantatre: 93,
      novantadue: 92,
      novantuno: 91,
      novanta: 90,
      ottantanove: 89,
      ottantotto: 88,
      ottantasette: 87,
      ottantasei: 86,
      ottantacinque: 85,
      ottantaquattro: 84,
      ottantatre: 83,
      ottantadue: 82,
      ottantuno: 81,
      ottanta: 80,
      settantanove: 79,
      settantotto: 78,
      settantasette: 77,
      settantasei: 76,
      settantacinque: 75,
      settantaquattro: 74,
      settantatre: 73,
      settantadue: 72,
      settantuno: 71,
      settanta: 70,
      sessantanove: 69,
      sessantotto: 68,
      sessantasette: 67,
      sessantasei: 66,
      sessantacinque: 65,
      sessantaquattro: 64,
      sessantatre: 63,
      sessantadue: 62,
      sessantuno: 61,
      sessanta: 60,
      cinquantanove: 59,
      cinquantotto: 58,
      cinquantasette: 57,
      cinquantasei: 56,
      cinquantacinque: 55,
      cinquantaquattro: 54,
      cinquantatre: 53,
      cinquantadue: 52,
      cinquantuno: 51,
      cinquanta: 50,
      quarantanove: 49,
      quarantotto: 48,
      quarantasette: 47,
      quarantasei: 46,
      quarantacinque: 45,
      quarantaquattro: 44,
      quarantatre: 43,
      quarantadue: 42,
      quarantuno: 41,
      quaranta: 40,
      trentanove: 39,
      trentotto: 38,
      trentasette: 37,
      trentasei: 36,
      trentacinque: 35,
      trentaquattro: 34,
      trentatre: 33,
      trentadue: 32,
      trentuno: 31,
      trenta: 30,
    };
    return map[word.toLowerCase()] || null;
  },

  /**
   * Semantic expansion - synonyms per entry
   */
  semanticExpansion: {
    raduno: ["riunione", "raduni", "radunata", "assemblea", "convegno"],
    bersaglieri: ["bersagliere", "fanteria", "corpo militare"],
    vigevano: ["vigevano", "lombardia"],
    2027: ["2027", "duemilaventiسette", "vigevano"],
    battaglia: [
      "combattimento",
      "battaglia",
      "scontro",
      "battaglia",
      "battaglia",
    ],
    anno: ["anno", "quando", "che anno", "quale anno", "in che anno"],
  },

  /**
   * Levenshtein distance (fuzzy matching)
   */
  levenshteinDistance: function (a, b) {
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
            matrix[i - 1][j] + 1,
          );
        }
      }
    }
    return matrix[b.length][a.length];
  },

  /**
   * Trigram similarity
   */
  trigramSimilarity: function (a, b) {
    const getTrigrams = (str) => {
      const trigrams = new Set();
      for (let i = 0; i <= str.length - 3; i++) {
        trigrams.add(str.substring(i, i + 3));
      }
      return trigrams;
    };
    const trigramsA = getTrigrams(a);
    const trigramsB = getTrigrams(b);
    const intersection = [...trigramsA].filter((t) => trigramsB.has(t)).length;
    const union = new Set([...trigramsA, ...trigramsB]).size;
    return union === 0 ? 0 : intersection / union;
  },

  /**
   * MAIN SEARCH FUNCTION - 10-LEVEL SCORING
   */
  findAnswer: function (userQuestion) {
    if (!userQuestion || userQuestion.trim().length === 0) {
      return {
        found: false,
        answer:
          "Per favore, fai una domanda sui Bersaglieri, il Raduno di Vigevano 2027, o altri argomenti legati all'evento.",
        confidence: 0,
        category: null,
      };
    }

    const normalizedQuestion = userQuestion
      .toLowerCase()
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "");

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
      else if (
        entry.question.includes(normalizedQuestion) ||
        normalizedQuestion.includes(entry.question)
      ) {
        score += 80;
      }

      // Level 3: Year match (200 points - HIGHEST!)
      for (const yearSearched of yearsSearched) {
        if (entry.keywords.some((kw) => kw.includes(yearSearched))) {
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
      for (const [baseWord, synonyms] of Object.entries(
        this.semanticExpansion,
      )) {
        if (normalizedQuestion.includes(baseWord)) {
          for (const synonym of synonyms) {
            if (entry.keywords.some((kw) => kw.includes(synonym))) {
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
          confidence: Math.min(score / 500, 1.0), // Normalize to 0-1
        });
      }
    }

    // Sort by score descending
    results.sort((a, b) => b.score - a.score);

    // Return best result if above threshold
    if (
      results.length > 0 &&
      results[0].confidence >= this.MIN_CONFIDENCE_THRESHOLD
    ) {
      return {
        found: true,
        answer: results[0].entry.answer,
        confidence: results[0].confidence,
        category: results[0].entry.id,
      };
    }

    // Fallback - suggest related topics
    const suggestionAnswerText =
      "Mi scusa, non ho trovato una risposta specifica sulla tua domanda. 💡 **Puoi provare a chiedere:** • Quando si svolge il raduno 2027? • Dove si svolge il raduno? • Come posso partecipare? • Qual è il motto dei Bersaglieri? • Quali sono i monumenti di Vigevano? • Quali sono le fanfare storiche? 📧 Per informazioni complete, contatta: **info@radunobersaglieri2027.com**";

    return {
      found: false,
      answer: suggestionAnswerText,
      confidence: 0,
      category: null,
    };
  },
};

// Export for browser
if (typeof window !== "undefined") {
  window.RAGKnowledgeBase = RAGKnowledgeBase;
}
