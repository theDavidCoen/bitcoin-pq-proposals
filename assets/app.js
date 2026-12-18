/*
 * Bitcoin post-quantum proposals: interactive guide.
 * Released into the public domain under CC0 1.0. No build step, no dependencies,
 * no third-party requests. Text lives in assets/i18n/<lang>.js.
 */
(function () {
  'use strict';

  var LANGS = ['en-US', 'it', 'es'];
  var I18N = window.PQ_I18N || {};

  /* ---------- Language-independent data ---------- */

  var DATA = {
    sections: ['overview', 'why', 'delving', 'shrincs', 'tripwire', 'curves', 'feedback', 'alternatives', 'compare', 'you', 'glossary'],
    timeline: [
      { id: 'dec3', date: '2026-12-03' },
      { id: 'dec7', date: '2026-12-07' },
      { id: 'dec8', date: '2026-12-08', end: '2026-12-11' },
      { id: 'dec9', date: '2026-12-09' },
      { id: 'dec10', date: '2026-12-10' },
      { id: 'dec11', date: '2026-12-11' },
      { id: 'dec12', date: '2026-12-12' },
      { id: 'dec14', date: '2026-12-14' },
      { id: 'dec15', date: '2026-12-15' },
      { id: 'dec17', date: '2026-12-17' }
    ],
    exposure: [
      { id: 'p2tr', level: 'high' },
      { id: 'reused', level: 'high' },
      { id: 'p2pk', level: 'high' },
      { id: 'p2wpkh', level: 'medium' },
      { id: 'p2pkh', level: 'medium' },
      { id: 'p2mr', level: 'low' }
    ],
    // Signature and public key sizes in bytes (approximate where marked in the text).
    sig: { shrincs_sf: 548, shrincs_sl: 5777, p521: 131, secp: 64 },
    pk: { shrincs: 49, p521: 67, secp: 32 },
    leaves: [
      { id: 's', ver: 'pqc', sigs: ['shrincs'] },
      { id: 'sp', ver: 'pqc', sigs: ['shrincs', 'p521'] },
      { id: 'spk', ver: 'pqc', sigs: ['shrincs', 'p521', 'secp'] },
      { id: 'p', ver: 'ecc', sigs: ['p521'] },
      { id: 'pk', ver: 'ecc', sigs: ['p521', 'secp'] }
    ],
    bars: [
      { id: 'secp', bytes: 64, cls: 'ecc' },
      { id: 'p521', bytes: 131, cls: 'ecc' },
      { id: 'sf', bytes: 548, cls: 'pqc' },
      { id: 'sl', bytes: 5777, cls: 'pqc' },
      { id: 'slh', bytes: 7856, cls: 'mute' }
    ],
    feedback: [
      { id: 'wuille_leaf', topic: 'leaf', stance: 'supports', who: 'Pieter Wuille', src: 'https://delvingbitcoin.org/t/3288/1' },
      { id: 'ingala_leaf', topic: 'leaf', stance: 'alternative', who: 'Salvatore Ingala', src: 'https://delvingbitcoin.org/t/3288/21' },
      { id: 'conduition', topic: 'leaf', stance: 'alternative', who: 'conduition', src: 'https://delvingbitcoin.org/t/3338/207' },
      { id: 'moonsettler', topic: 'leaf', stance: 'alternative', who: 'moonsettler', src: 'https://delvingbitcoin.org/t/3459/2' },
      { id: 'cmd', topic: 'leaf', stance: 'opposes', who: 'cmd', src: 'https://delvingbitcoin.org/t/3338/11' },
      { id: 'stewart', topic: 'leaf', stance: 'alternative', who: 'Chris Stewart', src: 'https://delvingbitcoin.org/t/3338/14' },
      { id: 'jkczyz', topic: 'leaf', stance: 'alternative', who: 'jkczyz', src: 'https://delvingbitcoin.org/t/3338/204' },
      { id: 'obeirne', topic: 'curve', stance: 'opposes', who: "James O'Beirne", src: 'https://delvingbitcoin.org/t/3338/6' },
      { id: 'secp_group', topic: 'curve', stance: 'opposes', who: 'Specter1, rijndael, calle, Kevin Loaec', src: 'https://delvingbitcoin.org/t/3338/12' },
      { id: 'shehzan', topic: 'curve', stance: 'opposes', who: 'shehzanmaredia', src: 'https://delvingbitcoin.org/t/3338/195' },
      { id: 'roasbeef', topic: 'curve', stance: 'supports', who: 'roasbeef', src: 'https://delvingbitcoin.org/t/3338/7' },
      { id: 'weikeng', topic: 'curve', stance: 'supports', who: 'weikengchen', src: 'https://delvingbitcoin.org/t/3338/17' },
      { id: 'carman_curve', topic: 'curve', stance: 'alternative', who: 'benthecarman', src: 'https://delvingbitcoin.org/t/3338/9' },
      { id: 'sanders', topic: 'curve', stance: 'alternative', who: 'Greg Sanders', src: 'https://delvingbitcoin.org/t/3338/98' },
      { id: 'wuille_trip', topic: 'trip', stance: 'supports', who: 'Pieter Wuille', src: 'https://delvingbitcoin.org/t/3485/1' },
      { id: 'black', topic: 'trip', stance: 'opposes', who: 'Brandon Black', src: 'https://delvingbitcoin.org/t/3338/62' },
      { id: 'shinobi', topic: 'trip', stance: 'opposes', who: 'Shinobi', src: 'https://delvingbitcoin.org/t/3485/5' },
      { id: 'calle_trip', topic: 'trip', stance: 'opposes', who: 'calle', src: 'https://delvingbitcoin.org/t/3338/20' },
      { id: 'carman_trip', topic: 'trip', stance: 'alternative', who: 'benthecarman, Erick Cestari', src: 'https://delvingbitcoin.org/t/3338/122' },
      { id: 'ingala_trip', topic: 'trip', stance: 'alternative', who: 'Salvatore Ingala', src: 'https://delvingbitcoin.org/t/3485/2' },
      { id: 'linus', topic: 'process', stance: 'opposes', who: 'Robin Linus', src: 'https://delvingbitcoin.org/t/3338/8' },
      { id: 'posner', topic: 'process', stance: 'alternative', who: 'Jesse Posner', src: 'https://delvingbitcoin.org/t/3338/104' },
      { id: 'pyth', topic: 'process', stance: 'opposes', who: 'pyth', src: 'https://delvingbitcoin.org/t/3495/1' },
      { id: 'chow', topic: 'process', stance: 'opposes', who: 'Ava Chow', src: 'https://delvingbitcoin.org/t/3338/113' },
      { id: 'bitgould', topic: 'process', stance: 'opposes', who: 'bitgould', src: 'https://delvingbitcoin.org/t/3338/203' },
      { id: 'maredia_dec', topic: 'curve', stance: 'opposes', who: 'Evan Maredia, Shehzan Maredia', src: 'https://delvingbitcoin.org/t/3338/186' },
      { id: 'zipkin', topic: 'process', stance: 'alternative', who: 'Matthew Zipkin', src: 'https://delvingbitcoin.org/t/3338/208' },
      { id: 'gould_shared', topic: 'process', stance: 'opposes', who: 'Dan Gould', src: 'https://delvingbitcoin.org/t/3338/203' },
      { id: 'poinsot_cache', topic: 'process', stance: 'alternative', who: 'Antoine Poinsot', src: 'https://delvingbitcoin.org/t/3338/200' },
      { id: 'sipa_scope', topic: 'curve', stance: 'supports', who: 'Pieter Wuille', src: 'https://delvingbitcoin.org/t/3338/225' },
      { id: 'towns_scram', topic: 'trip', stance: 'alternative', who: 'Anthony Towns', src: 'https://delvingbitcoin.org/t/3485/100' },
      { id: 'zucco_urgency', topic: 'curve', stance: 'opposes', who: 'Giacomo Zucco (X)', src: 'https://x.com/giacomozucco/status/2132799120066666537' },
      { id: 'carman_way', topic: 'process', stance: 'supports', who: 'benthecarman', src: 'https://delvingbitcoin.org/t/3789/2' },
      { id: 'specter_trip', topic: 'trip', stance: 'supports', who: 'Specter1', src: 'https://delvingbitcoin.org/t/3789/3' },
      { id: 'thestack_trip', topic: 'trip', stance: 'alternative', who: 'theStack', src: 'https://delvingbitcoin.org/t/3338/227' },
      { id: 'zkchesterton', topic: 'curve', stance: 'opposes', who: 'zkchesterton', src: 'https://delvingbitcoin.org/t/3789/6' },
      { id: 'dario_k1', topic: 'curve', stance: 'opposes', who: 'darioAnongba', src: 'https://delvingbitcoin.org/t/3789/8' },
      { id: 'black_hybrids', topic: 'curve', stance: 'alternative', who: 'Brandon Black', src: 'https://delvingbitcoin.org/t/3789/12' },
      { id: 'vukolic', topic: 'curve', stance: 'alternative', who: 'vukolic', src: 'https://delvingbitcoin.org/t/3789/15' },
      { id: 'sorpaas', topic: 'curve', stance: 'supports', who: 'sorpaas', src: 'https://delvingbitcoin.org/t/3789/30' },
      { id: 'panicfarm', topic: 'trip', stance: 'supports', who: 'panicfarm', src: 'https://delvingbitcoin.org/t/3789/27' },
      { id: 'moonsettler_way', topic: 'process', stance: 'alternative', who: 'moonsettler', src: 'https://delvingbitcoin.org/t/3789/4' },
      { id: 'edil', topic: 'trip', stance: 'alternative', who: 'edil.medeiros', src: 'https://delvingbitcoin.org/t/3789/25' }
    ],
    curves: {
      rows: ['secp', 'bk383', 'bk511', 'decaf', 'p521', 'shrincs'],
      cols: ['backdoor', 'wallet', 'margin', 'deploy'],
      // Giacomo Zucco's ratings (X, 15 Dec 2026): S = strong, M = mixed, W = weak, in column order.
      // Source of each 'Two readings' card, in order.
      viewSrc: ['https://x.com/giacomozucco/status/2132799120066666537', 'https://pzafonte.dev/blog/the-fire-alarm-is-ringing/', 'https://x.com/dr_orlovsky/status/2132803192123498800', 'https://x.com/giacomozucco/status/2132805401250873790'],
      rating: { secp: 'SSWS', bk383: 'MSMW', bk511: 'MSMW', decaf: 'SSSW', p521: 'WMSM', shrincs: 'SWSW' }
    },
    altTabs: ['hashcover', 'lnpbp', 'twophase', 'stark', 'more', 'bips'],
    compare: {
      cols: ['delving', 'hashcover', 'lnpbp', 'twophase', 'bips'],
      rows: ['output', 'pqsig', 'curve', 'secp', 'trip', 'existing', 'philosophy', 'status'],
      // Tone per cell: y = keeps today's behaviour / no forced change, n = removes or forces, m = new or partial, '' = neutral.
      tone: {
        output: ['', '', '', '', ''],
        pqsig: ['y', 'y', 'y', 'm', 'n'],
        curve: ['m', 'n', 'm', 'm', 'n'],
        secp: ['m', 'y', 'y', 'y', 'n'],
        trip: ['y', 'y', 'y', 'y', 'n'],
        existing: ['y', 'y', 'y', 'y', 'n'],
        philosophy: ['', '', '', '', ''],
        status: ['', '', '', '', '']
      },
      priorities: {
        keepSecp: ['hashcover', 'lnpbp', 'twophase'],
        noTrip: ['delving', 'hashcover', 'lnpbp', 'twophase'],
        noImpact: ['delving', 'hashcover', 'lnpbp', 'twophase'],
        newCurve: ['delving', 'lnpbp', 'twophase'],
        pqNow: ['delving', 'hashcover', 'lnpbp'],
        planned: ['bips']
      }
    },
    sources: [
      ['delving', 'https://delvingbitcoin.org/t/design-for-a-bitcoin-cryptography-upgrade/3338'],
      ['waystone', 'https://delvingbitcoin.org/t/waystone-bitcoin-cryptography-upgrade-proposal/3789'],
      ['shrincs', 'https://github.com/bitcoin/bips/pull/2407'],
      ['hashcover', 'https://hashcover.org/'],
      ['lnpbpX', 'https://x.com/lnp_bp/status/2131444168253685960'],
      ['simply', 'https://delvingbitcoin.org/t/simply-modernized-bitcoin-cryptography/3459'],
      ['p2st', 'https://delvingbitcoin.org/t/bip-draft-pay-to-script-tree-p2st-outputs-consensus-layer/3552'],
      ['twophase', 'https://delvingbitcoin.org/t/a-two-phases-approach-to-the-potential-cryptography-upgrade/3495'],
      ['stark', 'https://www.ethanheilman.com/x/32/index.html'],
      ['leaftypes', 'https://delvingbitcoin.org/t/separate-leaf-types-for-ecc-and-pqc-scripts/3288'],
      ['statement', 'https://delvingbitcoin.org/t/joint-statement-on-post-quantum-signature-prioritization/3166'],
      ['optech', 'https://bitcoinops.org/en/newsletters/2026/12/11/'],
      ['teeth', 'https://groups.google.com/g/bitcoindev/c/aWYtPLVPZ3U'],
      ['bip360', 'https://github.com/bitcoin/bips/blob/master/bip-0360.mediawiki'],
      ['bip361', 'https://github.com/bitcoin/bips/blob/master/bip-0361.mediawiki'],
      ['threeTier', 'https://delvingbitcoin.org/t/3567'],
      ['lnHybrid', 'https://delvingbitcoin.org/t/3575'],
      ['shrincsSeed', 'https://delvingbitcoin.org/t/3583'],
      ['zafonte', 'https://pzafonte.dev/blog/the-fire-alarm-is-ringing/'],
      ['zucco', 'https://x.com/giacomozucco/status/2132799120066666537'],
      ['p2qop', 'https://delvingbitcoin.org/t/3650'],
      ['pqcDelegation', 'https://delvingbitcoin.org/t/3665'],
      ['shrincsSub', 'https://delvingbitcoin.org/t/3666'],
      ['anthropicSeeds', 'https://www.anthropic.com/research/ecdsa-curve-origins']
    ],
    updated: '2026-12-18'
  };

  /* ---------- State ---------- */

  var state = {
    lang: 'en-US',
    exposure: 'p2tr',
    leaf: 's',
    stateful: true,
    tripped: false,
    feeRate: 10,
    log: false,
    sim: 0,
    topic: 'all',
    stance: 'all',
    tab: 'hashcover',
    prio: {},
    diffOnly: false,
    gloss: ''
  };

  /* ---------- Helpers ---------- */

  function store(key, val) { try { localStorage.setItem(key, val); } catch (e) {} }
  function load(key) { try { return localStorage.getItem(key); } catch (e) { return null; } }
  function $(sel, root) { return (root || document).querySelector(sel); }
  function $all(sel, root) { return Array.prototype.slice.call((root || document).querySelectorAll(sel)); }

  function L() { return I18N[state.lang] || I18N['en-US']; }
  // Look up a dotted path in the current locale, falling back to English.
  function t(path, vars) {
    var get = function (obj) {
      return path.split('.').reduce(function (o, k) { return o == null ? undefined : o[k]; }, obj);
    };
    var v = get(L());
    if (v === undefined) v = get(I18N['en-US']);
    if (v === undefined) return path;
    if (typeof v === 'string' && vars) {
      Object.keys(vars).forEach(function (k) { v = v.split('{' + k + '}').join(vars[k]); });
    }
    return v;
  }
  function fmtNum(n, digits) {
    return new Intl.NumberFormat(state.lang, { maximumFractionDigits: digits || 0 }).format(n);
  }
  function fmtDate(iso, opts) {
    var d = new Date(iso + 'T12:00:00Z');
    return new Intl.DateTimeFormat(state.lang, opts || { day: 'numeric', month: 'short', year: 'numeric', timeZone: 'UTC' }).format(d);
  }
  var ICONS = {
    hash: '<path d="M4 9h16M4 15h16M10 3 8 21M16 3l-2 18"/>',
    curve: '<path d="M3 18c4 0 5-12 9-12s5 12 9 12"/>',
    zap: '<path d="M13 2 4 14h7l-1 8 9-12h-7z"/>',
    tree: '<circle cx="12" cy="4.5" r="2"/><circle cx="6" cy="19" r="2"/><circle cx="18" cy="19" r="2"/><path d="M12 6.5V12M6 17v-5h12v5"/>',
    info: '<circle cx="12" cy="12" r="9"/><path d="M12 8v5M12 16.5v.5"/>',
    chip: '<rect x="5" y="5" width="14" height="14" rx="2"/><path d="M9 2v3M15 2v3M9 19v3M15 19v3M2 9h3M2 15h3M19 9h3M19 15h3"/>',
    search: '<circle cx="11" cy="11" r="7"/><path d="m20 20-4-4"/>',
    chev: '<path d="m9 6 6 6-6 6"/>',
    users: '<circle cx="9" cy="8" r="3"/><path d="M3 20c0-3 3-5 6-5s6 2 6 5"/><circle cx="17" cy="9" r="2.5"/><path d="M16 14c3 0 5 2 5 5"/>'
  };
  function icon(name, extra) { return '<svg class="ic" viewBox="0 0 24 24" aria-hidden="true"' + (extra || '') + '>' + ICONS[name] + '</svg>'; }
  function section(id, inner) {
    var n = DATA.sections.indexOf(id) + 1;
    var num = n < 10 ? '0' + n : '' + n;
    return '<section id="' + id + '" aria-labelledby="h-' + id + '"><span class="eyebrow">' + num + ' · ' + t(id + '.eyebrow') + '</span>' +
      '<h2 id="h-' + id + '">' + t(id + '.title') + '</h2>' + inner + '</section>';
  }
  function cap(text) { return '<p class="cap">' + text + '</p>'; }
  function sigChips(sigs) {
    var lab = { shrincs: 'S', p521: 'P', secp: 'k' };
    return '<span class="sigs">' + sigs.map(function (s) {
      return '<span class="sig ' + s + '" title="' + t('sigNames.' + s) + '">' + lab[s] + '</span>';
    }).join('') + '</span>';
  }

  /* ---------- Section renderers ---------- */

  function renderOverview() {
    var items = DATA.timeline.map(function (ev) {
      var tx = t('overview.timeline.' + ev.id);
      var date = ev.end
        ? fmtDate(ev.date, { day: 'numeric', timeZone: 'UTC' }) + '–' + fmtDate(ev.end, { day: 'numeric', month: 'short', timeZone: 'UTC' })
        : fmtDate(ev.date, { day: 'numeric', month: 'short', timeZone: 'UTC' });
      return '<li><button type="button" aria-expanded="false" aria-controls="tl-' + ev.id + '">' +
        '<span class="date">' + date + '</span><span><b>' + tx.title + '</b> ' + tx.text + '</span>' + icon('chev', ' class="ic chev"') + '</button>' +
        '<div class="more" id="tl-' + ev.id + '" hidden>' + tx.more + '</div></li>';
    }).join('');
    var legend = ['pqc', 'ecc', 'trip', 'out'].map(function (k) {
      var ic = { pqc: 'hash', ecc: 'curve', trip: 'zap', out: 'tree' }[k];
      return '<span class="t-' + k + '" style="color: var(--' + k + '-ink, var(--orange-ink))">' + icon(ic) + t('legend.' + k) + '</span>';
    }).join('');
    return '<section id="overview" class="hero" aria-labelledby="h-overview">' +
      '<span class="pill">' + t('overview.pill', { date: fmtDate(DATA.updated) }) + '</span>' +
      '<h1 id="h-overview">' + t('overview.title') + '</h1>' +
      '<p class="lead">' + t('overview.lead') + '</p>' +
      '<div class="status">' + icon('info') + '<p>' + t('overview.status') + '</p></div>' +
      '<div class="legend" aria-label="' + t('legend.label') + '">' + legend + '</div>' +
      '<h3>' + t('overview.timelineTitle') + '</h3>' +
      '<ol class="timeline">' + items + '</ol>' + cap(t('overview.timelineCap')) +
      '</section>';
  }

  function renderWhy() {
    var th = t('why.threats');
    var threats = '<div class="grid g2">' +
      '<div class="card"><h4 style="color: var(--ecc-ink)">' + icon('chip') + th[0].t + '</h4><p>' + th[0].p + '</p></div>' +
      '<div class="card"><h4 style="color: var(--ecc-ink)">' + icon('search') + th[1].t + '</h4><p>' + th[1].p + '</p></div></div>';
    var door = '<h3>' + t('why.doorTitle') + '</h3><div class="door">' +
      '<div class="box t-out" style="background: var(--orange-soft)"><b>' + t('why.priv') + '</b><br>' + t('why.privSub') + '</div>' +
      '<div class="arrow" style="color: var(--pqc-ink)">' + t('why.easy') + ' →</div>' +
      '<div class="box" style="background: var(--ecc-soft)"><b>' + t('why.pub') + '</b><br>' + t('why.pubSub') + '</div>' +
      '<div class="arrow" style="color: var(--trip-ink)">← ' + t('why.hard') + '<br><small style="font-weight: 500">' + t('why.hardSub') + '</small></div></div>' +
      cap(t('why.doorCap'));
    var opts = DATA.exposure.map(function (e) {
      return '<button type="button" class="chipbtn" data-exp="' + e.id + '" aria-pressed="' + (state.exposure === e.id) + '">' + t('why.types.' + e.id + '.label') + '</button>';
    }).join('');
    var checker = '<h3>' + t('why.checkerTitle') + '</h3><p class="note">' + t('why.checkerLead') + '</p>' +
      '<div class="seg" role="group" aria-label="' + t('why.checkerTitle') + '">' + opts + '</div>' +
      '<div class="panel" id="expOut" aria-live="polite"></div>' + cap(t('why.checkerCap'));
    var blocks = '<h3>' + t('why.blocksTitle') + '</h3><div class="grid g2">' +
      '<div class="card b-out"><h4 style="color: var(--orange-ink)">' + icon('tree') + t('why.p2mr.t') + '</h4><p>' + t('why.p2mr.p') + '</p></div>' +
      '<div class="card b-pqc"><h4 style="color: var(--pqc-ink)">' + icon('hash') + t('why.shrincs.t') + '</h4><p>' + t('why.shrincs.p') + '</p></div></div>' +
      cap(t('why.blocksCap'));
    return section('why', '<p class="lead">' + t('why.lead') + '</p>' + threats + door + checker + blocks);
  }
  function updateExposure() {
    var e = DATA.exposure.filter(function (x) { return x.id === state.exposure; })[0];
    var out = $('#expOut');
    if (!out) return;
    out.className = 'panel lvl-' + e.level;
    out.innerHTML = '<b class="lvl">' + t('why.levels.' + e.level) + '</b><div class="meter"><i></i><i></i><i></i></div><p>' + t('why.types.' + e.id + '.text') + '</p>';
    $all('[data-exp]').forEach(function (b) { b.setAttribute('aria-pressed', b.getAttribute('data-exp') === state.exposure); });
  }

  function renderDelving() {
    var leafBtn = function (lf) {
      return '<button type="button" class="leaf" data-leaf="' + lf.id + '" aria-pressed="false">' + sigChips(lf.sigs) + '<span>' + t('delving.leaves.' + lf.id) + '</span></button>';
    };
    var pqc = DATA.leaves.filter(function (l) { return l.ver === 'pqc'; }).map(leafBtn).join('');
    var ecc = DATA.leaves.filter(function (l) { return l.ver === 'ecc'; }).map(leafBtn).join('');
    var tree = '<div class="tree">' +
      '<div class="root"><b>' + t('delving.rootLabel') + '</b><br>' + t('delving.rootSub') + '</div><div class="stem"></div>' +
      '<div class="branches">' +
      '<div class="ver pqc"><h4 style="color: var(--pqc-ink)">' + icon('hash') + t('delving.pqcTitle') + '<span class="tag pqc">' + t('delving.permanent') + '</span></h4>' + pqc + '<p class="note" style="color: var(--pqc-ink)">' + t('delving.pqcNote') + '</p></div>' +
      '<div class="ver ecc"><h4 style="color: var(--ecc-ink)">' + icon('curve') + t('delving.eccTitle') + '<span class="tag trip">' + t('delving.canDisable') + '</span></h4>' + ecc +
      '<div class="leaf" style="background: transparent; border: 1px dashed var(--line); cursor: default; color: var(--muted)">' + t('delving.noSecpOnly') + '</div>' +
      '<p class="note" style="color: var(--ecc-ink)">' + t('delving.eccNote') + '</p></div>' +
      '</div></div>';
    var controls = '<div class="controls">' +
      '<label class="switch"><input type="checkbox" class="pqc" id="statefulSw"' + (state.stateful ? ' checked' : '') + '>' + t('delving.statefulToggle') + '</label>' +
      '<label class="switch"><input type="checkbox" id="tripSw"' + (state.tripped ? ' checked' : '') + '>' + t('delving.tripToggle') + '</label>' +
      '<label class="switch" style="gap: 12px">' + t('delving.feeLabel') + ' <input type="range" id="feeRange" min="1" max="200" step="1" value="' + state.feeRate + '"> <b id="feeVal"></b></label></div>';
    var explorer = '<h3>' + t('delving.explorerTitle') + '</h3><p class="note">' + t('delving.explorerHint') + '</p>' + controls + tree +
      '<div class="witness" id="witness" aria-live="polite"></div>' + cap(t('delving.treeCap'));
    var rules = t('delving.rules').map(function (r, i) {
      var c = i === 2 ? 'var(--trip)' : 'var(--orange)';
      return '<div class="card"><span class="num" style="color: ' + c + '">' + (i + 1) + '</span><h4>' + r.t + '</h4><p>' + r.p + '</p></div>';
    }).join('');
    var more = '<div class="grid g2" style="margin-top: 14px">' +
      '<div class="card t-mute"><h4>' + t('delving.whyTaproot.t') + '</h4><p>' + t('delving.whyTaproot.p') + '</p></div>' +
      '<div class="card t-out"><h4>' + t('delving.changed.t') + '</h4><p>' + t('delving.changed.p') + '</p></div></div>';
    var ws = '<div class="card t-out"><h4>' + t('delving.waystone.t') + '</h4><p>' + t('delving.waystone.p') + '</p><ul>' + t('delving.waystone.items').map(function (x) { return '<li>' + x + '</li>'; }).join('') + '</ul></div>' + cap(t('delving.waystone.cap'));
    return section('delving', '<p class="lead">' + t('delving.lead') + '</p>' + ws + explorer + '<h3>' + t('delving.rulesTitle') + '</h3><div class="grid g3">' + rules + '</div>' + more);
  }
  function updateTree() {
    var leaf = DATA.leaves.filter(function (l) { return l.id === state.leaf; })[0];
    $all('[data-leaf]').forEach(function (b) {
      var id = b.getAttribute('data-leaf');
      var lf = DATA.leaves.filter(function (l) { return l.id === id; })[0];
      var off = state.tripped && lf.ver === 'ecc';
      b.classList.toggle('off', off);
      b.disabled = off;
      b.setAttribute('aria-pressed', id === state.leaf);
      b.classList.toggle('hidden-leaf', id !== state.leaf);
    });
    var feeVal = $('#feeVal');
    if (feeVal) feeVal.textContent = t('delving.feeUnit', { n: state.feeRate });
    var w = $('#witness');
    if (!w) return;
    var depth = Math.ceil(Math.log(DATA.leaves.length) / Math.LN2);
    var sigBytes = 0, keyBytes = 0;
    leaf.sigs.forEach(function (s) {
      sigBytes += s === 'shrincs' ? (state.stateful ? DATA.sig.shrincs_sf : DATA.sig.shrincs_sl) : DATA.sig[s];
      keyBytes += DATA.pk[s] + 2;
    });
    var proof = depth * 32 + 1;
    var total = sigBytes + keyBytes + proof;
    var vbytes = total / 4;
    var fee = vbytes * state.feeRate;
    w.innerHTML =
      '<div class="stat"><span>' + t('delving.statRevealed') + '</span><b class="small">' + t('delving.leaves.' + leaf.id) + '</b></div>' +
      '<div class="stat"><span>' + t('delving.statHidden') + '</span><b>' + (DATA.leaves.length - 1) + '</b><span>' + t('delving.statHiddenSub', { n: depth }) + '</span></div>' +
      '<div class="stat"><span>' + t('delving.statWitness') + '</span><b>≈ ' + fmtNum(total) + ' B</b><span>≈ ' + fmtNum(vbytes) + ' vB</span></div>' +
      '<div class="stat"><span>' + t('delving.statFee') + '</span><b>≈ ' + fmtNum(fee) + ' sat</b><span>' + t('delving.statFeeSub') + '</span></div>';
  }

  function renderShrincs() {
    var modes = '<div class="tree"><div class="root" style="background: var(--pqc); color: var(--bg)"><b>' + t('shrincs.keyTitle') + '</b><br>' + t('shrincs.keySub') + '</div><div class="stem"></div>' +
      '<div class="branches">' +
      '<div class="card t-pqc"><h4>' + t('shrincs.stateful.t') + ' <span style="margin-left: auto">' + t('shrincs.stateful.size') + '</span></h4><p>' + t('shrincs.stateful.p') + '</p></div>' +
      '<div class="card t-mute"><h4>' + t('shrincs.stateless.t') + ' <span style="margin-left: auto">' + t('shrincs.stateless.size') + '</span></h4><p>' + t('shrincs.stateless.p') + '</p></div>' +
      '</div></div>' + cap(t('shrincs.modesCap'));
    var controls = '<div class="controls"><div class="seg" role="group" aria-label="' + t('shrincs.scale') + '" style="margin: 0">' +
      '<button type="button" class="chipbtn" data-scale="lin" aria-pressed="' + !state.log + '">' + t('shrincs.linear') + '</button>' +
      '<button type="button" class="chipbtn" data-scale="log" aria-pressed="' + state.log + '">' + t('shrincs.log') + '</button></div>' +
      '<label class="switch" style="gap: 12px">' + t('delving.feeLabel') + ' <input type="range" id="feeRange2" min="1" max="200" step="1" value="' + state.feeRate + '"> <b id="feeVal2"></b></label></div>';
    var bars = '<div class="bars" id="bars">' + DATA.bars.map(function (b) {
      return '<div class="bar"><span>' + t('shrincs.bars.' + b.id) + '</span><div class="track"><div class="fill" data-bar="' + b.id + '" style="background: var(--' + (b.cls === 'mute' ? 'muted' : b.cls) + ')"></div></div><span class="v" data-v="' + b.id + '"></span></div>';
    }).join('') + '</div>';
    var concerns = t('shrincs.concerns').map(function (c) {
      return '<div class="card"><h4>' + c.t + '</h4><p>' + c.p + '</p></div>';
    }).join('');
    return section('shrincs', '<p class="lead">' + t('shrincs.lead') + '</p>' + modes +
      '<h3>' + t('shrincs.sizesTitle') + '</h3>' + controls + bars + cap(t('shrincs.sizesCap')) +
      '<h3>' + t('shrincs.concernsTitle') + '</h3><div class="grid g3">' + concerns + '</div>' + cap(t('shrincs.concernsCap')));
  }
  function updateBars() {
    var max = 7856;
    DATA.bars.forEach(function (b) {
      var pct = state.log ? (Math.log10(b.bytes) / Math.log10(max)) * 100 : (b.bytes / max) * 100;
      var f = $('[data-bar="' + b.id + '"]');
      if (f) f.style.width = pct.toFixed(2) + '%';
      var v = $('[data-v="' + b.id + '"]');
      if (v) v.innerHTML = fmtNum(b.bytes) + ' B<small>≈ ' + fmtNum(b.bytes / 4 * state.feeRate) + ' sat</small>';
    });
    $all('[data-scale]').forEach(function (btn) { btn.setAttribute('aria-pressed', (btn.getAttribute('data-scale') === 'log') === state.log); });
    var fv = $('#feeVal2');
    if (fv) fv.textContent = t('delving.feeUnit', { n: state.feeRate });
  }

  function renderTripwire() {
    var curves = t('tripwire.curves').map(function (c) {
      return '<div class="card t-ecc"><h4>' + icon('curve') + c.t + '</h4><p>' + c.p + '</p><p class="note">' + c.who + '</p></div>';
    }).join('');
    var steps = t('tripwire.steps').map(function (s, i) {
      return '<div class="step s' + (i + 1) + '" data-step="' + (i + 1) + '"><span class="n">' + (i + 1) + '</span><b>' + s.t + '</b><span>' + s.p + '</span></div>';
    }).join('');
    var sim = '<div class="panel"><div class="sim">' + steps + '</div>' +
      '<div class="outputs" aria-label="' + t('tripwire.outputsLabel') + '">' +
      '<span class="utxo" data-utxo="pqc"><span class="dot"></span>' + t('tripwire.utxo.pqc') + '</span>' +
      '<span class="utxo" data-utxo="ecc"><span class="dot"></span>' + t('tripwire.utxo.ecc') + '</span>' +
      '<span class="utxo" data-utxo="legacy"><span class="dot"></span>' + t('tripwire.utxo.legacy') + '</span></div>' +
      '<p id="simLive" aria-live="polite" style="margin-top: 12px; font-weight: 600"></p>' +
      '<div class="btnrow"><button type="button" class="btn" id="simNext">' + t('tripwire.next') + '</button><button type="button" class="btn ghost" id="simReset">' + t('tripwire.reset') + '</button></div></div>';
    var pc = '<div class="grid g2 pc" style="margin-top: 14px">' +
      '<div class="card b-pqc"><h4 style="color: var(--pqc-ink)">' + t('tripwire.forTitle') + '</h4><ul>' + t('tripwire.for').map(function (x) { return '<li><span class="plus">+</span><span>' + x + '</span></li>'; }).join('') + '</ul></div>' +
      '<div class="card b-trip"><h4 style="color: var(--trip-ink)">' + t('tripwire.againstTitle') + '</h4><ul>' + t('tripwire.against').map(function (x) { return '<li><span class="minus">−</span><span>' + x + '</span></li>'; }).join('') + '</ul></div></div>';
    return section('tripwire', '<p class="lead">' + t('tripwire.lead') + '</p>' +
      '<h3>' + t('tripwire.curvesTitle') + '</h3><div class="grid g4">' + curves + '</div>' + cap(t('tripwire.curvesCap')) +
      '<div class="status">' + icon('info') + '<p>' + t('tripwire.dropped') + '</p></div>' +
      '<h3 style="display: flex; gap: 8px; align-items: center">' + icon('zap', ' style="color: var(--trip)"') + t('tripwire.simTitle') + '</h3><p class="note" style="margin-bottom: 12px">' + t('tripwire.simLead') + '</p>' + sim + cap(t('tripwire.simCap')) +
      '<div class="status">' + icon('info') + '<p>' + t('tripwire.notAlarm') + '</p></div>' + pc + cap(t('tripwire.middle')));
  }
  function updateSim() {
    $all('[data-step]').forEach(function (s) { s.classList.toggle('on', +s.getAttribute('data-step') <= state.sim); });
    var ecc = $('[data-utxo="ecc"]');
    if (ecc) ecc.classList.toggle('dead', state.sim >= 3);
    var live = $('#simLive');
    if (live) live.textContent = t('tripwire.live')[state.sim];
    var next = $('#simNext');
    if (next) next.disabled = state.sim >= 4;
  }

  function renderCurves() {
    var C = DATA.curves, tone = { S: 'y', M: 'm', W: 'n' };
    var head = '<tr><th scope="col">' + t('curves.option') + '</th>' + C.cols.map(function (c) {
      return '<th scope="col">' + t('curves.cols.' + c) + '<span class="sub">' + t('curves.colsSub.' + c) + '</span></th>';
    }).join('') + '</tr>';
    var body = C.rows.map(function (r) {
      var sub = r === 'shrincs' ? '<span class="sub">' + t('curves.shrincsSub') + '</span>' : '';
      return '<tr><th scope="row">' + t('curves.rows.' + r) + sub + '</th>' + C.cols.map(function (c, i) {
        var k = C.rating[r].charAt(i);
        return '<td class="' + tone[k] + '"><b>' + t('curves.rating.' + k) + '</b><br>' + t('curves.cells.' + r + '.' + c) + '</td>';
      }).join('') + '</tr>';
    }).join('');
    var nums = t('curves.numbers').map(function (n) { return '<div class="card"><h4>' + n.t + '</h4><p>' + n.p + '</p></div>'; }).join('');
    var views = t('curves.views').map(function (v, i) { return '<div class="card t-ecc"><h4><a href="' + C.viewSrc[i] + '" rel="noopener noreferrer" target="_blank">' + v.who + '</a></h4><p>' + v.p + '</p></div>'; }).join('');
    return section('curves', '<p class="lead">' + t('curves.lead') + '</p>' +
      '<div class="tablewrap"><table class="cmp fat"><thead>' + head + '</thead><tbody>' + body + '</tbody></table></div>' + cap(t('curves.cap')) +
      '<h3>' + t('curves.viewsTitle') + '</h3><div class="grid g2">' + views + '</div>' + cap(t('curves.viewsCap')) +
      '<h3>' + t('curves.numbersTitle') + '</h3><div class="grid g3">' + nums + '</div>');
  }
  function renderFeedback() {
    var topics = ['all', 'leaf', 'curve', 'trip', 'process'].map(function (k) {
      return '<button type="button" class="chipbtn" data-topic="' + k + '" aria-pressed="' + (state.topic === k) + '">' + t('feedback.topics.' + k) + '</button>';
    }).join('');
    var stances = ['all', 'supports', 'opposes', 'alternative'].map(function (k) {
      return '<button type="button" class="chipbtn" data-stance="' + k + '" aria-pressed="' + (state.stance === k) + '">' + t('feedback.stances.' + k) + '</button>';
    }).join('');
    return section('feedback', '<p class="lead">' + t('feedback.lead') + '</p>' +
      '<div class="seg" role="group" aria-label="' + t('feedback.topicLabel') + '">' + topics + '</div>' +
      '<div class="seg" role="group" aria-label="' + t('feedback.stanceLabel') + '">' + stances + '</div>' +
      '<p class="count" id="fbCount" aria-live="polite"></p><div class="fb" id="fbList"></div>' + cap(t('feedback.cap')));
  }
  function updateFeedback() {
    var list = DATA.feedback.filter(function (f) {
      return (state.topic === 'all' || f.topic === state.topic) && (state.stance === 'all' || f.stance === state.stance);
    });
    var el = $('#fbList');
    if (!el) return;
    el.innerHTML = list.map(function (f) {
      return '<div class="fbi"><span class="who">' + f.who + '</span><div class="meta"><span class="st ' + f.stance + '">' + t('feedback.stances.' + f.stance) + '</span><span class="st topic">' + t('feedback.topics.' + f.topic) + '</span></div><p>' + t('feedback.items.' + f.id) + (f.src ? ' <a class="src" href="' + f.src + '" rel="noopener noreferrer" target="_blank">' + t('feedback.source') + '</a>' : '') + '</p></div>';
    }).join('');
    $('#fbCount').textContent = t('feedback.count', { n: list.length, total: DATA.feedback.length });
    $all('[data-topic]').forEach(function (b) { b.setAttribute('aria-pressed', b.getAttribute('data-topic') === state.topic); });
    $all('[data-stance]').forEach(function (b) { b.setAttribute('aria-pressed', b.getAttribute('data-stance') === state.stance); });
  }

  function renderAlternatives() {
    var tabs = DATA.altTabs.map(function (k) {
      return '<button type="button" role="tab" id="tab-' + k + '" aria-controls="panel-' + k + '" aria-selected="' + (state.tab === k) + '" tabindex="' + (state.tab === k ? 0 : -1) + '" data-tab="' + k + '">' + t('alternatives.tabs.' + k) + '</button>';
    }).join('');
    var panels = DATA.altTabs.map(function (k) {
      var p = t('alternatives.' + k);
      var flow = p.flow ? '<div class="flow">' + p.flow.map(function (c) { return c[0] === '+' ? '<b aria-hidden="true">+</b>' : '<span class="chip ' + c[0] + '">' + c[1] + '</span>'; }).join('') + '</div>' : '';
      var blocks = (p.blocks || []).map(function (b) {
        return '<div class="card ' + (b.cls || '') + '"><h4>' + b.t + '</h4>' + (b.p ? '<p>' + b.p + '</p>' : '') + (b.items ? '<ul>' + b.items.map(function (i) { return '<li>' + i + '</li>'; }).join('') + '</ul>' : '') + '</div>';
      }).join('');
      return '<div class="tabpanel" role="tabpanel" id="panel-' + k + '" aria-labelledby="tab-' + k + '"' + (state.tab === k ? '' : ' hidden') + '>' +
        '<h3 style="margin-top: 0">' + p.title + '</h3><p class="meta-line">' + p.meta + '</p>' + flow +
        '<div class="grid g2" style="margin-top: 12px">' + blocks + '</div>' + (p.note ? cap(p.note) : '') + '</div>';
    }).join('');
    return section('alternatives', '<p class="lead">' + t('alternatives.lead') + '</p><div class="tabs" role="tablist" aria-label="' + t('alternatives.title') + '">' + tabs + '</div>' + panels);
  }
  function selectTab(k, focus) {
    state.tab = k;
    $all('[data-tab]').forEach(function (b) {
      var on = b.getAttribute('data-tab') === k;
      b.setAttribute('aria-selected', on);
      b.setAttribute('tabindex', on ? 0 : -1);
      if (on && focus) b.focus();
    });
    $all('.tabpanel').forEach(function (p) { p.hidden = p.id !== 'panel-' + k; });
  }

  function renderCompare() {
    var C = DATA.compare;
    var head = '<tr><th scope="col">' + t('compare.question') + '</th>' + C.cols.map(function (c, i) {
      return '<th scope="col" data-col="' + c + '"' + (i === 0 ? ' class="main"' : '') + '>' + t('compare.cols.' + c) + '</th>';
    }).join('') + '</tr>';
    var body = C.rows.map(function (r) {
      var tones = C.tone[r];
      var same = tones.every(function (x) { return x === tones[0]; }) && r !== 'output' && r !== 'philosophy' && r !== 'status';
      return '<tr data-row="' + r + '"' + (same ? ' data-same="1"' : '') + '><th scope="row">' + t('compare.rows.' + r) + '</th>' + C.cols.map(function (c, i) {
        return '<td data-col="' + c + '" class="' + tones[i] + '">' + t('compare.cells.' + r + '.' + c) + '</td>';
      }).join('') + '</tr>';
    }).join('');
    var prios = Object.keys(C.priorities).map(function (k) {
      return '<button type="button" class="chipbtn" data-prio="' + k + '" aria-pressed="' + !!state.prio[k] + '">' + t('compare.priorities.' + k) + '</button>';
    }).join('');
    var colToggles = C.cols.map(function (c) {
      return '<label class="switch"><input type="checkbox" class="pqc" data-colsw="' + c + '" checked>' + t('compare.colsShort.' + c) + '</label>';
    }).join('');
    return section('compare', '<p class="lead">' + t('compare.lead') + '</p>' +
      '<div class="status" style="margin-bottom: 18px">' + icon('info') + '<p>' + t('compare.common') + '</p></div>' +
      '<p class="note"><b>' + t('compare.prioTitle') + '</b> ' + t('compare.prioLead') + '</p><div class="seg" role="group" aria-label="' + t('compare.prioTitle') + '">' + prios + '</div>' +
      '<div class="controls">' + colToggles + '</div>' +
      '<div class="tablewrap"><table class="cmp" id="cmp"><thead>' + head + '</thead><tbody>' + body + '</tbody></table></div>' +
      '<p class="note" id="prioOut" aria-live="polite" style="margin-top: 10px"></p>' +
      cap(t('compare.cap')));
  }
  function updateCompare() {
    var C = DATA.compare;
    var active = Object.keys(state.prio).filter(function (k) { return state.prio[k]; });
    var matches = C.cols.filter(function (c) {
      return active.length && active.every(function (k) { return C.priorities[k].indexOf(c) >= 0; });
    });
    $all('#cmp [data-col]').forEach(function (cell) {
      var c = cell.getAttribute('data-col');
      cell.classList.toggle('match', cell.tagName === 'TD' && matches.indexOf(c) >= 0);
      cell.classList.toggle('dim', active.length > 0 && matches.indexOf(c) < 0);
    });
    $all('[data-prio]').forEach(function (b) { b.setAttribute('aria-pressed', !!state.prio[b.getAttribute('data-prio')]); });
    var out = $('#prioOut');
    if (out) {
      if (!active.length) out.textContent = '';
      else if (!matches.length) out.textContent = t('compare.noMatch');
      else out.textContent = t('compare.matchOut', { list: matches.map(function (c) { return t('compare.colsShort.' + c); }).join(', ') });
    }
  }

  function renderYou() {
    var steps = t('you.steps').map(function (s, i) {
      var cls = ['t-pqc', 't-out', 't-ecc'][i];
      return '<div class="card ' + cls + '"><span class="num">' + (i + 1) + '</span><h4>' + s.t + '</h4><p>' + s.p + '</p></div>';
    }).join('');
    var watch = t('you.watch').map(function (w, i, arr) {
      return '<div class="card' + (i === arr.length - 1 ? ' t-mute' : '') + '"><h4 style="color: var(--orange-ink)">' + w.t + '</h4><p>' + w.p + '</p></div>';
    }).join('');
    return section('you', '<div class="grid g3">' + steps + '</div>' + cap(t('you.cap')) +
      '<h3>' + t('you.watchTitle') + '</h3><div class="grid g4">' + watch + '</div>' + cap(t('you.watchCap')));
  }

  function renderGlossary() {
    var srcs = DATA.sources.map(function (s) {
      return '<li><a href="' + s[1] + '" rel="noopener noreferrer" target="_blank">' + t('glossary.sources.' + s[0]) + '</a></li>';
    }).join('');
    var log = t('glossary.log').map(function (e) { return '<li><b>' + fmtDate(e.date) + '</b> · ' + e.text + '</li>'; }).join('');
    return section('glossary',
      '<label for="gSearch" class="note">' + t('glossary.searchLabel') + '</label><br><input type="search" class="search" id="gSearch" placeholder="' + t('glossary.placeholder') + '" value="">' +
      '<dl class="gloss" id="gList"></dl><p class="note hide" id="gNone">' + t('glossary.none') + '</p>' +
      '<h3>' + t('glossary.sourcesTitle') + '</h3><ul class="sources">' + srcs + '</ul>' +
      '<h3>' + t('glossary.logTitle') + '</h3><ul class="sources" style="columns: 1">' + log + '</ul>');
  }
  function updateGlossary() {
    var q = state.gloss.trim().toLowerCase();
    var terms = t('glossary.terms').filter(function (x) { return !q || (x[0] + ' ' + x[1]).toLowerCase().indexOf(q) >= 0; });
    var el = $('#gList');
    if (!el) return;
    el.innerHTML = terms.map(function (x) { return '<div><dt>' + x[0] + '</dt><dd>' + x[1] + '</dd></div>'; }).join('');
    $('#gNone').classList.toggle('hide', terms.length > 0);
  }

  /* ---------- Page assembly ---------- */

  function render() {
    var lang = state.lang;
    document.documentElement.lang = lang;
    document.title = t('meta.title');
    var md = $('meta[name="description"]');
    if (md) md.setAttribute('content', t('meta.description'));
    $all('[data-i18n]').forEach(function (el) { el.textContent = t(el.getAttribute('data-i18n')); });
    $('#langSwitch').setAttribute('aria-label', t('ui.language'));
    $('#themeBtn').setAttribute('aria-label', t('ui.theme'));
    $('#printBtn').setAttribute('aria-label', t('ui.print'));
    $('#toc').setAttribute('aria-label', t('ui.sections'));
    $all('#langSwitch button').forEach(function (b) { b.setAttribute('aria-pressed', b.getAttribute('data-lang') === lang); });

    $('#toc').innerHTML = '<ol>' + DATA.sections.map(function (id) {
      return '<li><a href="#' + id + '" data-toc="' + id + '">' + t('ui.toc.' + id) + '</a></li>';
    }).join('') + '</ol>';

    $('#main').innerHTML = renderOverview() + renderWhy() + renderDelving() + renderShrincs() + renderTripwire() + renderCurves() +
      renderFeedback() + renderAlternatives() + renderCompare() + renderYou() + renderGlossary();

    $('#foot').innerHTML = '<span>' + t('ui.footer', { date: fmtDate(DATA.updated) }) + '</span><span>' + t('ui.license') + ' · <a href="https://github.com/theDavidCoen/bitcoin-pq-proposals" rel="noopener noreferrer">' + t('ui.source') + '</a></span>';

    updateExposure(); updateTree(); updateBars(); updateSim(); updateFeedback(); updateCompare(); updateGlossary();
    var gs = $('#gSearch'); if (gs) gs.value = state.gloss;
    spy();
  }

  function setLang(lang, push) {
    if (LANGS.indexOf(lang) < 0) lang = 'en-US';
    state.lang = lang;
    store('pq-lang', lang);
    if (push && window.history && history.replaceState) {
      var u = new URL(window.location.href);
      u.searchParams.set('lang', lang);
      history.replaceState(null, '', u.toString());
    }
    render();
  }

  function detectLang() {
    try {
      var q = new URL(window.location.href).searchParams.get('lang');
      if (q) {
        var m = LANGS.filter(function (l) { return l.toLowerCase() === q.toLowerCase() || l.split('-')[0] === q.toLowerCase(); })[0];
        if (m) return m;
      }
    } catch (e) {}
    var saved = load('pq-lang');
    if (saved && LANGS.indexOf(saved) >= 0) return saved;
    var nav = (navigator.languages || [navigator.language || 'en']).map(function (x) { return x.toLowerCase().split('-')[0]; });
    for (var i = 0; i < nav.length; i++) {
      if (nav[i] === 'it') return 'it';
      if (nav[i] === 'es') return 'es';
      if (nav[i] === 'en') return 'en-US';
    }
    return 'en-US';
  }

  /* ---------- Events (delegated, so they survive re-renders) ---------- */

  function bind() {
    document.addEventListener('click', function (e) {
      var el = e.target.closest('button, [data-leaf]');
      if (!el) return;
      if (el.matches('#langSwitch button')) return setLang(el.getAttribute('data-lang'), true);
      if (el.id === 'themeBtn') {
        var dark = document.documentElement.getAttribute('data-theme') === 'dark';
        if (dark) document.documentElement.removeAttribute('data-theme'); else document.documentElement.setAttribute('data-theme', 'dark');
        store('pq-theme', dark ? 'light' : 'dark');
        return;
      }
      if (el.id === 'printBtn') return window.print();
      if (el.hasAttribute('aria-controls') && el.closest('.timeline')) {
        var open = el.getAttribute('aria-expanded') === 'true';
        el.setAttribute('aria-expanded', !open);
        document.getElementById(el.getAttribute('aria-controls')).hidden = open;
        return;
      }
      if (el.hasAttribute('data-exp')) { state.exposure = el.getAttribute('data-exp'); return updateExposure(); }
      if (el.hasAttribute('data-leaf') && !el.disabled) { state.leaf = el.getAttribute('data-leaf'); return updateTree(); }
      if (el.hasAttribute('data-scale')) { state.log = el.getAttribute('data-scale') === 'log'; return updateBars(); }
      if (el.id === 'simNext') { state.sim = Math.min(4, state.sim + 1); return updateSim(); }
      if (el.id === 'simReset') { state.sim = 0; return updateSim(); }
      if (el.hasAttribute('data-topic')) { state.topic = el.getAttribute('data-topic'); return updateFeedback(); }
      if (el.hasAttribute('data-stance')) { state.stance = el.getAttribute('data-stance'); return updateFeedback(); }
      if (el.hasAttribute('data-tab')) return selectTab(el.getAttribute('data-tab'));
      if (el.hasAttribute('data-prio')) { var k = el.getAttribute('data-prio'); state.prio[k] = !state.prio[k]; return updateCompare(); }
    });
    document.addEventListener('keydown', function (e) {
      var tab = e.target.closest && e.target.closest('[data-tab]');
      if (!tab || (e.key !== 'ArrowRight' && e.key !== 'ArrowLeft')) return;
      var i = DATA.altTabs.indexOf(state.tab);
      i = (i + (e.key === 'ArrowRight' ? 1 : -1) + DATA.altTabs.length) % DATA.altTabs.length;
      selectTab(DATA.altTabs[i], true);
      e.preventDefault();
    });
    document.addEventListener('input', function (e) {
      var el = e.target;
      if (el.id === 'feeRange' || el.id === 'feeRange2') {
        state.feeRate = +el.value;
        var other = $(el.id === 'feeRange' ? '#feeRange2' : '#feeRange');
        if (other) other.value = el.value;
        updateTree(); updateBars();
      } else if (el.id === 'gSearch') {
        state.gloss = el.value; updateGlossary();
      }
    });
    document.addEventListener('change', function (e) {
      var el = e.target;
      if (el.id === 'statefulSw') { state.stateful = el.checked; updateTree(); }
      else if (el.id === 'tripSw') {
        state.tripped = el.checked;
        if (state.tripped) {
          var cur = DATA.leaves.filter(function (l) { return l.id === state.leaf; })[0];
          if (cur.ver === 'ecc') state.leaf = 's';
        }
        updateTree();
      } else if (el.hasAttribute('data-colsw')) {
        var c = el.getAttribute('data-colsw');
        $all('#cmp [data-col="' + c + '"]').forEach(function (cell) { cell.classList.toggle('hidecol', !el.checked); });
      }
    });
    window.addEventListener('scroll', spy, { passive: true });
  }

  var spyTick = false;
  function spy() {
    if (spyTick) return;
    spyTick = true;
    window.requestAnimationFrame(function () {
      spyTick = false;
      var h = document.documentElement;
      var pct = (h.scrollTop / Math.max(1, h.scrollHeight - h.clientHeight)) * 100;
      var bar = $('#progress');
      if (bar) bar.style.width = pct + '%';
      var current = DATA.sections[0];
      DATA.sections.forEach(function (id) {
        var s = document.getElementById(id);
        if (s && s.getBoundingClientRect().top < 140) current = id;
      });
      $all('[data-toc]').forEach(function (a) {
        var on = a.getAttribute('data-toc') === current;
        a.classList.toggle('active', on);
        if (on) a.setAttribute('aria-current', 'true'); else a.removeAttribute('aria-current');
      });
    });
  }

  bind();
  setLang(detectLang(), false);
})();
