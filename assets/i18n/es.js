/* Español. CC0 1.0. Las cadenas pueden contener HTML en línea simple (<b>, <i>, <em>). */
window.PQ_I18N = window.PQ_I18N || {};
window.PQ_I18N['es'] = {
  meta: {
    title: 'Propuestas de actualización poscuántica de Bitcoin: guía interactiva',
    description: 'Una guía neutral e interactiva sobre las propuestas de diciembre de 2026 para una actualización criptográfica poscuántica de Bitcoin.'
  },
  ui: {
    skip: 'Ir al contenido',
    brand: 'Propuestas PQ de Bitcoin',
    language: 'Idioma',
    theme: 'Activar o desactivar el modo oscuro',
    print: 'Imprimir o guardar como PDF',
    sections: 'Secciones',
    footer: 'Guía en continua actualización · actualizada el {date} · no es asesoramiento financiero',
    license: 'Dominio público (CC0 1.0)',
    source: 'Código en GitHub',
    toc: {
      overview: 'Resumen', why: 'Por qué actualizar', delving: 'El diseño de Delving', shrincs: 'Firmas SHRINCS',
      tripwire: 'Curvas y Tripwire', curves: 'Curvas “gordas”', feedback: 'Opiniones de la comunidad', alternatives: 'Alternativas',
      compare: 'Comparación', you: 'Qué significa para ti', glossary: 'Glosario y fuentes'
    }
  },
  sigNames: { shrincs: 'SHRINCS (basada en hash)', p521: 'P-521 (curva elíptica)', secp: 'secp256k1 (curva elíptica)' },
  legend: { label: 'Código de colores', pqc: 'Basado en hash (SHRINCS)', ecc: 'Curva elíptica', trip: 'Tripwire o desactivación', out: 'Estructura del output' },

  overview: {
    pill: 'Guía viva · actualizada el {date}',
    title: 'La actualización poscuántica de Bitcoin: <em>las propuestas sobre la mesa</em>',
    lead: 'Una guía neutral e interactiva para usuarios de Bitcoin con curiosidad técnica. Qué se propone, en qué coinciden los diseños, en qué difieren y qué sigue en debate.',
    status: '<b>El estado en una línea:</b> todo lo que hay aquí es una <b>propuesta o un borrador</b>. Nada está activado, nada se ha integrado en Bitcoin Core y ninguna propuesta de diciembre congela monedas existentes. Los borradores de BIP de consenso del grupo principal están previstos para <b>finales de enero de 2027</b>. El 17 dic el grupo principal revisó su diseño como <b>Waystone</b> y eliminó el Tripwire.',
    timelineTitle: 'Cómo se desarrolló diciembre de 2026',
    timelineCap: 'Haz clic en un evento para ver más detalles. Las fechas son las de publicación en Delving Bitcoin, GitHub y hashcover.org.',
    timeline: {
      dec3: { title: 'Declaración conjunta.', text: 'Nueve desarrolladores ponen las firmas poscuánticas como máxima prioridad.', more: 'Antoine Poinsot, Cory Fields, Greg Sanders, Jonas Nick, Matt Corallo, Michael Ford, Murch, Pieter Wuille y Tim Ruffing, a título personal, apuntan a tener borradores de propuestas a finales de enero de 2027.' },
      dec7: { title: '"Design for a Bitcoin cryptography upgrade".', text: 'Publicado en Delving Bitcoin en nombre de un grupo de diez.', more: 'Un nuevo output de estilo P2MR con SHRINCS como base permanente, la curva elíptica opcional P-521, leaf versions separadas y un Tripwire obligatorio. El motivo declarado son supuestos avances, no publicados, contra las matemáticas de curvas elípticas, no los ordenadores cuánticos.' },
      dec8: { title: 'Más de 200 respuestas.', text: 'Críticas a la exclusión de secp256k1, al Tripwire obligatorio y al modo stateful de SHRINCS.', more: 'Tras las objeciones de James O\'Beirne y otros, secp256k1 se volvió a añadir como firma adicional en las opciones híbridas. Una ruta solo con secp256k1 sigue excluida.' },
      dec9: { title: 'LNP/BP "Simply Modernized".', text: 'Maxim Orlovsky propone un diseño mínimo con Decaf448 y sin Tripwire.', more: 'Una sola leaf version, un opcode SHRINCS, opcodes Schnorr sobre Decaf448 y todas las reglas actuales de secp256k1.' },
      dec10: { title: 'BIP de SHRINCS, Hashcover, plan en dos fases.', text: 'Tres publicaciones en un día.', more: 'El BIP de la firma SHRINCS se abrió como PR #2407 de bitcoin/bips. Hashcover propone solo P2MR más un opcode SHRINCS. Un usuario de Delving (pyth) propone asegurar ahora y activar las nuevas firmas solo si hace falta.' },
      dec11: { title: 'Borrador de BIP P2ST y una ruta en tres niveles.', text: 'LNP/BP propone una alternativa más ligera al output P2MR del BIP-360; Brandon Black traza una ruta más allá de Hashcover.', more: 'Pay-to-Script-Tree elimina restos de Taproot (annex, byte de leaf version, control block) y amplía los límites de tamaño lo suficiente para SHRINCS. El mismo día, Brandon Black (reardencode) propuso tres soft forks independientes: primero Hashcover, luego curvas de Koblitz más grandes y por último opcodes tripwire opcionales.' },
      dec12: { title: 'Seguimientos para Lightning y wallets.', text: 'Canales Lightning híbridos poscuánticos y claves SHRINCS desde una semilla.', more: 'roasbeef esbozó canales que combinan firmas MuSig2 con SHRINCS stateful en cada ruta de gasto. 21Fruits preguntó cómo derivar claves SHRINCS de una semilla BIP39, ya que una clave restaurada no puede restaurar su contador.' },
      dec14: { title: 'Tres ideas nuevas en Delving.', text: 'Una salida con clave protegida, una delegación poscuántica oculta y subcuentas SHRINCS.', more: 'Connoravila1 propuso P2QOP, una salida que combina una clave Schnorr protegida por un secreto con una clave de un solo uso basada en hash, sin Tripwire. moonsettler sugirió comprometer una clave poscuántica dentro de la clave privada EC. Sjors Provoost redactó un borrador de BIP para subcuentas SHRINCS, para que una wallet restaurada pueda seguir firmando en modo stateful.' },
      dec15: { title: 'SHRINCS recibe un número de BIP.', text: 'El borrador de SHRINCS pasa a ser BIP-363.', more: 'El borrador del PR #2407 de bitcoin/bips lleva ahora el número de BIP 363 (estado Draft, asignado el 15 dic 2026). El PR sigue abierto y no se ha fusionado. La misma revisión limita el índice stateful a 32 bits para ajustarlo a la prueba de seguridad y exige que quien firma guarde el contador actualizado antes de firmar.' },
      dec17: { title: 'Waystone.', text: 'Se revisa el diseño principal: un solo tipo de hoja y sin Tripwire.', more: 'Pieter Wuille trasladó la discusión a un nuevo tema en Delving. El nuevo output es P2MR con un solo tipo de hoja; un byte de prefijo en cada clave pública elige P-521, SHRINCS, un híbrido de ambos, o cualquiera de ellos más secp256k1. secp256k1 sola sigue excluida, y una ruta SHRINCS de respaldo ya no es obligatoria. Las primeras respuestas celebran la eliminación del Tripwire; algunos siguen pidiendo una opción solo secp256k1, y unos pocos lamentan perder el Tripwire.' }
    }
  },

  why: {
    eyebrow: 'Contexto', title: '¿Por qué actualizar ahora y qué está expuesto?',
    lead: 'Las firmas de Bitcoin se basan en las matemáticas de curvas elípticas. Dos tipos de amenaza podrían debilitarlas, con plazos muy distintos.',
    threats: [
      { t: 'Amenaza 1: ordenadores cuánticos', p: 'Un ordenador cuántico grande y tolerante a fallos, con el <b>algoritmo de Shor</b>, podría obtener la clave privada a partir de una clave pública visible. Hoy no se conoce públicamente ninguna máquina así.' },
      { t: 'Amenaza 2: matemáticas clásicas', p: 'El impulso de diciembre siguió a <b>supuestas debilidades no publicadas</b> en las matemáticas de curvas elípticas, comunicadas por laboratorios de IA que dicen que no son una amenaza inmediata. secp256k1 sigue intacta públicamente.' }
    ],
    doorTitle: 'La puerta de un solo sentido que protege las monedas',
    priv: 'Clave privada', privSub: 'un número secreto', pub: 'Clave pública', pubSub: 'un punto de la curva',
    easy: 'fácil', hard: 'al revés: hoy inviable', hardSub: 'posible si la ECC se rompe',
    doorCap: 'Las firmas funcionan porque es imposible volver de la clave pública a la privada. Una ruptura de las matemáticas de curvas abriría esa puerta.',
    checkerTitle: 'Comprobador de exposición',
    checkerLead: 'Elige un tipo de output para ver cuándo se hace visible su clave pública.',
    checkerCap: 'Simplificado. La exposición depende del tipo de output y de si una dirección se ha reutilizado.',
    levels: { high: 'Clave pública ya visible', medium: 'Visible solo al gastar', low: 'Oculta tras un hash, con una ruta poscuántica' },
    types: {
      p2tr: { label: 'Taproot (bc1p…)', text: 'La propia dirección contiene una clave pública modificada. Cualquiera puede verla hoy, antes de que gastes.' },
      reused: { label: 'Dirección reutilizada', text: 'Al gastar desde una dirección, su clave pública queda en la cadena para siempre. Las monedas que sigan ahí están expuestas.' },
      p2pk: { label: 'Pay-to-pubkey antiguo', text: 'Los outputs más antiguos (muchos de 2009 y 2010) ponen la clave pública directamente en la cadena.' },
      p2wpkh: { label: 'SegWit (bc1q…), sin gastar', text: 'Solo se ve un hash. La clave aparece al gastar: unos minutos en la mempool y después en la cadena.' },
      p2pkh: { label: 'Legacy (1… / 3…), sin gastar', text: 'Igual que SegWit v0: solo un hash hasta que gastas. Los scripts multisig se comportan igual.' },
      p2mr: { label: 'P2MR propuesto', text: 'Solo se ve una raíz de Merkle. Al gastar revelas un único script, que puede usar una firma basada en hash.' }
    },
    blocksTitle: 'Dos piezas en las que casi todos coinciden',
    p2mr: { t: 'Output P2MR (BIP-360)', p: '<b>Pay-to-Merkle-Root.</b> Como Taproot, pero sin key path. La dirección solo compromete un hash de 32 bytes de un árbol de scripts. Ninguna clave pública es visible hasta que gastas.' },
    shrincs: { t: 'Firmas SHRINCS', p: '<b>Basadas en hash.</b> Su seguridad depende solo de SHA-256, en el que Bitcoin ya confía para la minería y las direcciones. Contra los hashes, los ordenadores cuánticos solo dan una ventaja modesta.' },
    blocksCap: 'El desacuerdo trata sobre qué añadir junto a estas dos piezas, no sobre las piezas en sí.'
  },

  delving: {
    eyebrow: 'Propuesta principal', title: '"Design for a Bitcoin cryptography upgrade", ahora Waystone',
    lead: 'Publicado en Delving Bitcoin el <b>7 dic 2026</b>. Diez autores: Antoine Poinsot, Pieter Wuille, Matt Corallo, Jonas Nick, Tim Ruffing, Greg Sanders, Cory Fields, Michael Ford, Murch y "Andrew". Objetivo: borradores de BIP con código a finales de enero de 2027.',
    explorerTitle: 'Pruébalo: gasta desde un output P2MR (diseño del 7 dic)',
    explorerHint: 'Haz clic en una hoja para gastar a través de ella. Solo se revela esa hoja; las demás siguen ocultas tras hashes. Cambia el modo y la tarifa para ver el coste.',
    statefulToggle: 'SHRINCS en modo stateful',
    tripToggle: 'Tripwire activado',
    feeLabel: 'Tarifa',
    feeUnit: '{n} sat/vB',
    rootLabel: 'Nuevo output SegWit (estilo P2MR)',
    rootSub: 'dirección = versión witness + <code>raíz de Merkle de 32 bytes</code>',
    pqcTitle: 'Leaf version PQC', eccTitle: 'Leaf version ECC',
    permanent: 'Permanente', canDisable: 'Desactivable',
    leaves: { s: 'Solo SHRINCS', sp: 'SHRINCS + P-521', spk: 'SHRINCS + P-521 + secp256k1', p: 'Solo P-521', pk: 'P-521 + secp256k1' },
    noSecpOnly: 'Sin opción solo secp256k1',
    pqcNote: 'Toda opción necesita una firma SHRINCS válida. Nunca se desactiva.',
    eccNote: 'Firmas pequeñas y derivación de claves estilo xpub mientras las curvas sigan siendo seguras.',
    statRevealed: 'Hoja revelada', statHidden: 'Hojas que siguen privadas', statHiddenSub: '{n} hashes hermanos de 32 B',
    statWitness: 'Tamaño del witness', statFee: 'Comisión aproximada de esta entrada', statFeeSub: 'solo firmas, claves y prueba',
    treeCap: 'Un output puede contener hojas de ambas versiones. S = SHRINCS, P = P-521, k = secp256k1; los híbridos exigen todas las firmas indicadas. Tamaños estimados para un árbol de cinco hojas, sin el resto de la transacción.',
    rulesTitle: 'Tres reglas del diseño del 7 dic',
    rules: [
      { t: 'Siempre una ruta SHRINCS (eliminado el 17 dic)', p: 'Los monederos deben dar a cada output una ruta de gasto SHRINCS, para que las monedas sigan siendo gastables si se desactivan las hojas ECC.' },
      { t: 'Revelas solo lo que usas', p: 'Al gastar muestras una hoja y algunos hashes cortos. Las hojas no usadas siguen privadas y no cuestan nada en la cadena.' },
      { t: 'Tripwire incorporado (eliminado el 17 dic)', p: 'Una regla de consenso desactiva las hojas ECC si alguna vez se rompe un punto de prueba P-521. Ver la sección 05.' }
    ],
    whyTaproot: { t: '¿Por qué no ampliar Taproot sin más?', p: 'SegWit limita los witness programs a 40 bytes y una clave de estilo Taproot sin secp256k1 no cabría. Las leaf versions separadas también facilitan definir "desactivar la ECC" por hoja en lugar de por opcode.' },
    changed: { t: 'Qué cambió tras las críticas', p: 'La primera versión no tenía secp256k1. Tras las objeciones se añadió como firma <b>adicional</b> en los híbridos. Una ruta solo con secp256k1 sigue excluida, porque el objetivo es abandonarla. El 17 dic, Waystone eliminó el Tripwire y la ruta SHRINCS obligatoria, y sustituyó las dos leaf versions por un solo tipo de hoja.' },
    waystone: { t: 'Actualización, 17 dic 2026: el diseño pasa a llamarse Waystone', p: 'Pieter Wuille publicó el diseño revisado de los autores en un nuevo tema de Delving, <a href="https://delvingbitcoin.org/t/3789" rel="noopener noreferrer" target="_blank">Waystone</a>: <a href="https://delvingbitcoin.org/t/3789/1" rel="noopener noreferrer" target="_blank">“The most important change is the removal of Tripwire and expected disabling.”</a> (El cambio más importante es la eliminación del Tripwire y de la desactivación esperada.)', items: ['<b>Output:</b> P2MR (BIP-360) con un solo tipo de hoja para los scripts, según las reglas y los opcodes del BIP-342 (Tapscript).', '<b>Tipos de clave:</b> un byte de prefijo en cada clave pública elige P-521 Schnorr (claves de 66 bytes, firmas de 131 bytes), SHRINCS (BIP-363), un híbrido P-521 + SHRINCS, o cualquiera de ellos con una firma secp256k1 adicional.', '<b>secp256k1</b> solo funciona dentro de los híbridos, así que toda dirección bc1z estaría a salvo de una secp256k1 debilitada.', '<b>Sin Tripwire</b> y sin ruta SHRINCS de respaldo obligatoria. Un Tripwire opcional podría volver más adelante como tipo de hoja aparte, o mediante ideas como Miner Lockdown o SCRAM.'], cap: 'El explorador y las tres reglas de abajo muestran el diseño del 7 dic, que se conserva como referencia. La publicación de Waystone no da un calendario.' }
  },

  shrincs: {
    eyebrow: 'BIP-363 · bitcoin/bips PR #2407', title: 'SHRINCS: firmas basadas en hash para Bitcoin',
    lead: '"Shrunken SPHINCS". Abierta el <b>10 dic 2026</b> por conduition para un grupo de trabajo: Mike Casey, Ethan Heilman, Mikhail Kudinov, Oleksandr Kurbatov, Boris Nagaev, Jonas Nick y remix7531. Numerada <b>BIP-363</b> (Draft) el <b>15 dic 2026</b>; el PR sigue abierto y sin fusionar.',
    keyTitle: 'Una clave pública de 48 bytes', keySub: 'construida solo con SHA-256',
    stateful: { t: 'Modo stateful', size: 'desde 548 B', p: 'Firmas pequeñas, pero el monedero debe recordar un contador de cuántas veces ha firmado. Reutilizar un valor es inseguro.' },
    stateless: { t: 'Modo stateless', size: 'hasta 5.777 B', p: 'Sin contador. Seguro tras restaurar una semilla o en varios dispositivos. Unas diez veces más grande, así que más comisión.' },
    modesCap: 'Ambos modos firman para la misma clave. El texto más reciente del BIP ya no llama "principal" al stateful ni "respaldo" al stateless (<a href="https://github.com/bitcoin/bips/pull/2407" rel="noopener noreferrer" target="_blank">PR #2407</a>). La revisión del 15 dic limita el índice stateful a 32 bits para ajustarlo a la prueba de seguridad (firma stateful más grande ahora 4.615 B) y exige guardar el contador actualizado antes de firmar.',
    sizesTitle: '¿Cuánto ocupa una firma y cuánto cuesta?',
    scale: 'Escala del gráfico', linear: 'Escala lineal', log: 'Escala logarítmica',
    bars: { secp: 'Schnorr secp256k1 (hoy)', p521: 'Firma P-521', sf: 'SHRINCS stateful (mín.)', sl: 'SHRINCS stateless (máx.)', slh: 'NIST SLH-DSA-128s' },
    sizesCap: 'Bytes por firma y comisión solo por esos bytes a la tarifa elegida (los bytes del witness cuentan como ¼ de vbyte). SHRINCS firma y verifica como FIPS 205, así que los HSM poscuánticos podrían admitirla.',
    concernsTitle: 'Preguntas abiertas en la revisión',
    concerns: [
      { t: 'Copias de seguridad', p: 'Un monedero restaurado desde la semilla no puede fiarse de su contador, así que debe usar firmas stateless grandes. Ava Chow calificó el modo stateful de penalización a la autocustodia.' },
      { t: 'Privacidad', p: 'Los contadores y las claves estáticas podrían permitir vincular gastos entre sí (bitgould).' },
      { t: 'Sin xpubs', p: 'No hay derivación pública al estilo BIP32, lo que complica el multisig HD (SomberNight).' },
      { t: 'Varios dispositivos', p: 'Dos dispositivos que firman para la misma clave pueden reutilizar un contador. Quizá haga falta una hoja por dispositivo (weikengchen).' },
      { t: 'Un esquema joven', p: '¿Cuánto criptoanálisis independiente ha recibido y lo admite ya algún HSM? (rijndael)' },
      { t: 'Una sola hipótesis', p: 'Toda la seguridad depende solo de SHA-256; una ruptura del hash afectaría a todo a la vez (Polyomino).' }
    ],
    concernsCap: 'Dudas planteadas en el hilo de Delving, parafraseadas. Ninguna está resuelta todavía.'
  },

  tripwire: {
    eyebrow: 'Los dos debates más intensos', title: '¿Qué curva? ¿Y qué es el Tripwire?',
    lead: 'Toda curva elíptica cae ante un ordenador cuántico grande. Una curva más grande solo gana tiempo frente a ataques clásicos, y por eso la elección es polémica.',
    curvesTitle: 'Curvas elípticas en debate',
    curves: [
      { t: 'secp256k1', p: 'La curva actual de Bitcoin. Biblioteca auditada; base de Schnorr, MuSig2 y Lightning.', who: 'La mantienen Hashcover y LNP/BP. Solo en híbridos en el diseño de Delving.' },
      { t: 'P-521', p: 'La mayor curva prima estándar del NIST. Compatible con HSM y hardware; la derivación BIP32 funciona.', who: 'Elección de Delving. Dudas: origen NIST, coste de verificación de unas 3,6× secp256k1 por byte (estimación inicial, Greg Sanders).' },
      { t: 'Decaf448', p: 'No es del NIST, supera los 256 bits y admite Schnorr para MuSig, FROST y PTLC.', who: 'Elección de LNP/BP (Maxim Orlovsky).' },
      { t: 'Una Koblitz más grande', p: 'Una pariente más grande de la curva actual, como secp512k1.', who: 'Sugerida por benthecarman y Hashcover. Sería nueva y sin probar.' }
    ],
    curvesCap: 'Las curvas más grandes resisten más tiempo los ataques clásicos; ninguna resiste un ordenador cuántico grande.',
    simTitle: 'Simulador del Tripwire',
    simLead: 'Recorre paso a paso cómo habría funcionado el Tripwire del diseño del 7 dic si alguien demostrara que puede romper P-521.',
    dropped: '<b>Eliminado del diseño principal el 17 dic.</b> Waystone elimina el Tripwire y la expectativa de que se desactiven las hojas ECC. Los autores dicen que un Tripwire opcional podría volver más adelante como tipo de hoja aparte, o con ideas como Miner Lockdown o SCRAM. El simulador de abajo muestra cómo habría funcionado la versión del 7 dic.',
    steps: [
      { t: 'Punto de prueba fijado', p: 'El consenso fija un punto P-521 "nothing-up-my-sleeve". Nadie conoce su clave privada.' },
      { t: 'Alguien firma por él', p: 'Solo es posible si se resuelven las matemáticas de P-521, por medios cuánticos o clásicos.' },
      { t: 'Hojas ECC desactivadas', p: 'Desde el bloque siguiente, las leaf versions ECC del nuevo output dejan de funcionar.' },
      { t: 'Salida por SHRINCS', p: 'Las monedas siguen siendo gastables mediante su hoja SHRINCS obligatoria.' }
    ],
    outputsLabel: 'Monedas de ejemplo',
    utxo: { pqc: 'Moneda P2MR vía hoja SHRINCS', ecc: 'Moneda P2MR vía hoja solo P-521', legacy: 'Moneda antigua bc1q / bc1p' },
    live: [
      'Funcionamiento normal: todas las hojas funcionan.',
      'La regla nace con la activación del soft fork. No se espera que llegue a dispararse.',
      'Aparece en un bloque una firma válida para el punto NUMS.',
      'Las hojas ECC del nuevo output dejan de ser válidas. El Tripwire no afecta a los tipos de output antiguos.',
      'El propietario gasta mediante la hoja SHRINCS. No se pierde ninguna moneda si el monedero siguió las reglas.'
    ],
    next: 'Siguiente paso', reset: 'Reiniciar',
    simCap: 'El Tripwire solo afecta a las monedas del nuevo tipo de output. Los outputs antiguos (bc1q, bc1p, legacy) no se ven afectados.',
    notAlarm: '<b>No es una alarma de seguridad.</b> Un ladrón con un ataque funcional robaría en silencio en lugar de activarlo. Pieter Wuille lo describe como un mecanismo de compromiso: la futura desactivación de las hojas ECC es <i>esperada</i> desde el primer día, así que no puede llamarse confiscación. La idea viene de Tadge Dryja y del mensaje de Wuille de junio de 2026 "Giving teeth to expected EC disabling".',
    forTitle: 'Argumentos a favor',
    for: ['Obliga a todos los monederos a crear ya una ruta SHRINCS.', 'Evita futuras disputas sobre si "desactivar es robar" en este output.', 'Una versión opcional podría tener muy poca adopción (Wuille).'],
    againstTitle: 'Argumentos en contra',
    against: ['Nuevo y complejo; demasiado cerca del debate sobre congelar monedas (Hashcover, calle).', 'El consenso nunca se ha usado para impedir que la gente cree scripts arriesgados (Shinobi).', 'Podría empujar a todos a la vez hacia witness SHRINCS muy grandes.'],
    middle: 'Posturas intermedias: un Tripwire opcional pero activado por defecto en los monederos (Salvatore Ingala), o un opcode Tripwire opcional (benthecarman, Erick Cestari).'
  },

  feedback: {
    eyebrow: 'Delving y más, 7-18 dic', title: 'Qué dice la comunidad',
    lead: 'Filtra por tema y postura. Las posturas están parafraseadas de publicaciones públicas y pueden haber cambiado. Cada tarjeta enlaza a la publicación que resume.',
    topicLabel: 'Tema', stanceLabel: 'Postura',
    topics: { all: 'Todos los temas', leaf: 'Leaf versions', curve: 'P-521 vs secp256k1', trip: 'Tripwire', process: 'Proceso y monederos' },
    stances: { all: 'Todas las posturas', supports: 'A favor', opposes: 'En contra', alternative: 'Alternativa' },
    count: '{n} de {total} posturas',
    source: 'Fuente',
    cap: '"A favor" y "en contra" se refieren a ese elemento del diseño principal (Waystone desde el 17 dic; en el tema Tripwire, a tener un Tripwire), no a la actualización en su conjunto. Los nombres son los usados en Delving Bitcoin.',
    items: {
      wuille_leaf: 'Desactivar las curvas elípticas es mucho más fácil de razonar por hoja de script que por opcode.',
      ingala_leaf: 'Indicar el esquema de firma, y si aplica un Tripwire, con un prefijo en la clave en lugar de crear versiones de Script divergentes.',
      conduition: 'CHECKSIGMUX: un byte de prefijo en la leaf version 0xc2 elige el esquema de firma o el híbrido.',
      moonsettler: 'Reutilizar CHECKSIG y distinguir por la longitud de la clave pública en vez de añadir opcodes.',
      cmd: 'P2MR y SHRINCS están bien; los híbridos y el Tripwire sobran y se pueden escribir como scripts.',
      stewart: 'Mantener la estructura de árbol de Tapscript y hacer hash de la clave SHRINCS para caber en el límite de 40 bytes.',
      jkczyz: 'Con hojas híbridas bien diseñadas ya se puede gastar solo con SHRINCS o solo con secp256k1, a mayor coste.',
      obeirne: 'Muchos usuarios dudarían en migrar sin secp256k1. Sus objeciones llevaron a las opciones híbridas con secp256k1.',
      secp_group: 'Permitir secp256k1, al menos como cobertura opcional. Un híbrido SHRINCS + secp256k1 no es más débil y libsecp256k1 ya está auditada.',
      shehzan: 'Una hoja solo secp256k1 permite a los monederos migrar sin código de firma nuevo; no se ha demostrado ninguna ruptura de secp256k1.',
      roasbeef: 'Defiende P-521 por su compatibilidad con HSM y monederos de hardware, aunque advierte de riesgos de sesgo de nonce y de adaptación de BIP32.',
      weikeng: 'Apoya P-521 como curva más reciente; advierte que firmar en modo stateful desde varios dispositivos requiere una hoja por dispositivo.',
      carman_curve: 'Preguntó por qué no usar una curva propia como secp512k1 en lugar de una curva del NIST.',
      sanders: 'Según las primeras cifras, verificar P-521 cuesta unas 3,6 veces lo que secp256k1 por byte.',
      wuille_trip: 'El Tripwire hace que la futura desactivación de P-521 sea esperada y no confiscatoria; una versión opcional tendría muy poca adopción.',
      black: 'El Tripwire obligatorio es, por sí solo, motivo para no migrar al nuevo output.',
      shinobi: 'Las reglas de consenso nunca se han usado para impedir que los usuarios creen scripts inseguros.',
      calle_trip: 'Desactivar está demasiado cerca de la confiscación; hay que suavizar el lenguaje sobre la desactivación.',
      carman_trip: 'Opcodes separados para cada esquema de firma, más un opcode Tripwire opcional.',
      ingala_trip: 'Hacer el Tripwire opcional, pero activado por defecto en los monederos.',
      linus: 'Pidió una prueba de conocimiento cero de la supuesta ruptura; afirmaciones de emergencia no verificadas podrían ser un ataque a la capa social de Bitcoin.',
      posner: 'Un primer soft fork solo con P2MR y SHRINCS; las curvas se deciden después.',
      pyth: 'Activar a principios de 2027 no es serio, dado el trabajo de revisión, implementación y monederos necesario.',
      chow: 'Duda que un monedero restaurado desde copia de seguridad pueda usar con seguridad firmas stateful, y ve el componente stateful como “essentially a penalty for self custody” (en esencia, una penalización a la autocustodia).',
      bitgould: 'Las claves SHRINCS estáticas y los contadores de firma podrían vincular gastos y dañar la privacidad.',
      maredia_dec: 'Evan y Shehzan Maredia siguen pidiendo una hoja solo secp256k1. Pieter Wuille respondió que el objetivo es dejar secp256k1.',
      zipkin: 'Un comienzo aún más pequeño: un output solo P-521, sin Tripwire ni SHRINCS, dejando lo poscuántico para un fork posterior.',
      gould_shared: 'Una hoja SHRINCS compartida entre outputs podría vincular gastos y dañar la privacidad.',
      poinsot_cache: 'Planteó una caché de firmas para limitar el tiempo de validación de las grandes firmas SHRINCS.',
      sipa_scope: 'Coautor. Sostiene que hoy no es práctico pasar por completo a firmas poscuánticas: “Really this proposal should be seen as a “migration to secp521r1, with SHRINCS backups”.” (En realidad esta propuesta debería verse como una “migración a secp521r1, con respaldos SHRINCS”.)',
      towns_scram: 'Dice que el Tripwire sirve más a quienes propongan futuros soft forks que a los usuarios, y que desactivar una ruta de gasto sería casi con certeza confiscatorio. Propone en su lugar un interruptor de emergencia opcional llamado "SCRAM".',
      zucco_urgency: '“I consider the sense of urgency entirely misguided, if not manufactured.” (Considero la sensación de urgencia totalmente equivocada, si no fabricada.) Explica por qué su clasificación de las curvas gordas difiere del artículo de Peter Zafonte, dando mucho peso a los puntos débiles de P-521.',
      carman_way: 'Apoya plenamente Waystone y valora cómo se recogieron las críticas.',
      specter_trip: 'Sigue prefiriendo un Tripwire, porque empujaría a los monederos a añadir una ruta SHRINCS de respaldo, pero acepta Waystone sin él.',
      thestack_trip: 'Dudaba de que exigir de hecho una ruta SHRINCS funcionara, porque los monederos podrían quedarse en secp256k1. Aceptaría eliminar el Tripwire o hacerlo opt-in u opt-out, aunque el opt-in podría delatar qué monedero se usa.',
      zkchesterton: 'Objeción principal a Waystone: no hay opción solo secp256k1. Quiere secp256k1 para el gasto diario, con las demás ramas como respaldo.',
      dario_k1: 'Apoya eliminar el Tripwire y usar P-521 Schnorr, pero sigue en desacuerdo con excluir secp256k1 sola.',
      black_hybrids: 'Califica Waystone de mejora enorme y pide quitar los híbridos de clave obligatorios en favor de tres tipos de clave.',
      vukolic: 'Propone un tipo de dirección bc1k aparte para secp256k1 sola en P2MR, dejando bc1z para los híbridos.',
      sorpaas: 'Señala que en Waystone ya es posible un gasto solo secp256k1 combinándolo con una clave P-521 conocida que cualquiera puede gastar; da su ACK a la propuesta.',
      panicfarm: 'Considera imprudente eliminar el Tripwire y seguir apostando por las curvas elípticas, dado el progreso subexponencial contra ECC.',
      moonsettler_way: 'Dice que Waystone cumple los requisitos mínimos, pero sigue cuestionando las firmas stateless de 5.777 bytes.',
      edil: 'Ve razonable eliminar el Tripwire, pero considera un error a largo plazo la falta de un mecanismo criptográfico de retirada.'
    }
  },

  alternatives: {
    eyebrow: 'Otros diseños', title: 'Alternativas y propuestas relacionadas',
    lead: 'Casi todas las alternativas mantienen P2MR y SHRINCS, dejan secp256k1 plenamente utilizable y eliminan el Tripwire. Elige una pestaña.',
    tabs: { hashcover: 'Hashcover', lnpbp: 'LNP/BP', twophase: 'Dos fases', stark: 'STARK', more: 'Otras ideas', bips: 'BIP-360 / 361' },
    hashcover: {
      title: 'Hashcover', meta: 'hashcover.org · actualizado el 10 dic 2026 · contactos indicados: @reardencode (Brandon Black), James O\'Beirne, Jon Atack, Rijndael, @portlandhodl, avg_gary, Giacomo Zucco',
      flow: [['out', 'Output P2MR'], ['+'], ['pqc', 'Opcode de verificación SHRINCS'], ['+'], ['ecc', 'secp256k1 como hoy']],
      blocks: [
        { t: 'Qué deja fuera y por qué', cls: 't-trip', items: ['<b>Tripwire:</b> nuevo, con motivos poco claros, y podría usarse para desactivar secp256k1 en las monedas P2MR.', '<b>P-521:</b> innecesaria por ahora; más adelante podría estudiarse una curva Koblitz más grande.'] },
        { t: 'Qué mantiene y por qué', cls: 't-pqc', items: ['<b>secp256k1:</b> útil incluso debilitada, para Lightning, Ark y MuSig2.', '<b>Un solo opcode</b> en el Script de siempre deja abiertas las opciones de los monederos.'] },
        { t: 'Ruta en tres niveles · Brandon Black, Delving, 11 dic', cls: 't-out', items: ['<b>Nivel 1</b> · Hashcover: P2MR más un opcode SHRINCS.', '<b>Nivel 2</b> · claves de Koblitz más grandes (bk383, bk511) como tipos de clave opcionales.', '<b>Nivel 3</b> · opcodes tripwire opcionales que permiten a un script desactivar un tipo de clave cuando se rompe públicamente.'] }
      ],
      note: 'El formato del opcode está por definir. Sin plan de activación: desarrollar, probar y esperar al consenso de la comunidad. Se presenta como un subconjunto opcional y aditivo del diseño de Delving. En la ruta en tres niveles cada nivel es un soft fork separado; los niveles 2 y 3 son opcionales.'
    },
    lnpbp: {
      title: 'LNP/BP · Maxim Orlovsky', meta: 'Delving Bitcoin, 9 y 11 dic 2026 · ver también @lnp_bp en X',
      flow: [['out', 'P2MR, una leaf version'], ['+'], ['pqc', 'Verificación SHRINCS'], ['+'], ['ecc', 'Schnorr sobre Decaf448'], ['+'], ['ecc', 'Reglas secp256k1 intactas']],
      blocks: [
        { t: '"Simply Modernized Bitcoin Cryptography"', cls: 't-ecc', items: ['Nuevo output P2MR con una sola leaf version (0xC0).', 'Nuevo opcode de verificación SHRINCS, más los opcodes DECAF448ADD y DECAF448CHECK.', 'Sin Tripwire ni otros <a href="https://delvingbitcoin.org/t/3459" rel="noopener noreferrer" target="_blank">“safety wires”</a> (cables de seguridad): los monederos deciden qué es seguro.'] },
        { t: 'Borrador de BIP P2ST (Pay-to-Script-Tree)', cls: 't-out', items: ['Rival más ligero del BIP-360: compromete una raíz de Merkle de hojas de script.', 'Elimina el annex y el byte de leaf version; una ruta de Merkle simple sustituye al control block.', 'Límites de 10.000 bytes, suficientes para SHRINCS en el peor caso. Las reglas de Script van en un "BIP-LeafScript" aparte.'] }
      ],
      note: 'Decaf448 se elige como curva no NIST de más de 256 bits que sigue admitiendo multisig Schnorr (MuSig, FROST).'
    },
    twophase: {
      title: 'Enfoque en dos fases', meta: 'pyth · Delving Bitcoin · 10 dic 2026',
      flow: [['pqc', 'Fase 1: asegurar'], ['+'], ['trip', 'Fase 2: rescate, solo si hace falta']],
      blocks: [
        { t: 'Fase 1 · Asegurar', cls: 't-pqc', p: 'Un soft fork añade un output de estilo P2MR. Los usuarios mueven allí sus monedas y siguen firmando con secp256k1, pero también se comprometen con una clave basada en hash y otra de curva más grande, cuyas firmas aún no se verifican.' },
        { t: 'Fase 2 · Rescate', cls: 't-trip', p: 'Solo si surgen amenazas reales: un segundo soft fork activa la verificación de las claves comprometidas, para que las monedas puedan moverse con los nuevos esquemas.' }
      ],
      note: 'Sin desactivación en la fase 1. Shinobi respondió que dividirlo arriesga desplegar P2MR sin un esquema poscuántico utilizable.'
    },
    stark: {
      title: 'Compresión no interactiva de transacciones (NTC)', meta: 'Ethan Heilman · 7 abr 2025 · Propuesta de investigación para un nuevo tipo de transacción',
      blocks: [
        { t: 'Agregación de firmas', cls: 't-pqc', p: 'Los usuarios firman de forma independiente. Para las transacciones del nuevo formato, el minero sustituye las firmas poscuánticas individuales del bloque por una sola prueba <b>STARK</b> que demuestra la validez de todas ellas. Los nodos verifican la prueba.' },
        { t: 'Un input y dos outputs', cls: 't-out', p: 'Heilman supone 2 bytes para la referencia comprimida del input y 37 por cada output, lo que suma <b>2 + 2 × 37 = 76 bytes</b>. La estimación excluye la prueba compartida y no indica el tamaño virtual (vB) necesario para calcular las comisiones.' },
        { t: 'Costes de propagación y minería', p: 'Cuanto mayores sean las firmas, más espacio se podría ahorrar en la cadena. Los nodos podrían seguir transmitiendo las transacciones completas. Si generar la prueba lleva mucho tiempo, los grandes mineros podrían tener ventaja.' },
        { t: 'CoinJoin', p: 'Los usuarios podrían combinar pagos en CoinJoins no interactivos antes de enviarlos, lo que podría aportar privacidad junto con técnicas de payjoin como el agrupamiento de pagos del lado del receptor. Fragmentarlos en muchos CoinJoins separados reduciría esa ventaja.' }
      ]
    },
    more: {
      title: 'Otras ideas del debate', meta: 'De los hilos de Delving y Bitcoin Optech #435',
      blocks: [
        { t: 'Un opcode por esquema', p: 'benthecarman, detallado por Erick Cestari: opcodes separados para cada tipo de firma, más un opcode Tripwire opcional.' },
        { t: 'El primer paso más pequeño', p: 'Jesse Posner: un primer soft fork solo con P2MR y SHRINCS; las curvas se deciden después.' },
        { t: 'Codificación en el prefijo de la clave', p: 'Salvatore Ingala: indicar qué esquema usa una clave, y si aplica un Tripwire, con un byte de prefijo en la propia clave.' },
        { t: 'CHECKSIGMUX', p: 'Borrador separado del trabajo de SHRINCS: un único checksig cuyo byte de prefijo elige el esquema de firma o el híbrido.' },
        { t: 'Canales Lightning híbridos', p: 'roasbeef, 12 dic: cada output de canal tiene una hoja ECC (MuSig2 con P-521 o secp256k1) y una hoja híbrida que añade SHRINCS stateful. Un protocolo de commitment por turnos evita reutilizar el estado SHRINCS. Pregunta abierta: ¿hace falta una hoja solo SHRINCS?' },
        { t: 'Claves SHRINCS desde una semilla', p: '21Fruits, 12 dic: aún no hay un estándar para derivar claves SHRINCS de una semilla BIP39. Una clave restaurada no restaura su contador, así que las firmas recurren a la gran forma stateless.' },
        { t: 'P2QOP', p: 'Connoravila1, 14 dic (<a href="https://delvingbitcoin.org/t/3650" rel="noopener noreferrer" target="_blank">t/3650</a>): una nueva salida en la que la clave Schnorr secp256k1 exige además un secreto de 16 bytes, más una clave de un solo uso basada en hash que permanece oculta. Sin Tripwire. La publicación dice que existen tres borradores de BIP y código.' },
        { t: 'Clave poscuántica oculta en la clave EC', p: 'moonsettler, 14 dic (<a href="https://delvingbitcoin.org/t/3665" rel="noopener noreferrer" target="_blank">t/3665</a>): comprometer una clave pública poscuántica al crear la clave privada EC. Un Tripwire podría entonces exigir abrir ese compromiso en lugar de desactivar las firmas EC. Es una idea, no un borrador.' },
        { t: 'Subcuentas SHRINCS', p: 'Sjors Provoost, 14 dic (<a href="https://delvingbitcoin.org/t/3666" rel="noopener noreferrer" target="_blank">t/3666</a>): un borrador de BIP en el que un dispositivo restaurado elige una subcuenta aleatoria, para seguir usando firmas stateful pequeñas con sus propias monedas.' }
      ]
    },
    bips: {
      title: 'Bases anteriores', meta: 'Repositorio de BIP · borradores',
      blocks: [
        { t: 'BIP-360 · P2MR', cls: 't-out', p: 'Hunter Beast, Ethan Heilman, Isabel Foxen Duke. Borrador. Taproot sin key path: la base de la mayoría de los diseños de diciembre. Un cambio reciente (BIPs #2388) hace que los árboles de una sola hoja se ejecuten con normalidad.' },
        { t: 'BIP-361 · Retirada de firmas legacy', cls: 't-trip', p: 'Jameson Lopp y cinco coautores, feb 2026. Fase A (~3 años tras la activación): no se puede enviar a outputs vulnerables; fase B (~2 años después): se restringen los gastos ECDSA/Schnorr antiguos, congelando las monedas no migradas. Deliberadamente coercitivo, polémico y sin calendario de activación.' }
      ]
    }
  },

  curves: {
    eyebrow: 'Curvas más grandes', title: 'Los compromisos de las “curvas gordas”',
    lead: 'Las “curvas gordas” (fat curves) son curvas elípticas más grandes que podrían añadirse como cobertura clásica por si las matemáticas de secp256k1 se debilitan. Ninguna resiste a un gran ordenador cuántico. Giacomo Zucco resumió las principales candidatas según cuatro criterios, a partir del artículo de Peter Zafonte del 14 dic 2026.',
    option: 'Opción', shrincsSub: 'basado en hash, no es una curva',
    cols: { backdoor: 'Resistencia a puertas traseras', wallet: 'Componibilidad en wallets', margin: 'Margen ante ataques futuros', deploy: 'Preparación para el despliegue' },
    colsSub: { backdoor: 'ninguna debilidad oculta en los parámetros', wallet: 'encaje con BIP32, MuSig2, FROST, CISA', margin: 'resistencia a debilidades matemáticas desconocidas', deploy: 'código, herramientas, migración existentes' },
    rows: { secp: 'secp256k1', bk383: 'bk383', bk511: 'bk511', decaf: 'Decaf448', p521: 'P-521', shrincs: 'SHRINCS' },
    rating: { S: 'Fuerte', M: 'Mixto', W: 'Débil' },
    cells: {
      secp: { backdoor: 'Constantes rígidas, ninguna semilla que explicar.', wallet: 'Grupo de orden primo: BIP32, MuSig2, FROST y CISA funcionan.', margin: 'Estructura “K1” adicional, el discriminante CM más pequeño posible.', deploy: 'Ya está en Bitcoin; libsecp256k1 es el código más revisado.' },
      bk383: { backdoor: 'Parámetros nuevos, aún sin criptoanálisis publicado.', wallet: 'El mismo grupo de orden primo, apto para Schnorr, que secp256k1.', margin: 'Misma familia K1, pero un grupo mucho mayor.', deploy: 'Código nuevo: muy probado de forma cruzada, aún sin revisión independiente.' },
      bk511: { backdoor: 'Parámetros nuevos, aún sin criptoanálisis publicado.', wallet: 'El mismo grupo de orden primo, apto para Schnorr, que secp256k1.', margin: 'Misma familia K1, pero un grupo mucho mayor.', deploy: 'Código nuevo: muy probado de forma cruzada, aún sin revisión independiente.' },
      decaf: { backdoor: 'Parámetros rígidos, no NIST (Curve448).', wallet: 'Grupo de orden primo, así que la linealidad de Schnorr se mantiene.', margin: 'Fuera de la familia K1.', deploy: 'Sin esquema de firma ni herramientas para Bitcoin; casos límite del decodificador podrían dividir el consenso.' },
      p521: { backdoor: 'Curva NIST: la semilla ya se atribuye a una marca de tiempo de 1997, pero el punto base y las semillas descartadas siguen sin explicación.', wallet: 'Lineal, pero su orden de 521 bits exige hashes más amplios para desafíos, nonces y BIP32.', margin: 'Fuera de la familia K1.', deploy: 'Bibliotecas maduras, pero sin especificación para Bitcoin, MuSig2, FROST o CISA; unas 3,6 veces el coste de validación por byte.' },
      shrincs: { backdoor: 'Basado en hash: ningún parámetro de curva que elegir.', wallet: 'Sin ajustes de claves, agregación ni firmas de umbral (salvo quizá con pruebas ZK).', margin: 'Solo depende de la seguridad de los hashes, ya asumida por la prueba de trabajo.', deploy: 'Ningún hardware wallet admite la firma stateful; las firmas stateless son unas 29 veces más grandes que P-521.' }
    },
    cap: 'Las valoraciones son la opinión personal de Giacomo Zucco (X, 15 dic 2026), con los criterios ordenados de izquierda a derecha según su prioridad, siguiendo el principio <a href="https://x.com/giacomozucco/status/2132799120066666537" rel="noopener noreferrer" target="_blank">“primum non nocere”</a>. Las notas parafrasean su tabla y el artículo de Peter Zafonte. SHRINCS no es una curva elíptica y aparece solo para comparar. Verde = fuerte, ámbar = mixto, rojo = débil.',
    numbersTitle: 'Datos clave del artículo de Peter Zafonte',
    numbers: [
      { t: 'Coste de validación', p: 'P-521 cuesta unas 3,6 veces más que secp256k1 por byte al validar. bk383 y bk511 son unas 1,85 veces más baratas por byte que P-521 a igual seguridad.' },
      { t: 'Tamaño de las firmas', p: 'Una firma SHRINCS stateless es unas 29 veces más grande que una P-521, o 20 veces un híbrido P-521 más secp256k1.' },
      { t: 'Procedencia de P-521', p: 'Su semilla salió de drand48 inicializado con una hora del 8 ago 1997 (rastreado por primera vez en octubre de 2026 por el Frontier Red Team de Anthropic y comprobado por Filippo Valsorda; Zafonte lo reprodujo). Su punto base, y por qué se descartó aproximadamente la mitad de las semillas que pasaban todas las pruebas conocidas, siguen sin explicación.' },
      { t: 'Riesgo del decodificador', p: 'La versión preliminar de ed448-goldilocks de RustCrypto, sin su comprobación de rango, aceptó 478 de 2.000 claves fuera de rango en su prueba: el tipo de fallo que podría dividir los nodos.' },
      { t: 'bk383 y bk511', p: '4.900 millones de comprobaciones contra implementaciones independientes no encontraron respuestas erróneas; una configuración de compilación filtró tiempos en arm64.' }
    ],
    viewsTitle: 'Dos lecturas de la misma tabla',
    views: [
      { who: 'Giacomo Zucco', p: 'Pone en primer lugar la estabilidad de las reglas. Da poco peso a la falta de herramientas Bitcoin para Decaf448 y mucho a la procedencia sin explicar de P-521, y espera que el autor del artículo ordene los criterios casi al revés.' },
      { who: 'Peter Zafonte', p: 'Ve P-521 como la curva de transición más sólida: fuera de la familia de secp256k1, bibliotecas maduras, coste extra asumido. Considera que las curvas bk no cubren una ruptura de la familia K1 y que Decaf448 está inacabada.' },
      { who: 'Maxim Orlovsky (respuesta)', p: 'Si algo cambia, Decaf448 es la mejor opción, porque la preparación para el despliegue es la única columna que se puede arreglar. Dice que trabaja en BIP para ello.' },
      { who: 'Giacomo Zucco (seguimiento)', p: 'Sospecha que SHRINCS podría merecer “Mixto” (<a href="https://x.com/giacomozucco/status/2132805401250873790" rel="noopener noreferrer" target="_blank">“Mixed”</a>) en componibilidad con técnicas de conocimiento cero, pero dice que no está seguro.' }
    ],
    viewsCap: 'Posiciones expresadas en X y en el artículo el 14 y 15 dic 2026. Zafonte señala además que las claves al estilo Ed448 no pueden usar la derivación BIP32; la tabla de Zucco valora como componible el grupo Decaf448 en sí.'
  },

  compare: {
    eyebrow: 'Lado a lado', title: 'Comparación de las propuestas',
    lead: 'Elige lo que te importa para resaltar qué diseños tienen esa característica. Es un filtro, no una recomendación.',
    common: '<b>Puntos en común:</b> un output de estilo P2MR que oculta las claves tras un hash, más una firma basada en hash (SHRINCS) como salida poscuántica.',
    prioTitle: 'Resaltar diseños que…', prioLead: 'Selecciona uno o más.',
    priorities: { keepSecp: 'mantienen secp256k1 tal cual', noTrip: 'no tienen Tripwire', noImpact: 'nunca tocan las monedas existentes', newCurve: 'añaden una curva más grande', pqNow: 'permiten gastar con SHRINCS desde el inicio', planned: 'planifican abandonar la ECC' },
    matchOut: 'Coinciden: {list}.', noMatch: 'Ningún diseño cumple todas las características seleccionadas.',
    question: 'Pregunta',
    cols: { delving: 'Waystone (diseño principal)', hashcover: 'Hashcover', lnpbp: 'LNP/BP (Orlovsky)', twophase: 'Dos fases (pyth)', bips: 'BIP-360 + BIP-361' },
    colsShort: { delving: 'Waystone', hashcover: 'Hashcover', lnpbp: 'LNP/BP', twophase: 'Dos fases', bips: 'BIP-360/361' },
    rows: { output: 'Nuevo output', pqsig: 'Firma poscuántica', curve: 'Curva elíptica más grande', secp: 'secp256k1', trip: 'Tripwire o desactivación forzada', existing: '¿Afecta a monedas existentes?', philosophy: 'Filosofía', status: 'Estado (18 dic 2026)' },
    cells: {
      output: { delving: 'P2MR, un solo tipo de hoja; un byte de prefijo en cada clave elige su esquema', hashcover: 'P2MR', lnpbp: 'P2MR con una leaf version, o el borrador más ligero P2ST', twophase: 'P2MR, una leaf version', bips: 'P2MR (BIP-360)' },
      pqsig: { delving: '<b>SHRINCS</b> como tipo de clave, opcional desde el 17 dic', hashcover: '<b>SHRINCS</b> vía opcode, opcional', lnpbp: '<b>SHRINCS</b> vía opcode, opcional', twophase: '<b>Clave basada en hash</b> comprometida ya, verificada solo en la fase 2', bips: '<b>Aún sin elegir</b> (el BIP-361 necesita una)' },
      curve: { delving: '<b>P-521</b> (NIST)', hashcover: '<b>Ninguna</b> por ahora', lnpbp: '<b>Decaf448</b>', twophase: '<b>Una curva más grande</b>, sin especificar', bips: '<b>Ninguna</b>' },
      secp: { delving: '<b>Solo como firma adicional</b> en híbridos', hashcover: '<b>Se mantiene</b> como hoy', lnpbp: '<b>Se mantiene</b> como hoy', twophase: '<b>Se mantiene</b>, firma principal en la fase 1', bips: '<b>Retirada</b> tras ~5 años' },
      trip: { delving: '<b>No</b> desde el 17 dic; una versión opcional podría volver', hashcover: '<b>No</b>', lnpbp: '<b>No</b>', twophase: '<b>No</b>', bips: '<b>Sí</b>: gastos legacy bloqueados en la fase B' },
      existing: { delving: '<b>No</b>, output opcional', hashcover: '<b>No</b>', lnpbp: '<b>No</b>', twophase: '<b>No</b>', bips: '<b>Sí</b>, monedas no migradas congeladas' },
      philosophy: { delving: 'Dejar secp256k1 por P-521, con SHRINCS disponible', hashcover: 'El cambio aditivo más pequeño', lnpbp: 'Modular; eligen los monederos', twophase: 'Prepararse ya, imponer solo si hace falta', bips: 'Empujar a migrar con un plazo' },
      status: { delving: 'Diseño de alto nivel revisado (Waystone, 17 dic). Borrador de SHRINCS numerado BIP-363 (PR #2407 abierto)', hashcover: 'Sitio web; formato del opcode por definir', lnpbp: 'Publicación en el foro + borrador de BIP P2ST', twophase: 'Publicación en el foro', bips: 'Borradores en el repositorio de BIP' }
    },
    cap: 'Verde = mantiene el comportamiento actual o no obliga a nada; rojo = elimina, restringe u obliga; ámbar = nuevo o parcial. Oculta columnas con los interruptores. Resumen simplificado: los detalles están en las secciones anteriores.'
  },

  you: {
    eyebrow: 'Para quien tiene bitcoin', title: 'Qué significa para ti hoy',
    steps: [
      { t: 'Por ahora, nada que hacer', p: 'Ninguna propuesta es definitiva ni está activa. Tus monedas funcionan exactamente igual que antes.' },
      { t: 'Buenos hábitos desde ya', p: 'Evita reutilizar direcciones. Desconfía de quien venda monederos Bitcoin "a prueba de cuánticos" antes de que exista ninguna regla.' },
      { t: 'Migra solo más adelante', p: 'Si se activa un soft fork, espera a que haya monederos auditados que lo admitan y mueve tus monedas a tu ritmo.' }
    ],
    cap: 'Consejos habituales, no asesoramiento financiero. Solo el BIP-361 (un borrador aparte y polémico) impondría una fecha límite.',
    watchTitle: 'Qué seguir de cerca',
    watch: [
      { t: 'Ahora', p: 'El debate sobre Waystone en Delving y la revisión del BIP-363 de SHRINCS (#2407).' },
      { t: 'Finales de ene 2027', p: 'Borradores de BIP de consenso, el objetivo fijado en la declaración conjunta del 3 dic.' },
      { t: 'Después', p: 'Revisión, redes de prueba, trabajo en monederos y hardware.' },
      { t: 'Fecha desconocida', p: 'Activación, solo si la comunidad está de acuerdo.' }
    ],
    watchCap: 'Ningún grupo ha propuesto un método ni una fecha de activación.'
  },

  glossary: {
    eyebrow: 'Referencia', title: 'Glosario y fuentes',
    searchLabel: 'Buscar en el glosario', placeholder: 'p. ej. hoja, NUMS, Grover', none: 'Ningún término coincide.',
    terms: [
      ['Soft fork', 'Un endurecimiento retrocompatible de las reglas de consenso. Los nodos antiguos siguen funcionando.'],
      ['P2MR', 'Pay-to-Merkle-Root: un output que solo compromete el hash de un árbol de scripts (BIP-360).'],
      ['P2ST', 'Pay-to-Script-Tree: el borrador alternativo y más ligero de LNP/BP a P2MR.'],
      ['Hoja (leaf)', 'Un script de gasto dentro del árbol. Solo se revela la hoja que usas.'],
      ['Leaf version', 'Una etiqueta que indica a los nodos qué conjunto de reglas se aplica a una hoja.'],
      ['SHRINCS', 'Un esquema de firma basado en hash para Bitcoin ("Shrunken SPHINCS") que solo depende de SHA-256.'],
      ['STARK', 'Prueba criptográfica que permite verificar un cálculo sin repetirlo. En la compresión no interactiva de transacciones (NTC), el cálculo comprueba la validez de muchas firmas.'],
      ['Curva gorda (fat curve)', 'Nombre informal de una curva elíptica más grande que secp256k1, propuesta como cobertura clásica. No protege contra ordenadores cuánticos.'],
      ['Decaf448', 'Un grupo de orden primo construido sobre Curve448 (RFC 9496), propuesto por LNP/BP como curva más grande para Bitcoin.'],
      ['Stateful / stateless', 'La firma stateful necesita un contador pero es pequeña; la stateless no lo necesita pero es más grande.'],
      ['Híbrido', 'Un gasto que exige dos o tres tipos de firma distintos a la vez.'],
      ['P-521', 'La mayor curva elíptica estándar del NIST sobre cuerpo primo.'],
      ['Decaf448', 'Una construcción de curva elíptica no NIST sobre un cuerpo de 448 bits, apta para Schnorr.'],
      ['Punto NUMS', '"Nothing up my sleeve": una clave pública construida de modo que nadie conozca su clave privada.'],
      ['Tripwire', 'Una regla de consenso que desactiva las hojas ECC si alguien firma por el punto NUMS. Propuesto el 7 dic; eliminado de Waystone el 17 dic.'],
      ['Waystone', 'El diseño revisado del grupo principal (17 dic 2026): un output P2MR con un solo tipo de hoja, tipos de clave P-521, SHRINCS e híbridos, y sin Tripwire.'],
      ['ECDLP', 'El problema del logaritmo discreto en curvas elípticas, en el que se basan las firmas de curva.'],
      ['CRQC', 'Ordenador cuántico criptográficamente relevante: lo bastante grande para romper el ECDLP.'],
      ['Algoritmo de Shor', 'El algoritmo cuántico que rompe la criptografía de curvas elípticas y RSA.'],
      ['Algoritmo de Grover', 'Un algoritmo de búsqueda cuántico que contra los hashes solo da una aceleración de raíz cuadrada.'],
      ['xpub / BIP32', 'Derivar muchas claves públicas de una clave pública extendida; funciona con curvas, no con SHRINCS.'],
      ['HSM', 'Módulo de seguridad de hardware: hardware dedicado que guarda claves y firma.']
    ],
    sourcesTitle: 'Fuentes',
    sources: {
      delving: 'Delving Bitcoin: Design for a Bitcoin cryptography upgrade',
      waystone: 'Delving Bitcoin: Waystone, Bitcoin cryptography upgrade proposal',
      shrincs: 'bitcoin/bips PR #2407: SHRINCS (BIP-363)',
      hashcover: 'hashcover.org',
      lnpbpX: 'LNP/BP en X',
      simply: 'Delving Bitcoin: Simply Modernized Bitcoin Cryptography',
      p2st: 'Delving Bitcoin: borrador de BIP P2ST',
      twophase: 'Delving Bitcoin: enfoque en dos fases',
      stark: 'Ethan Heilman · Some Thoughts on Post Quantum Signatures and Scaling Bitcoin',
      leaftypes: 'Delving Bitcoin: Separate leaf types for ECC and PQC scripts',
      statement: 'Delving Bitcoin: declaración conjunta sobre firmas poscuánticas',
      optech: 'Bitcoin Optech Newsletter #435',
      teeth: 'bitcoindev: Giving teeth to expected EC disabling',
      bip360: 'BIP-360: Pay to Merkle Root',
      bip361: 'BIP-361: Post Quantum Migration and Legacy Signature Sunset',
      threeTier: 'Delving Bitcoin: Hashcover and beyond, a three-tier path',
      lnHybrid: 'Delving Bitcoin: Hybrid Post Quantum Lightning Channels',
      shrincsSeed: 'Delving Bitcoin: Deriving SHRINCS keys from a BIP39 seed phrase',
      zafonte: 'Peter Zafonte · The fire alarm is ringing: what should Bitcoin do?',
      zucco: 'Giacomo Zucco en X · tabla de compromisos de las curvas gordas',
      p2qop: 'Delving Bitcoin: P2QOP, a gated Schnorr leaf and a hash-based one-time key',
      pqcDelegation: 'Delving Bitcoin: Hiding PQC delegation in EC private keys',
      shrincsSub: 'Delving Bitcoin: SHRINCS subaccounts after a seed restore',
      anthropicSeeds: 'Anthropic Frontier Red Team · Origen de las semillas de las curvas elípticas NIST'
    },
    logTitle: 'Registro de cambios',
    log: [
      { date: '2026-12-11', text: 'Primera edición: diseño de Delving (con la incorporación de híbridos secp256k1), PR de SHRINCS #2407, Hashcover, LNP/BP, enfoque en dos fases, BIP-360/361.' },
      { date: '2026-12-14', text: 'Ruta en tres niveles de Hashcover (Delving t/3567); canales Lightning híbridos poscuánticos (t/3575); derivación de claves SHRINCS desde semilla (t/3583); nuevos comentarios en Delving del 11 al 13 dic. Estado del diseño y de los BIP sin cambios.' },
      { date: '2026-12-14', text: 'Se añadió la propuesta de Ethan Heilman para comprimir transacciones con pruebas STARK.' },
      { date: '2026-12-15', text: 'Nueva sección sobre los compromisos de las “curvas gordas”: la tabla de Giacomo Zucco y el artículo de Peter Zafonte.' },
      { date: '2026-12-15', text: 'Cada cita directa enlaza ahora a su fuente. La cita de Giacomo Zucco pasó a Opiniones de la comunidad; la cita de Ava Chow se corrigió con sus palabras exactas; el hallazgo de la semilla de P-521 se atribuye al Frontier Red Team de Anthropic.' },
      { date: '2026-12-17', text: 'El borrador de SHRINCS se numeró BIP-363 (15 dic), con un límite de 32 bits para el índice stateful y la regla de guardar el contador antes de firmar. El PR #2407 sigue abierto. Ideas nuevas en Delving (P2QOP, clave poscuántica oculta en la clave EC, subcuentas SHRINCS); opiniones de Pieter Wuille y Anthony Towns.' },
      { date: '2026-12-18', text: 'El diseño principal se revisó como Waystone (Delving t/3789, 17 dic): un solo tipo de hoja con prefijos de tipo de clave, híbridos P-521 y SHRINCS, secp256k1 solo dentro de híbridos, sin Tripwire y sin ruta SHRINCS obligatoria. Nuevas opiniones en ambos hilos. Tamaño de la firma P-521 actualizado a 131 bytes.' }
    ]
  }
};
