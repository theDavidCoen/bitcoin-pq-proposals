/* Italiano. CC0 1.0. Le stringhe possono contenere HTML inline semplice (<b>, <i>, <em>). */
window.PQ_I18N = window.PQ_I18N || {};
window.PQ_I18N['it'] = {
  meta: {
    title: 'Proposte di aggiornamento post-quantistico di Bitcoin: guida interattiva',
    description: 'Una guida neutrale e interattiva alle proposte di dicembre 2026 per un aggiornamento crittografico post-quantistico di Bitcoin.'
  },
  ui: {
    skip: 'Vai al contenuto',
    brand: 'Proposte PQ per Bitcoin',
    language: 'Lingua',
    theme: 'Attiva o disattiva il tema scuro',
    print: 'Stampa o salva come PDF',
    sections: 'Sezioni',
    footer: 'Guida aggiornata di continuo · ultimo aggiornamento {date} · non è consulenza finanziaria',
    license: 'Pubblico dominio (CC0 1.0)',
    source: 'Codice su GitHub',
    toc: {
      overview: 'Panoramica', why: 'Perché aggiornare', delving: 'Il design di Delving', shrincs: 'Firme SHRINCS',
      tripwire: 'Curve e Tripwire', feedback: 'Reazioni della comunità', alternatives: 'Alternative',
      compare: 'Confronto', you: 'Cosa cambia per te', glossary: 'Glossario e fonti'
    }
  },
  sigNames: { shrincs: 'SHRINCS (basata su hash)', p521: 'P-521 (curva ellittica)', secp: 'secp256k1 (curva ellittica)' },
  legend: { label: 'Codice colori', pqc: 'Basato su hash (SHRINCS)', ecc: 'Curva ellittica', trip: 'Tripwire o disattivazione', out: 'Struttura dell\'output' },

  overview: {
    pill: 'Guida viva · aggiornata il {date}',
    title: 'L\'aggiornamento post-quantistico di Bitcoin: <em>le proposte sul tavolo</em>',
    lead: 'Una guida neutrale e interattiva per utenti Bitcoin curiosi della tecnica. Cosa viene proposto, dove i progetti concordano, dove divergono e cosa è ancora in discussione.',
    status: '<b>Lo stato in una riga:</b> tutto ciò che trovi qui è una <b>proposta o una bozza</b>. Nulla è attivo, nulla è stato integrato in Bitcoin Core e nessuna proposta di dicembre congela monete esistenti. Le bozze dei BIP di consenso del gruppo principale sono attese per <b>fine gennaio 2027</b>.',
    timelineTitle: 'Com\'è andato dicembre 2026',
    timelineCap: 'Clicca su un evento per i dettagli. Le date sono quelle di pubblicazione su Delving Bitcoin, GitHub e hashcover.org.',
    timeline: {
      dec3: { title: 'Dichiarazione congiunta.', text: 'Nove sviluppatori mettono le firme post-quantistiche al primo posto.', more: 'Antoine Poinsot, Cory Fields, Greg Sanders, Jonas Nick, Matt Corallo, Michael Ford, Murch, Pieter Wuille e Tim Ruffing, a titolo personale, puntano a bozze di proposte entro fine gennaio 2027.' },
      dec7: { title: '"Design for a Bitcoin cryptography upgrade".', text: 'Pubblicato su Delving Bitcoin per un gruppo di dieci.', more: 'Un nuovo output in stile P2MR con SHRINCS come base permanente, la curva ellittica opzionale P-521, leaf version separate e un Tripwire obbligatorio. Il motivo dichiarato sono presunti progressi, non pubblicati, contro la matematica delle curve ellittiche, non i computer quantistici.' },
      dec8: { title: 'Oltre 200 risposte.', text: 'Critiche all\'esclusione di secp256k1, al Tripwire obbligatorio e alla modalità stateful di SHRINCS.', more: 'Dopo le obiezioni di James O\'Beirne e altri, secp256k1 è stato reintrodotto come firma aggiuntiva nelle opzioni ibride. Un percorso solo secp256k1 resta escluso.' },
      dec9: { title: 'LNP/BP "Simply Modernized".', text: 'Maxim Orlovsky propone un design minimo con Decaf448 e senza Tripwire.', more: 'Una sola leaf version, un opcode SHRINCS, opcode Schnorr su Decaf448 e tutte le regole attuali di secp256k1.' },
      dec10: { title: 'BIP SHRINCS, Hashcover, piano in due fasi.', text: 'Tre pubblicazioni in un giorno.', more: 'Il BIP della firma SHRINCS è stato aperto come PR #2407 di bitcoin/bips. Hashcover propone solo P2MR più un opcode SHRINCS. Un utente di Delving (pyth) propone di mettere al sicuro ora e attivare le nuove firme solo se serve.' },
      dec11: { title: 'Bozza BIP P2ST e percorso in tre livelli.', text: 'LNP/BP propone un\'alternativa più snella all\'output P2MR del BIP-360; Brandon Black traccia un percorso oltre Hashcover.', more: 'Pay-to-Script-Tree elimina i residui di Taproot (annex, byte di leaf version, control block) e alza i limiti di dimensione quanto basta per SHRINCS. Lo stesso giorno Brandon Black (reardencode) ha proposto tre soft fork indipendenti: prima Hashcover, poi curve di Koblitz più grandi, infine opcode tripwire facoltativi.' },
      dec12: { title: 'Seguiti per Lightning e wallet.', text: 'Canali Lightning ibridi post-quantistici e chiavi SHRINCS da un seed.', more: 'roasbeef ha abbozzato canali che affiancano firme MuSig2 a SHRINCS stateful in ogni percorso di spesa. 21Fruits ha chiesto come derivare chiavi SHRINCS da un seed BIP39, dato che una chiave ripristinata non può ripristinare il proprio contatore.' }
    }
  },

  why: {
    eyebrow: 'Contesto', title: 'Perché aggiornare ora, e cosa è esposto?',
    lead: 'Le firme Bitcoin si basano sulla matematica delle curve ellittiche. Due tipi di minaccia potrebbero indebolirla, con tempi molto diversi.',
    threats: [
      { t: 'Minaccia 1: computer quantistici', p: 'Un computer quantistico grande e tollerante ai guasti, con l\'<b>algoritmo di Shor</b>, potrebbe risalire da una chiave pubblica visibile alla chiave privata. Oggi non risulta pubblicamente che esista una macchina simile.' },
      { t: 'Minaccia 2: matematica classica', p: 'La spinta di dicembre segue <b>presunte debolezze non pubblicate</b> nella matematica delle curve ellittiche, segnalate da laboratori di IA che le definiscono non immediate. secp256k1 resta pubblicamente integra.' }
    ],
    doorTitle: 'La porta a senso unico che protegge le monete',
    priv: 'Chiave privata', privSub: 'un numero segreto', pub: 'Chiave pubblica', pubSub: 'un punto sulla curva',
    easy: 'facile', hard: 'al contrario: oggi impossibile', hardSub: 'possibile se l\'ECC si rompe',
    doorCap: 'Le firme funzionano perché è impossibile risalire dalla chiave pubblica a quella privata. Una rottura della matematica delle curve apre quella porta.',
    checkerTitle: 'Verifica dell\'esposizione',
    checkerLead: 'Scegli un tipo di output per vedere quando la sua chiave pubblica diventa visibile.',
    checkerCap: 'Semplificato. L\'esposizione dipende dal tipo di output e dal fatto che un indirizzo sia stato riutilizzato.',
    levels: { high: 'Chiave pubblica già visibile', medium: 'Visibile solo quando spendi', low: 'Nascosta dietro un hash, con un percorso post-quantistico' },
    types: {
      p2tr: { label: 'Taproot (bc1p…)', text: 'L\'indirizzo contiene già una chiave pubblica modificata. Chiunque può vederla oggi, prima ancora che tu spenda.' },
      reused: { label: 'Indirizzo riutilizzato', text: 'Quando spendi da un indirizzo, la sua chiave pubblica resta sulla blockchain per sempre. Le monete ancora lì sono esposte.' },
      p2pk: { label: 'Pay-to-pubkey delle origini', text: 'Gli output più vecchi (molti del 2009-2010) mettono la chiave pubblica direttamente sulla blockchain.' },
      p2wpkh: { label: 'SegWit (bc1q…), mai speso', text: 'È visibile solo un hash. La chiave compare quando spendi: per qualche minuto nella mempool, poi sulla blockchain.' },
      p2pkh: { label: 'Legacy (1… / 3…), mai speso', text: 'Come SegWit v0: solo un hash finché non spendi. Gli script multisig si comportano allo stesso modo.' },
      p2mr: { label: 'P2MR proposto', text: 'È visibile solo una radice di Merkle. Spendendo riveli un solo script, che può usare una firma basata su hash.' }
    },
    blocksTitle: 'Due mattoni su cui quasi tutti concordano',
    p2mr: { t: 'Output P2MR (BIP-360)', p: '<b>Pay-to-Merkle-Root.</b> Come Taproot, ma senza key path. L\'indirizzo contiene solo un hash di 32 byte di un albero di script. Nessuna chiave pubblica è visibile finché non spendi.' },
    shrincs: { t: 'Firme SHRINCS', p: '<b>Basate su hash.</b> La sicurezza dipende solo da SHA-256, di cui Bitcoin si fida già per mining e indirizzi. Contro gli hash i computer quantistici danno solo un vantaggio modesto.' },
    blocksCap: 'Il disaccordo riguarda cosa affiancare a questi due elementi, non gli elementi in sé.'
  },

  delving: {
    eyebrow: 'Proposta principale', title: '"Design for a Bitcoin cryptography upgrade"',
    lead: 'Pubblicato su Delving Bitcoin il <b>7 dic 2026</b>. Dieci autori: Antoine Poinsot, Pieter Wuille, Matt Corallo, Jonas Nick, Tim Ruffing, Greg Sanders, Cory Fields, Michael Ford, Murch e "Andrew". Obiettivo: bozze di BIP con codice entro fine gennaio 2027.',
    explorerTitle: 'Prova tu: spendi da un output P2MR',
    explorerHint: 'Clicca su una foglia per spendere da lì. Viene rivelata solo quella; le altre restano nascoste dietro gli hash. Cambia modalità e fee rate per vedere il costo.',
    statefulToggle: 'SHRINCS in modalità stateful',
    tripToggle: 'Tripwire scattato',
    feeLabel: 'Fee rate',
    feeUnit: '{n} sat/vB',
    rootLabel: 'Nuovo output SegWit (stile P2MR)',
    rootSub: 'indirizzo = versione witness + <code>radice di Merkle da 32 byte</code>',
    pqcTitle: 'Leaf version PQC', eccTitle: 'Leaf version ECC',
    permanent: 'Permanente', canDisable: 'Disattivabile',
    leaves: { s: 'Solo SHRINCS', sp: 'SHRINCS + P-521', spk: 'SHRINCS + P-521 + secp256k1', p: 'Solo P-521', pk: 'P-521 + secp256k1' },
    noSecpOnly: 'Nessuna opzione solo secp256k1',
    pqcNote: 'Ogni opzione richiede una firma SHRINCS valida. Non viene mai disattivata.',
    eccNote: 'Firme piccole e derivazione delle chiavi stile xpub finché le curve restano sicure.',
    statRevealed: 'Foglia rivelata', statHidden: 'Foglie che restano private', statHiddenSub: '{n} hash fratelli da 32 B',
    statWitness: 'Dimensione del witness', statFee: 'Fee indicativa per questo input', statFeeSub: 'solo firme, chiavi e prova',
    treeCap: 'Un output può contenere foglie di entrambe le versioni. S = SHRINCS, P = P-521, k = secp256k1; gli ibridi richiedono tutte le firme elencate. Dimensioni stimate per un albero a cinque foglie, escluso il resto della transazione.',
    rulesTitle: 'Tre regole che definiscono il design',
    rules: [
      { t: 'Sempre un percorso SHRINCS', p: 'I wallet devono dare a ogni output un percorso di spesa SHRINCS, così le monete restano spendibili se le foglie ECC vengono disattivate.' },
      { t: 'Riveli solo ciò che usi', p: 'Spendendo mostri una foglia e qualche hash breve. Le foglie inutilizzate restano private e non costano nulla on-chain.' },
      { t: 'Tripwire incorporato', p: 'Una regola di consenso disattiva le foglie ECC se un punto di prova P-521 viene mai violato. Vedi la sezione 05.' }
    ],
    whyTaproot: { t: 'Perché non estendere semplicemente Taproot?', p: 'SegWit limita i witness program a 40 byte e una chiave in stile Taproot senza secp256k1 non ci starebbe. Le leaf version separate rendono anche facile definire "disattiva l\'ECC" per foglia invece che per opcode.' },
    changed: { t: 'Cosa è cambiato dopo le critiche', p: 'La prima versione non aveva secp256k1. Dopo le obiezioni è stata aggiunta come firma <b>aggiuntiva</b> negli ibridi. Un percorso solo secp256k1 resta escluso, perché l\'obiettivo è abbandonarla.' }
  },

  shrincs: {
    eyebrow: 'bitcoin/bips PR #2407', title: 'SHRINCS: firme basate su hash per Bitcoin',
    lead: '"Shrunken SPHINCS". Aperta il <b>10 dic 2026</b> da conduition per un gruppo di lavoro: Mike Casey, Ethan Heilman, Mikhail Kudinov, Oleksandr Kurbatov, Boris Nagaev, Jonas Nick e remix7531. Stato: aperta, non ancora revisionata formalmente.',
    keyTitle: 'Una chiave pubblica da 48 byte', keySub: 'costruita solo con SHA-256',
    stateful: { t: 'Modalità stateful', size: 'da 548 B', p: 'Firme piccole, ma il wallet deve ricordare un contatore di quante volte ha firmato. Riusare un valore è pericoloso.' },
    stateless: { t: 'Modalità stateless', size: 'fino a 5.777 B', p: 'Nessun contatore. Sicura dopo il ripristino dal seed o su più dispositivi. Circa dieci volte più grande, quindi fee più alte.' },
    modesCap: 'Entrambe le modalità firmano per la stessa chiave. Il testo più recente del BIP non chiama più la stateful "primaria" e la stateless "fallback".',
    sizesTitle: 'Quanto pesa una firma, e quanto costa?',
    scale: 'Scala del grafico', linear: 'Scala lineare', log: 'Scala logaritmica',
    bars: { secp: 'Schnorr secp256k1 (oggi)', p521: 'Firma P-521', sf: 'SHRINCS stateful (min)', sl: 'SHRINCS stateless (max)', slh: 'NIST SLH-DSA-128s' },
    sizesCap: 'Byte per firma e fee per quei soli byte al fee rate scelto (i byte del witness valgono ¼ di vbyte). SHRINCS firma e verifica come FIPS 205, quindi gli HSM post-quantistici potrebbero supportarla.',
    concernsTitle: 'Domande aperte emerse nella revisione',
    concerns: [
      { t: 'Backup', p: 'Un wallet ripristinato dal seed non può fidarsi del contatore, quindi deve usare firme stateless grandi. Ava Chow ha definito la modalità stateful una penalità per l\'autocustodia.' },
      { t: 'Privacy', p: 'Contatori e chiavi statiche potrebbero permettere di collegare tra loro le spese (bitgould).' },
      { t: 'Niente xpub', p: 'Non esiste una derivazione pubblica stile BIP32, quindi il multisig HD si complica (SomberNight).' },
      { t: 'Più dispositivi', p: 'Due dispositivi che firmano per la stessa chiave rischiano di riusare un contatore. Potrebbe servire una foglia per dispositivo (weikengchen).' },
      { t: 'Uno schema giovane', p: 'Quanta crittoanalisi indipendente ha ricevuto, e qualche HSM lo supporta già? (rijndael)' },
      { t: 'Un\'unica ipotesi', p: 'Tutta la sicurezza dipende solo da SHA-256; una sua rottura colpirebbe tutto insieme (Polyomino).' }
    ],
    concernsCap: 'Dubbi emersi nel thread di Delving, parafrasati. Nessuno è ancora risolto.'
  },

  tripwire: {
    eyebrow: 'I due dibattiti più accesi', title: 'Quale curva? E cos\'è il Tripwire?',
    lead: 'Ogni curva ellittica cade davanti a un grande computer quantistico. Una curva più grande fa solo guadagnare tempo contro gli attacchi classici, ed è per questo che la scelta è controversa.',
    curvesTitle: 'Le curve ellittiche in discussione',
    curves: [
      { t: 'secp256k1', p: 'La curva di Bitcoin oggi. Libreria verificata; alla base di Schnorr, MuSig2 e Lightning.', who: 'Mantenuta da Hashcover e LNP/BP. Solo negli ibridi nel design di Delving.' },
      { t: 'P-521', p: 'La più grande curva prima standard del NIST. Supporto HSM e hardware; la derivazione BIP32 funziona.', who: 'Scelta di Delving. Dubbi: origine NIST, costo di verifica circa 3,6× secp256k1 per byte (stima preliminare, Greg Sanders).' },
      { t: 'Decaf448', p: 'Non NIST, oltre 256 bit, supporta Schnorr per MuSig, FROST e PTLC.', who: 'Scelta di LNP/BP (Maxim Orlovsky).' },
      { t: 'Una Koblitz più grande', p: 'Una parente più grande, "stile secp512k1", della curva attuale.', who: 'Ipotizzata da benthecarman e Hashcover. Sarebbe nuova e non collaudata.' }
    ],
    curvesCap: 'Le curve più grandi resistono più a lungo agli attacchi classici; nessuna resiste a un grande computer quantistico.',
    simTitle: 'Simulatore del Tripwire',
    simLead: 'Segui passo per passo cosa succede se qualcuno dimostra di saper rompere P-521.',
    steps: [
      { t: 'Punto di prova fissato', p: 'Il consenso stabilisce un punto P-521 "nothing-up-my-sleeve". Nessuno ne conosce la chiave privata.' },
      { t: 'Qualcuno firma per quel punto', p: 'Possibile solo se la matematica di P-521 viene risolta, con mezzi quantistici o classici.' },
      { t: 'Foglie ECC disattivate', p: 'Dal blocco successivo le leaf version ECC del nuovo output smettono di funzionare.' },
      { t: 'Uscita via SHRINCS', p: 'Le monete restano spendibili tramite la foglia SHRINCS obbligatoria.' }
    ],
    outputsLabel: 'Monete di esempio',
    utxo: { pqc: 'Moneta P2MR via foglia SHRINCS', ecc: 'Moneta P2MR via foglia solo P-521', legacy: 'Vecchia moneta bc1q / bc1p' },
    live: [
      'Funzionamento normale: tutte le foglie funzionano.',
      'La regola nasce con l\'attivazione del soft fork. Non ci si aspetta che scatti mai.',
      'In un blocco compare una firma valida per il punto NUMS.',
      'Le foglie ECC del nuovo output non sono più valide. Il Tripwire non tocca i vecchi tipi di output.',
      'Il proprietario spende tramite la foglia SHRINCS. Nessuna moneta va persa se il wallet ha seguito le regole.'
    ],
    next: 'Passo successivo', reset: 'Ricomincia',
    simCap: 'Il Tripwire riguarda solo le monete nel nuovo tipo di output. I vecchi output (bc1q, bc1p, legacy) non vengono toccati.',
    notAlarm: '<b>Non è un allarme di sicurezza.</b> Un ladro con un attacco funzionante ruberebbe in silenzio invece di farlo scattare. Pieter Wuille lo descrive come uno strumento di impegno: una futura disattivazione delle foglie ECC è <i>prevista</i> fin dal primo giorno, quindi non si può chiamare confisca. L\'idea risale a Tadge Dryja e al post di Wuille di giugno 2026 "Giving teeth to expected EC disabling".',
    forTitle: 'Gli argomenti a favore',
    for: ['Obbliga ogni wallet a costruire subito un percorso SHRINCS.', 'Evita future liti su "disattivare è un furto?" per questo output.', 'Una versione facoltativa potrebbe essere adottata troppo poco (Wuille).'],
    againstTitle: 'Gli argomenti contro',
    against: ['Nuovo e complesso; troppo vicino al dibattito sul congelamento delle monete (Hashcover, calle).', 'Il consenso non è mai stato usato per impedire script rischiosi (Shinobi).', 'Potrebbe spingere tutti insieme verso witness SHRINCS molto grandi.'],
    middle: 'Vie di mezzo: un Tripwire facoltativo ma attivo di default nei wallet (Salvatore Ingala), oppure un opcode Tripwire facoltativo (benthecarman, Erick Cestari).'
  },

  feedback: {
    eyebrow: 'Thread di Delving, 7-13 dic', title: 'Cosa dice la comunità',
    lead: 'Filtra per argomento e posizione. Le posizioni sono parafrasate da post pubblici e potrebbero essere cambiate nel frattempo.',
    topicLabel: 'Argomento', stanceLabel: 'Posizione',
    topics: { all: 'Tutti gli argomenti', leaf: 'Leaf version', curve: 'P-521 vs secp256k1', trip: 'Tripwire', process: 'Processo e wallet' },
    stances: { all: 'Tutte le posizioni', supports: 'A favore', opposes: 'Contrario', alternative: 'Alternativa' },
    count: '{n} posizioni su {total}',
    cap: '"A favore" e "contrario" si riferiscono a quell\'elemento del design di Delving, non all\'aggiornamento nel suo complesso. I nomi sono quelli usati su Delving Bitcoin.',
    items: {
      wuille_leaf: 'Disattivare le curve ellittiche è molto più semplice da ragionare per foglia che per opcode.',
      ingala_leaf: 'Indicare lo schema di firma, e se vale un Tripwire, con un prefisso nella chiave invece di creare versioni di Script divergenti.',
      conduition: 'CHECKSIGMUX: un byte di prefisso nella leaf version 0xc2 sceglie lo schema di firma o l\'ibrido.',
      moonsettler: 'Riusare CHECKSIG e smistare in base alla lunghezza della chiave pubblica invece di aggiungere opcode.',
      cmd: 'P2MR e SHRINCS vanno bene; ibridi e Tripwire sono superflui e si possono scrivere come script.',
      stewart: 'Mantenere la struttura ad albero di Tapscript e fare l\'hash della chiave SHRINCS per stare nel limite di 40 byte.',
      jkczyz: 'Con foglie ibride ben costruite si può già spendere solo con SHRINCS o solo con secp256k1, a un costo maggiore.',
      obeirne: 'Molti utenti esiterebbero a migrare senza secp256k1. Le sue obiezioni hanno portato alle opzioni ibride con secp256k1.',
      secp_group: 'Consentire secp256k1, almeno come copertura facoltativa. Un ibrido SHRINCS + secp256k1 non è più debole e libsecp256k1 è già verificata.',
      shehzan: 'Una foglia solo secp256k1 permette ai wallet di migrare senza nuovo codice di firma; nessuna rottura di secp256k1 è stata dimostrata.',
      roasbeef: 'Difende P-521 per il supporto di HSM e hardware wallet, segnalando però rischi di bias del nonce e di porting di BIP32.',
      weikeng: 'Sostiene P-521 come curva più recente; avverte che la firma stateful su più dispositivi richiede una foglia per dispositivo.',
      carman_curve: 'Preferisce una curva personalizzata più grande, "stile secp512k1", a una curva NIST.',
      sanders: 'Dai primi numeri, la verifica P-521 costa circa 3,6 volte secp256k1 per byte.',
      wuille_trip: 'Il Tripwire rende la futura disattivazione di P-521 prevista e non confiscatoria; una versione facoltativa verrebbe adottata troppo poco.',
      black: 'Il Tripwire obbligatorio da solo è un motivo per non migrare al nuovo output.',
      shinobi: 'Le regole di consenso non sono mai state usate per impedire agli utenti di creare script insicuri.',
      calle_trip: 'Disattivare è troppo vicino alla confisca; va attenuato il linguaggio sulla disattivazione.',
      carman_trip: 'Opcode separati per ogni schema di firma, più un opcode Tripwire facoltativo.',
      ingala_trip: 'Rendere il Tripwire facoltativo, ma attivo di default nei wallet.',
      linus: 'Ha chiesto una prova a conoscenza zero della presunta rottura; affermazioni d\'emergenza non verificate potrebbero essere un attacco al livello sociale di Bitcoin.',
      posner: 'Un primo soft fork con solo P2MR e SHRINCS; sulle curve si decide dopo.',
      pyth: 'Attivare a inizio 2027 non è serio, visto il lavoro necessario di revisione, implementazione e wallet.',
      chow: 'Dubita che un wallet ripristinato da backup possa usare in sicurezza le firme stateful: la modalità stateful diventa "una penalità per l\'autocustodia".',
      bitgould: 'Chiavi SHRINCS statiche e contatori di firma potrebbero collegare le spese e danneggiare la privacy.',
      maredia_dec: 'Evan e Shehzan Maredia chiedono ancora una foglia solo secp256k1. Pieter Wuille ha risposto che l\'obiettivo è abbandonare secp256k1.',
      zipkin: 'Un inizio ancora più piccolo: un output solo P-521, senza Tripwire né SHRINCS, rinviando il post-quantistico a un fork successivo.',
      gould_shared: 'Una foglia SHRINCS condivisa tra più output potrebbe collegare le spese e danneggiare la privacy.',
      poinsot_cache: 'Ha ipotizzato una cache delle firme per limitare il tempo di validazione delle grandi firme SHRINCS.'
    }
  },

  alternatives: {
    eyebrow: 'Altri design', title: 'Alternative e proposte collegate',
    lead: 'Quasi tutte le alternative mantengono P2MR e SHRINCS, lasciano secp256k1 pienamente utilizzabile ed eliminano il Tripwire. Scegli una scheda.',
    tabs: { hashcover: 'Hashcover', lnpbp: 'LNP/BP', twophase: 'Due fasi', stark: 'STARK', more: 'Altre idee', bips: 'BIP-360 / 361' },
    hashcover: {
      title: 'Hashcover', meta: 'hashcover.org · aggiornato il 10 dic 2026 · contatti indicati: @reardencode (Brandon Black), James O\'Beirne, Jon Atack, Rijndael, @portlandhodl, avg_gary, Giacomo Zucco',
      flow: [['out', 'Output P2MR'], ['+'], ['pqc', 'Opcode di verifica SHRINCS'], ['+'], ['ecc', 'secp256k1 come oggi']],
      blocks: [
        { t: 'Cosa esclude, e perché', cls: 't-trip', items: ['<b>Tripwire:</b> nuovo, con motivazioni poco chiare, e potrebbe essere usato per disattivare secp256k1 sulle monete P2MR.', '<b>P-521:</b> superflua per ora; una curva Koblitz più grande si può studiare in seguito.'] },
        { t: 'Cosa mantiene, e perché', cls: 't-pqc', items: ['<b>secp256k1:</b> utile anche se indebolita, per Lightning, Ark e MuSig2.', '<b>Un solo opcode</b> nello Script che già conosciamo lascia aperte le scelte dei wallet.'] },
        { t: 'Percorso in tre livelli · Brandon Black, Delving, 11 dic', cls: 't-out', items: ['<b>Livello 1</b> · Hashcover: P2MR più un opcode SHRINCS.', '<b>Livello 2</b> · chiavi di Koblitz più grandi (bk383, bk511) come tipi di chiave facoltativi.', '<b>Livello 3</b> · opcode tripwire facoltativi che permettono a uno script di disattivare un tipo di chiave quando è violato pubblicamente.'] }
      ],
      note: 'Il formato dell\'opcode è ancora da definire. Nessun piano di attivazione: sviluppare, testare, poi attendere il consenso della comunità. Presentato come sottoinsieme facoltativo e additivo del design di Delving. Nel percorso in tre livelli ogni livello è un soft fork separato; i livelli 2 e 3 sono facoltativi.'
    },
    lnpbp: {
      title: 'LNP/BP · Maxim Orlovsky', meta: 'Delving Bitcoin, 9 e 11 dic 2026 · vedi anche @lnp_bp su X',
      flow: [['out', 'P2MR, una leaf version'], ['+'], ['pqc', 'Verifica SHRINCS'], ['+'], ['ecc', 'Schnorr su Decaf448'], ['+'], ['ecc', 'Regole secp256k1 invariate']],
      blocks: [
        { t: '"Simply Modernized Bitcoin Cryptography"', cls: 't-ecc', items: ['Nuovo output P2MR con una sola leaf version (0xC0).', 'Nuovo opcode di verifica SHRINCS, più gli opcode DECAF448ADD e DECAF448CHECK.', 'Nessun Tripwire né altri "fili di sicurezza": sono i wallet a decidere cosa è sicuro.'] },
        { t: 'Bozza BIP P2ST (Pay-to-Script-Tree)', cls: 't-out', items: ['Rivale più snello del BIP-360: impegna una radice di Merkle di foglie di script.', 'Elimina l\'annex e il byte di leaf version; un semplice percorso di Merkle sostituisce il control block.', 'Limiti da 10.000 byte, sufficienti per SHRINCS nel caso peggiore. Le regole di Script vanno in un "BIP-LeafScript" a parte.'] }
      ],
      note: 'Decaf448 è scelta come curva non NIST oltre i 256 bit che supporta ancora il multisig Schnorr (MuSig, FROST).'
    },
    twophase: {
      title: 'Approccio in due fasi', meta: 'pyth · Delving Bitcoin · 10 dic 2026',
      flow: [['pqc', 'Fase 1: mettere al sicuro'], ['+'], ['trip', 'Fase 2: soccorso, solo se serve']],
      blocks: [
        { t: 'Fase 1 · Mettere al sicuro', cls: 't-pqc', p: 'Un soft fork aggiunge un output in stile P2MR. Gli utenti vi spostano le monete e continuano a firmare con secp256k1, ma si impegnano anche su una chiave basata su hash e su una chiave a curva più grande, le cui firme non vengono ancora verificate.' },
        { t: 'Fase 2 · Soccorso', cls: 't-trip', p: 'Solo se emergono minacce reali: un secondo soft fork attiva la verifica delle chiavi impegnate, così le monete possono muoversi con i nuovi schemi.' }
      ],
      note: 'Nessuna disattivazione nella fase 1. Shinobi ha obiettato che dividere rischia di introdurre P2MR senza uno schema post-quantistico utilizzabile.'
    },
    stark: {
      title: 'Compressione non interattiva delle transazioni (NTC)', meta: 'Ethan Heilman · 7 apr 2025 · Proposta di ricerca per un nuovo tipo di transazione',
      blocks: [
        { t: 'Aggregazione delle firme', cls: 't-pqc', p: 'Gli utenti firmano in modo indipendente. Per le transazioni nel nuovo formato, il miner sostituisce le singole firme post-quantistiche del blocco con un’unica prova <b>STARK</b> che ne dimostra la validità. I nodi verificano la prova.' },
        { t: 'Un input e due output', cls: 't-out', p: 'Heilman ipotizza 2 byte per il riferimento compresso dell’input e 37 per ogni output, per un totale di <b>2 + 2 × 37 = 76 byte</b>. La stima esclude la prova condivisa e non indica la dimensione virtuale (vB) necessaria per calcolare le commissioni.' },
        { t: 'Costi di propagazione e mining', p: 'Più grandi sono le firme, maggiore è lo spazio che si può risparmiare sulla blockchain. I nodi potrebbero comunque dover trasmettere le transazioni complete. Se generare la prova richiedesse molto tempo, i miner più grandi ne sarebbero avvantaggiati.' },
        { t: 'CoinJoin', p: 'Gli utenti potrebbero riunire i pagamenti in CoinJoin non interattivi prima di inviarli, con un possibile guadagno di privacy se usati insieme a tecniche payjoin come il batching dei pagamenti lato destinatario. Frammentarli in molti CoinJoin separati ridurrebbe questo vantaggio.' }
      ]
    },
    more: {
      title: 'Altre idee nel dibattito', meta: 'Dai thread di Delving e da Bitcoin Optech #435',
      blocks: [
        { t: 'Un opcode per schema', p: 'benthecarman, dettagliato da Erick Cestari: opcode separati per ogni tipo di firma, più un opcode Tripwire facoltativo.' },
        { t: 'Il primo passo più piccolo', p: 'Jesse Posner: un primo soft fork con solo P2MR e SHRINCS; sulle curve si decide dopo.' },
        { t: 'Codifica nel prefisso della chiave', p: 'Salvatore Ingala: indicare lo schema usato da una chiave, e se vale un Tripwire, con un byte di prefisso sulla chiave stessa.' },
        { t: 'CHECKSIGMUX', p: 'Bozza separata dal lavoro su SHRINCS: un solo checksig il cui byte di prefisso sceglie lo schema di firma o l\'ibrido.' },
        { t: 'Canali Lightning ibridi', p: 'roasbeef, 12 dic: ogni output di canale ha una foglia ECC (MuSig2 con P-521 o secp256k1) e una foglia ibrida che aggiunge SHRINCS stateful. Un protocollo di commitment a turni evita di riutilizzare lo stato SHRINCS. Domanda aperta: serve una foglia solo SHRINCS?' },
        { t: 'Chiavi SHRINCS da un seed', p: '21Fruits, 12 dic: non esiste ancora uno standard per derivare chiavi SHRINCS da un seed BIP39. Una chiave ripristinata non ripristina il suo contatore, quindi le firme ripiegano sulla grande forma stateless.' }
      ]
    },
    bips: {
      title: 'Le basi precedenti', meta: 'Repository dei BIP · bozze',
      blocks: [
        { t: 'BIP-360 · P2MR', cls: 't-out', p: 'Hunter Beast, Ethan Heilman, Isabel Foxen Duke. Bozza. Taproot senza key path: la base su cui poggia gran parte dei design di dicembre. Una modifica recente (BIPs #2388) fa eseguire normalmente gli alberi a foglia singola.' },
        { t: 'BIP-361 · Dismissione delle firme legacy', cls: 't-trip', p: 'Jameson Lopp e cinque coautori, feb 2026. Fase A (~3 anni dopo l\'attivazione): stop agli invii verso output vulnerabili; fase B (~2 anni dopo): restrizione delle vecchie spese ECDSA/Schnorr, che congela le monete non migrate. Volutamente coercitivo, contestato, senza calendario di attivazione.' }
      ]
    }
  },

  compare: {
    eyebrow: 'Fianco a fianco', title: 'Le proposte a confronto',
    lead: 'Scegli cosa conta per te per evidenziare i design che hanno quella caratteristica. È un filtro, non una raccomandazione.',
    common: '<b>Punti in comune:</b> un output in stile P2MR che nasconde le chiavi dietro un hash, più una firma basata su hash (SHRINCS) come via d\'uscita post-quantistica.',
    prioTitle: 'Evidenzia i design che…', prioLead: 'Selezionane uno o più.',
    priorities: { keepSecp: 'mantengono secp256k1 così com\'è', noTrip: 'non hanno Tripwire', noImpact: 'non toccano mai le monete esistenti', newCurve: 'aggiungono una curva più grande', pqNow: 'abilitano subito la spesa con SHRINCS', planned: 'pianificano l\'abbandono dell\'ECC' },
    matchOut: 'Corrispondono: {list}.', noMatch: 'Nessun design ha tutte le caratteristiche selezionate.',
    question: 'Domanda',
    cols: { delving: 'Design di Delving (10 sviluppatori)', hashcover: 'Hashcover', lnpbp: 'LNP/BP (Orlovsky)', twophase: 'Due fasi (pyth)', bips: 'BIP-360 + BIP-361' },
    colsShort: { delving: 'Delving', hashcover: 'Hashcover', lnpbp: 'LNP/BP', twophase: 'Due fasi', bips: 'BIP-360/361' },
    rows: { output: 'Nuovo output', pqsig: 'Firma post-quantistica', curve: 'Curva ellittica più grande', secp: 'secp256k1', trip: 'Tripwire o disattivazione forzata', existing: 'Monete esistenti toccate?', philosophy: 'Filosofia', status: 'Stato (14 dic 2026)' },
    cells: {
      output: { delving: 'Stile P2MR, due leaf version (PQC, ECC)', hashcover: 'P2MR', lnpbp: 'P2MR con una leaf version, o la bozza più snella P2ST', twophase: 'P2MR, una leaf version', bips: 'P2MR (BIP-360)' },
      pqsig: { delving: '<b>SHRINCS</b>, obbligatoria in ogni output', hashcover: '<b>SHRINCS</b> via opcode, facoltativa', lnpbp: '<b>SHRINCS</b> via opcode, facoltativa', twophase: '<b>Chiave basata su hash</b> impegnata ora, verificata solo nella fase 2', bips: '<b>Non ancora scelta</b> (il BIP-361 ne richiede una)' },
      curve: { delving: '<b>P-521</b> (NIST)', hashcover: '<b>Nessuna</b> per ora', lnpbp: '<b>Decaf448</b>', twophase: '<b>Una curva più grande</b>, non specificata', bips: '<b>Nessuna</b>' },
      secp: { delving: '<b>Solo come firma aggiuntiva</b> negli ibridi', hashcover: '<b>Mantenuta</b> come oggi', lnpbp: '<b>Mantenuta</b> come oggi', twophase: '<b>Mantenuta</b>, firma principale nella fase 1', bips: '<b>Dismessa</b> dopo ~5 anni' },
      trip: { delving: '<b>Sì</b>: Tripwire NUMS su P-521 obbligatorio; foglie ECC disattivabili in futuro', hashcover: '<b>No</b>', lnpbp: '<b>No</b>', twophase: '<b>No</b>', bips: '<b>Sì</b>: spese legacy bloccate nella fase B' },
      existing: { delving: '<b>No</b>, output facoltativo', hashcover: '<b>No</b>', lnpbp: '<b>No</b>', twophase: '<b>No</b>', bips: '<b>Sì</b>, monete non migrate congelate' },
      philosophy: { delving: 'Migrazione pianificata via dalle curve ellittiche', hashcover: 'La modifica additiva più piccola', lnpbp: 'Modulare; scelgono i wallet', twophase: 'Prepararsi ora, imporre solo se serve', bips: 'Spingere a migrare con una scadenza' },
      status: { delving: 'Design di alto livello; BIP attesi a fine gen 2027. BIP SHRINCS aperto (#2407)', hashcover: 'Sito web; formato dell\'opcode da definire', lnpbp: 'Post sul forum + bozza BIP P2ST', twophase: 'Post sul forum', bips: 'Bozze nel repository dei BIP' }
    },
    cap: 'Verde = mantiene il comportamento attuale o nessun obbligo; rosso = rimuove, limita o obbliga; ambra = nuovo o parziale. Nascondi le colonne con gli interruttori. Sintesi semplificata: i dettagli sono nelle sezioni precedenti.'
  },

  you: {
    eyebrow: 'Per chi detiene bitcoin', title: 'Cosa cambia per te oggi',
    steps: [
      { t: 'Per ora nulla da fare', p: 'Nessuna proposta è definitiva o attiva. Le tue monete funzionano esattamente come prima.' },
      { t: 'Buone abitudini già da ora', p: 'Evita di riutilizzare gli indirizzi. Diffida di chi vende wallet Bitcoin "a prova di quantum" prima che esista una regola.' },
      { t: 'Migra solo più avanti', p: 'Se un soft fork verrà attivato, aspetta il supporto di wallet verificati, poi sposta le monete con calma.' }
    ],
    cap: 'Indicazioni di uso comune, non consulenza finanziaria. Solo il BIP-361 (una bozza separata e contestata) imporrebbe una scadenza.',
    watchTitle: 'Cosa seguire nei prossimi mesi',
    watch: [
      { t: 'Adesso', p: 'Revisione del BIP SHRINCS (#2407) e dibattito su Delving.' },
      { t: 'Fine gen 2027', p: 'Bozze dei BIP di consenso con codice dai dieci autori.' },
      { t: 'Poi', p: 'Revisione, reti di test, lavoro su wallet e hardware.' },
      { t: 'Data sconosciuta', p: 'Attivazione, solo se la comunità è d\'accordo.' }
    ],
    watchCap: 'Nessun gruppo ha proposto un metodo o una data di attivazione.'
  },

  glossary: {
    eyebrow: 'Riferimenti', title: 'Glossario e fonti',
    searchLabel: 'Cerca nel glossario', placeholder: 'es. foglia, NUMS, Grover', none: 'Nessun termine trovato.',
    terms: [
      ['Soft fork', 'Una restrizione retrocompatibile delle regole di consenso. I vecchi nodi continuano a funzionare.'],
      ['P2MR', 'Pay-to-Merkle-Root: un output che impegna solo l\'hash di un albero di script (BIP-360).'],
      ['P2ST', 'Pay-to-Script-Tree: la bozza alternativa, più snella, di LNP/BP a P2MR.'],
      ['Foglia (leaf)', 'Uno script di spesa dentro l\'albero. Viene rivelata solo la foglia che usi.'],
      ['Leaf version', 'Un\'etichetta che dice ai nodi quale insieme di regole si applica a una foglia.'],
      ['SHRINCS', 'Uno schema di firma basato su hash per Bitcoin ("Shrunken SPHINCS"), che si affida solo a SHA-256.'],
      ['STARK', 'Una prova crittografica che permette di verificare un calcolo senza ripeterlo. Nella compressione non interattiva delle transazioni (NTC), il calcolo verifica la validità di molte firme.'],
      ['Stateful / stateless', 'La firma stateful richiede un contatore ma è piccola; quella stateless non ne ha bisogno ma è più grande.'],
      ['Ibrido', 'Una spesa che richiede due o tre tipi di firma diversi insieme.'],
      ['P-521', 'La più grande curva ellittica standard del NIST su campo primo.'],
      ['Decaf448', 'Una costruzione su curva ellittica non NIST, su un campo a 448 bit, adatta a Schnorr.'],
      ['Punto NUMS', '"Nothing up my sleeve": una chiave pubblica costruita in modo che nessuno ne conosca la chiave privata.'],
      ['Tripwire', 'Una regola di consenso che disattiva le foglie ECC se qualcuno firma per il punto NUMS.'],
      ['ECDLP', 'Il problema del logaritmo discreto su curve ellittiche, su cui si basano le firme a curva.'],
      ['CRQC', 'Computer quantistico crittograficamente rilevante: abbastanza grande da rompere l\'ECDLP.'],
      ['Algoritmo di Shor', 'L\'algoritmo quantistico che rompe la crittografia a curve ellittiche e RSA.'],
      ['Algoritmo di Grover', 'Un algoritmo di ricerca quantistico che contro gli hash dà solo un\'accelerazione pari alla radice quadrata.'],
      ['xpub / BIP32', 'Derivare molte chiavi pubbliche da una chiave pubblica estesa; funziona con le curve, non con SHRINCS.'],
      ['HSM', 'Hardware security module: hardware dedicato che custodisce le chiavi e firma.']
    ],
    sourcesTitle: 'Fonti',
    sources: {
      delving: 'Delving Bitcoin: Design for a Bitcoin cryptography upgrade',
      shrincs: 'bitcoin/bips PR #2407: SHRINCS',
      hashcover: 'hashcover.org',
      lnpbpX: 'LNP/BP su X',
      simply: 'Delving Bitcoin: Simply Modernized Bitcoin Cryptography',
      p2st: 'Delving Bitcoin: bozza BIP P2ST',
      twophase: 'Delving Bitcoin: approccio in due fasi',
      stark: 'Ethan Heilman · Some Thoughts on Post Quantum Signatures and Scaling Bitcoin',
      leaftypes: 'Delving Bitcoin: Separate leaf types for ECC and PQC scripts',
      statement: 'Delving Bitcoin: dichiarazione congiunta sulle firme post-quantistiche',
      optech: 'Bitcoin Optech Newsletter #435',
      teeth: 'bitcoindev: Giving teeth to expected EC disabling',
      bip360: 'BIP-360: Pay to Merkle Root',
      bip361: 'BIP-361: Post Quantum Migration and Legacy Signature Sunset',
      threeTier: 'Delving Bitcoin: Hashcover and beyond, a three-tier path',
      lnHybrid: 'Delving Bitcoin: Hybrid Post Quantum Lightning Channels',
      shrincsSeed: 'Delving Bitcoin: Deriving SHRINCS keys from a BIP39 seed phrase'
    },
    logTitle: 'Registro degli aggiornamenti',
    log: [
      { date: '2026-12-11', text: 'Prima edizione: design di Delving (con l\'aggiunta degli ibridi secp256k1), PR SHRINCS #2407, Hashcover, LNP/BP, approccio in due fasi, BIP-360/361.' },
      { date: '2026-12-14', text: 'Percorso in tre livelli di Hashcover (Delving t/3567); canali Lightning ibridi post-quantistici (t/3575); derivazione delle chiavi SHRINCS da seed (t/3583); nuovi commenti su Delving dall\'11 al 13 dic. Stato del design e dei BIP invariato.' },
      { date: '2026-12-14', text: 'Aggiunta la proposta di Ethan Heilman sulla compressione delle transazioni con prove STARK.' }
    ]
  }
};
