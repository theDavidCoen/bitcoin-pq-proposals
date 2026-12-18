/* English (US). CC0 1.0. Strings may contain simple inline HTML (<b>, <i>, <em>). */
window.PQ_I18N = window.PQ_I18N || {};
window.PQ_I18N['en-US'] = {
  meta: {
    title: 'Bitcoin post-quantum upgrade proposals: an interactive guide',
    description: 'A neutral, interactive guide to the December 2026 proposals for a Bitcoin post-quantum cryptography upgrade.'
  },
  ui: {
    skip: 'Skip to content',
    brand: 'Bitcoin PQ proposals',
    language: 'Language',
    theme: 'Toggle dark mode',
    print: 'Print or save as PDF',
    sections: 'Sections',
    footer: 'Living guide · updated {date} · not investment advice',
    license: 'Public domain (CC0 1.0)',
    source: 'Source on GitHub',
    toc: {
      overview: 'Overview', why: 'Why upgrade', delving: 'The Delving design', shrincs: 'SHRINCS signatures',
      tripwire: 'Curves and Tripwire', curves: 'Fat curves', feedback: 'Community feedback', alternatives: 'Alternatives',
      compare: 'Comparison', you: 'What it means for you', glossary: 'Glossary and sources'
    }
  },
  sigNames: { shrincs: 'SHRINCS (hash-based)', p521: 'P-521 (elliptic curve)', secp: 'secp256k1 (elliptic curve)' },
  legend: { label: 'Colour code', pqc: 'Hash-based (SHRINCS)', ecc: 'Elliptic curve', trip: 'Tripwire or switch-off', out: 'Output structure' },

  overview: {
    pill: 'Living guide · updated {date}',
    title: 'Bitcoin\'s post-quantum upgrade: <em>the proposals on the table</em>',
    lead: 'A neutral, interactive guide for technically curious Bitcoin users. What is being proposed, where the designs agree, where they differ, and what is still being argued.',
    status: '<b>Status in one line:</b> everything here is a <b>proposal or draft</b>. Nothing is activated, nothing is merged into Bitcoin Core, and no December proposal freezes existing coins. Draft consensus BIPs from the main group are targeted for <b>end of January 2027</b>. On 17 Dec the main group revised its design as <b>Waystone</b>, dropping the Tripwire.',
    timelineTitle: 'How December 2026 unfolded',
    timelineCap: 'Click an event for more detail. Dates are publication dates on Delving Bitcoin, GitHub and hashcover.org.',
    timeline: {
      dec3: { title: 'Joint statement.', text: 'Nine developers make post-quantum signatures their top priority.', more: 'Antoine Poinsot, Cory Fields, Greg Sanders, Jonas Nick, Matt Corallo, Michael Ford, Murch, Pieter Wuille and Tim Ruffing, signing as individuals, said they aim to draft proposals by the end of January 2027.' },
      dec7: { title: '"Design for a Bitcoin cryptography upgrade".', text: 'Posted on Delving Bitcoin for a group of ten.', more: 'A new P2MR-style output with SHRINCS as the permanent foundation, an optional P-521 elliptic curve, separate leaf versions and a mandatory Tripwire. The stated trigger is claimed, unpublished progress against elliptic-curve maths, not quantum computers.' },
      dec8: { title: '200+ replies.', text: 'Pushback on dropping secp256k1, the mandatory Tripwire and SHRINCS\'s stateful mode.', more: 'After feedback led by James O\'Beirne and others, secp256k1 was added back as an extra signature inside hybrid options. A secp256k1-only path is still excluded.' },
      dec9: { title: 'LNP/BP "Simply Modernized".', text: 'Maxim Orlovsky proposes a minimal design with Decaf448 and no Tripwire.', more: 'One leaf version, a SHRINCS opcode, Decaf448 Schnorr opcodes, and every existing secp256k1 rule kept.' },
      dec10: { title: 'SHRINCS BIP, Hashcover, two-phase plan.', text: 'Three publications in one day.', more: 'The SHRINCS signature BIP opened as bitcoin/bips PR #2407. Hashcover proposed only P2MR plus a SHRINCS opcode. A Delving user (pyth) proposed securing now and enforcing new signatures only if needed.' },
      dec11: { title: 'P2ST BIP draft and a three-tier path.', text: 'LNP/BP posts a leaner alternative to BIP-360\'s P2MR output; Brandon Black maps a path beyond Hashcover.', more: 'Pay-to-Script-Tree drops Taproot leftovers (annex, leaf version byte, control block) and raises size limits enough for SHRINCS. The same day, Brandon Black (reardencode) proposed three independent soft forks: Hashcover first, then larger Koblitz curves, then opt-in tripwire opcodes.' },
      dec12: { title: 'Lightning and wallet follow-ups.', text: 'Hybrid post-quantum Lightning channels, and SHRINCS keys from a seed.', more: 'roasbeef sketched channels that pair MuSig2 signatures with stateful SHRINCS in every spending path. 21Fruits asked how to derive SHRINCS keys from a BIP39 seed, since a restored key cannot restore its counter.' },
      dec14: { title: 'Three new ideas on Delving.', text: 'A gated output, hidden post-quantum delegation, and SHRINCS subaccounts.', more: 'Connoravila1 proposed P2QOP, an output pairing a gated Schnorr key with a hash-based one-time key and no Tripwire. moonsettler suggested committing to a post-quantum key inside the EC private key. Sjors Provoost drafted a BIP for SHRINCS subaccounts so a restored wallet can keep signing statefully.' },
      dec15: { title: 'SHRINCS gets a BIP number.', text: 'The SHRINCS draft is numbered BIP-363.', more: 'The draft in bitcoin/bips PR #2407 now carries BIP number 363 (status Draft, assigned 15 Dec 2026). The PR is still open and not merged. The same revision caps the stateful index at 32 bits to match the security proof and requires signers to save the updated counter before signing.' },
      dec17: { title: 'Waystone.', text: 'The main design is revised: one leaf type and no Tripwire.', more: 'Pieter Wuille moved the discussion to a new Delving topic. The new output is P2MR with a single leaf type; a prefix byte on each public key selects P-521, SHRINCS, a hybrid of the two, or any of these plus secp256k1. secp256k1 alone is still excluded, and a SHRINCS backup path is no longer required. Early replies welcome dropping the Tripwire; some still ask for a standalone secp256k1 option, and a few regret losing the Tripwire.' }
    }
  },

  why: {
    eyebrow: 'Background', title: 'Why upgrade now, and what is exposed?',
    lead: 'Bitcoin signatures rely on elliptic-curve maths. Two kinds of threat could weaken it, on very different timelines.',
    threats: [
      { t: 'Threat 1: quantum computers', p: 'A large, fault-tolerant quantum computer running <b>Shor\'s algorithm</b> could turn a visible public key back into its private key. No such machine is publicly known to exist today.' },
      { t: 'Threat 2: classical maths', p: 'The December push followed <b>claimed, unpublished</b> weaknesses in elliptic-curve maths reported by AI labs, who say it is not an immediate threat. secp256k1 remains unbroken in public.' }
    ],
    doorTitle: 'The one-way door that keeps coins safe',
    priv: 'Private key', privSub: 'a secret number', pub: 'Public key', pubSub: 'a point on the curve',
    easy: 'easy', hard: 'reverse: infeasible today', hardSub: 'possible if ECC breaks',
    doorCap: 'Signatures depend on it being impossible to go from public key back to private key. A break in elliptic-curve maths opens that door.',
    checkerTitle: 'Exposure checker',
    checkerLead: 'Pick an output type to see when its public key becomes visible.',
    checkerCap: 'Simplified. Exposure depends on output type and on whether an address has ever been reused.',
    levels: { high: 'Public key visible now', medium: 'Visible only when you spend', low: 'Hidden behind a hash, plus a post-quantum path' },
    types: {
      p2tr: { label: 'Taproot (bc1p…)', text: 'The address itself contains a tweaked public key. Anyone can see it today, before you ever spend.' },
      reused: { label: 'Reused address', text: 'Once you spend from an address, its public key is on-chain forever. Any coins still sitting there are exposed.' },
      p2pk: { label: 'Early pay-to-pubkey', text: 'The oldest outputs (many from 2009 to 2010) put the raw public key straight on-chain.' },
      p2wpkh: { label: 'SegWit (bc1q…), unused', text: 'Only a hash is visible. The key appears when you spend, for a few minutes in the mempool, and then on-chain.' },
      p2pkh: { label: 'Legacy (1… / 3…), unused', text: 'Same as SegWit v0: a hash until you spend. Multisig scripts behave the same way.' },
      p2mr: { label: 'Proposed P2MR', text: 'Only a Merkle root is visible. Spending reveals one script, and that script can use a hash-based signature.' }
    },
    blocksTitle: 'Two building blocks almost everyone agrees on',
    p2mr: { t: 'P2MR output (BIP-360)', p: '<b>Pay-to-Merkle-Root.</b> Like Taproot, but without the key path. The address commits only to a 32-byte hash of a tree of scripts. No public key is visible until you spend.' },
    shrincs: { t: 'SHRINCS signatures', p: '<b>Hash-based.</b> Security rests only on SHA-256, which Bitcoin already trusts for mining and addresses. Quantum computers give only a modest speed-up against hashes.' },
    blocksCap: 'The disagreements are about what goes alongside these two pieces, not about the pieces themselves.'
  },

  delving: {
    eyebrow: 'Main proposal', title: '"Design for a Bitcoin cryptography upgrade", now Waystone',
    lead: 'Posted on Delving Bitcoin on <b>7 Dec 2026</b>. Ten authors: Antoine Poinsot, Pieter Wuille, Matt Corallo, Jonas Nick, Tim Ruffing, Greg Sanders, Cory Fields, Michael Ford, Murch and "Andrew". Target: draft BIPs with code by end of January 2027.',
    explorerTitle: 'Try it: spend from a P2MR output (7 Dec design)',
    explorerHint: 'Click a leaf to spend through it. Only that leaf is revealed; the others stay hidden behind hashes. Switch modes and fee rate to see the cost.',
    statefulToggle: 'SHRINCS stateful mode',
    tripToggle: 'Tripwire triggered',
    feeLabel: 'Fee rate',
    feeUnit: '{n} sat/vB',
    rootLabel: 'New SegWit output (P2MR-style)',
    rootSub: 'address = witness version + <code>32-byte Merkle root</code>',
    pqcTitle: 'PQC leaf version', eccTitle: 'ECC leaf version',
    permanent: 'Permanent', canDisable: 'Can be disabled',
    leaves: { s: 'SHRINCS alone', sp: 'SHRINCS + P-521', spk: 'SHRINCS + P-521 + secp256k1', p: 'P-521 alone', pk: 'P-521 + secp256k1' },
    noSecpOnly: 'No secp256k1-only option',
    pqcNote: 'Every option needs a valid SHRINCS signature. Never switched off.',
    eccNote: 'Small signatures and xpub-style key derivation while curves stay secure.',
    statRevealed: 'Leaf revealed', statHidden: 'Leaves kept private', statHiddenSub: '{n} sibling hashes of 32 B',
    statWitness: 'Witness size', statFee: 'Rough fee for this input', statFeeSub: 'signatures, keys and proof only',
    treeCap: 'One output can hold leaves of both versions. S = SHRINCS, P = P-521, k = secp256k1; hybrids need every listed signature. Sizes are estimates for a five-leaf tree and exclude the rest of the transaction.',
    rulesTitle: 'Three rules of the 7 Dec design',
    rules: [
      { t: 'Always a SHRINCS path (dropped 17 Dec)', p: 'Wallets must give every output a SHRINCS spending path, so coins stay spendable if ECC leaves are switched off.' },
      { t: 'Reveal only what you use', p: 'Spending shows one leaf plus short hashes. Unused leaves stay private and cost nothing on-chain.' },
      { t: 'Tripwire built in (dropped 17 Dec)', p: 'A consensus rule switches ECC leaves off if a P-521 test point is ever cracked. See section 05.' }
    ],
    whyTaproot: { t: 'Why not just extend Taproot?', p: 'SegWit caps witness programs at 40 bytes, and a Taproot-style key without secp256k1 would not fit. Separate leaf versions also make "switch off ECC" easy to define per leaf rather than per opcode.' },
    changed: { t: 'What changed after feedback', p: 'The first version had no secp256k1 at all. After pushback, secp256k1 was added as an <b>extra</b> signature in hybrids. A secp256k1-only path is still excluded, because the goal is to migrate away from it. On 17 Dec, Waystone dropped the Tripwire and the required SHRINCS path, and replaced the two leaf versions with one leaf type.' },
    waystone: { t: 'Update, 17 Dec 2026: the design becomes Waystone', p: 'Pieter Wuille posted the authors’ revised design as a new Delving topic, <a href="https://delvingbitcoin.org/t/3789" rel="noopener noreferrer" target="_blank">Waystone</a>: <a href="https://delvingbitcoin.org/t/3789/1" rel="noopener noreferrer" target="_blank">“The most important change is the removal of Tripwire and expected disabling.”</a>', items: ['<b>Output:</b> P2MR (BIP-360) with a single leaf type for scripts, following the BIP-342 (Tapscript) rules and opcodes.', '<b>Key types:</b> a prefix byte on each public key selects P-521 Schnorr (66-byte keys, 131-byte signatures), SHRINCS (BIP-363), a P-521 + SHRINCS hybrid, or any of these with an added secp256k1 signature.', '<b>secp256k1</b> works only inside hybrids, so any bc1z address would be safe against a weakened secp256k1.', '<b>No Tripwire</b> and no required SHRINCS backup path. An opt-in Tripwire could return later as a separate leaf type, or through ideas such as Miner Lockdown or SCRAM.'], cap: 'The explorer and the three rules below show the 7 Dec design, kept for reference. The Waystone post gives no timeline.' }
  },

  shrincs: {
    eyebrow: 'BIP-363 · bitcoin/bips PR #2407', title: 'SHRINCS: hash-based signatures for Bitcoin',
    lead: '"Shrunken SPHINCS". Opened on <b>10 Dec 2026</b> by conduition for a working group: Mike Casey, Ethan Heilman, Mikhail Kudinov, Oleksandr Kurbatov, Boris Nagaev, Jonas Nick and remix7531. Numbered <b>BIP-363</b> (Draft) on <b>15 Dec 2026</b>; the PR is still open and not merged.',
    keyTitle: 'One 48-byte public key', keySub: 'built only from SHA-256',
    stateful: { t: 'Stateful mode', size: 'from 548 B', p: 'Small signatures, but the wallet must remember a counter of how many times it has signed. Reusing a count is unsafe.' },
    stateless: { t: 'Stateless mode', size: 'up to 5,777 B', p: 'No counter needed. Safe after restoring a seed or across many devices. About ten times larger, so higher fees.' },
    modesCap: 'Both modes sign for the same key. The latest BIP text no longer calls stateful "primary" and stateless a "fallback" (<a href="https://github.com/bitcoin/bips/pull/2407" rel="noopener noreferrer" target="_blank">PR #2407</a>). The 15 Dec revision caps the stateful index at 32 bits to match the security proof (largest stateful signature now 4,615 B) and requires signers to save the updated counter before signing.',
    sizesTitle: 'How big is a signature, and what does it cost?',
    scale: 'Chart scale', linear: 'Linear scale', log: 'Log scale',
    bars: { secp: 'secp256k1 Schnorr (today)', p521: 'P-521 signature', sf: 'SHRINCS stateful (min)', sl: 'SHRINCS stateless (max)', slh: 'NIST SLH-DSA-128s' },
    sizesCap: 'Bytes per signature, and the fee for those bytes alone at the chosen rate (witness bytes count as ¼ vbyte). SHRINCS signs and verifies like FIPS 205, so post-quantum HSMs could support it.',
    concernsTitle: 'Open questions raised in review',
    concerns: [
      { t: 'Backups', p: 'A wallet restored from seed cannot trust its counter, so it must use big stateless signatures. Ava Chow called stateful mode a penalty on self-custody.' },
      { t: 'Privacy', p: 'Counters and static keys may let observers link spends together (bitgould).' },
      { t: 'No xpubs', p: 'There is no BIP32-style public derivation, so HD multisig gets harder (SomberNight).' },
      { t: 'Many devices', p: 'Two devices signing for one key risk reusing a count. One leaf per device may be needed (weikengchen).' },
      { t: 'A young scheme', p: 'How much independent cryptanalysis has it had, and does any HSM support it yet? (rijndael)' },
      { t: 'One assumption', p: 'All security rests on SHA-256 alone; a hash break would hit everything at once (Polyomino).' }
    ],
    concernsCap: 'Concerns from the Delving thread, paraphrased. None is resolved yet.'
  },

  tripwire: {
    eyebrow: 'The two hottest debates', title: 'Which curve? And what is the Tripwire?',
    lead: 'Every elliptic curve falls to a large quantum computer. A bigger curve only buys time against classical attacks, which is why the choice is contested.',
    curvesTitle: 'Elliptic curves being discussed',
    curves: [
      { t: 'secp256k1', p: 'Bitcoin\'s curve today. Audited library; powers Schnorr, MuSig2 and Lightning.', who: 'Kept by Hashcover and LNP/BP. Hybrid-only in the Delving design.' },
      { t: 'P-521', p: 'Largest standard NIST prime curve. HSM and hardware support; BIP32 derivation works.', who: 'Delving pick. Doubts: NIST origin, about 3.6× secp256k1\'s verification cost per byte (early estimate, Greg Sanders).' },
      { t: 'Decaf448', p: 'Non-NIST, above 256 bits, and supports Schnorr for MuSig, FROST and PTLCs.', who: 'LNP/BP (Maxim Orlovsky) pick.' },
      { t: 'A bigger Koblitz curve', p: 'A larger relative of today\'s curve, such as secp512k1.', who: 'Floated by benthecarman and Hashcover. Would be new and unproven.' }
    ],
    curvesCap: 'Bigger curves resist classical attacks longer; none resists a large quantum computer.',
    simTitle: 'Tripwire simulator',
    simLead: 'Step through how the Tripwire in the 7 Dec design would have worked if someone proved they could break P-521.',
    dropped: '<b>Dropped from the main design on 17 Dec.</b> Waystone removes the Tripwire and the expectation that ECC leaves will be disabled. The authors say an opt-in Tripwire could come back later as a separate leaf type, or through Miner Lockdown or SCRAM-style ideas. The simulator below shows how the 7 Dec version would have worked.',
    steps: [
      { t: 'Test point fixed', p: 'Consensus names a P-521 "nothing-up-my-sleeve" point. Nobody knows its private key.' },
      { t: 'Someone signs for it', p: 'Only possible if P-521\'s maths is solved, by quantum or classical means.' },
      { t: 'ECC leaves off', p: 'From the next block, ECC leaf versions in the new output stop working.' },
      { t: 'Exit via SHRINCS', p: 'Coins remain spendable through their mandatory SHRINCS leaf.' }
    ],
    outputsLabel: 'Example coins',
    utxo: { pqc: 'P2MR coin via SHRINCS leaf', ecc: 'P2MR coin via P-521-only leaf', legacy: 'Old bc1q / bc1p coin' },
    live: [
      'Normal operation: every leaf works.',
      'The rule is set when the soft fork activates. It is not expected to ever fire.',
      'A valid signature for the NUMS point appears in a block.',
      'ECC leaves in the new output are now invalid. Old output types are not affected by the Tripwire.',
      'The owner spends through the SHRINCS leaf. No coins are lost if the wallet followed the rules.'
    ],
    next: 'Next step', reset: 'Reset',
    simCap: 'The Tripwire only affects coins in the new output type. Old outputs (bc1q, bc1p, legacy) are untouched by it.',
    notAlarm: '<b>Not a security alarm.</b> A thief with a working attack would steal quietly rather than trip it. Pieter Wuille describes it as a commitment device: a later switch-off of ECC leaves is <i>expected</i> from day one, so it cannot be called confiscation. The idea traces to Tadge Dryja and Wuille\'s June 2026 mailing-list post "Giving teeth to expected EC disabling".',
    forTitle: 'The case for it',
    for: ['Forces every wallet to build a SHRINCS path now.', 'Removes future "is disabling theft?" fights for this output.', 'An opt-in version might see too little uptake (Wuille).'],
    againstTitle: 'The case against it',
    against: ['Novel and complex; too close to coin-freeze debates (Hashcover, calle).', 'Consensus has never stopped people creating risky scripts (Shinobi).', 'Could push everyone onto large SHRINCS witnesses at once.'],
    middle: 'Middle-ground ideas: an opt-in Tripwire that wallets enable by default (Salvatore Ingala), or an opt-in Tripwire opcode (benthecarman, Erick Cestari).'
  },

  feedback: {
    eyebrow: 'Delving and beyond, 7 to 18 Dec', title: 'What the community is saying',
    lead: 'Filter by topic and stance. Positions are paraphrased from public posts and may have evolved since. Each card links to the post it summarizes.',
    topicLabel: 'Topic', stanceLabel: 'Stance',
    topics: { all: 'All topics', leaf: 'Leaf versions', curve: 'P-521 vs secp256k1', trip: 'Tripwire', process: 'Process and wallets' },
    stances: { all: 'All stances', supports: 'Supports', opposes: 'Opposes', alternative: 'Alternative' },
    count: 'Showing {n} of {total} positions',
    source: 'Source',
    cap: '"Supports" and "opposes" refer to that element of the main design (Waystone from 17 Dec; for the Tripwire topic, to having a Tripwire), not to the whole upgrade. Names are as used on Delving Bitcoin.',
    items: {
      wuille_leaf: 'Switching off elliptic curves is much easier to reason about per script leaf than per opcode.',
      ingala_leaf: 'Encode the signature scheme, and whether a Tripwire applies, in a key prefix instead of creating diverging Script versions.',
      conduition: 'CHECKSIGMUX: a prefix byte in leaf version 0xc2 selects the signature scheme or hybrid.',
      moonsettler: 'Reuse CHECKSIG and route by public-key length rather than adding new opcodes.',
      cmd: 'P2MR and SHRINCS are good; hybrids and the Tripwire are unnecessary and can be written as scripts.',
      stewart: 'Keep the Tapscript tree structure and hash the SHRINCS key to fit the 40-byte limit.',
      jkczyz: 'Clever hybrid leaves already allow a SHRINCS-only or secp256k1-only spend, at a higher cost.',
      obeirne: 'Many users would be wary of migrating without secp256k1. His feedback led to the secp256k1 hybrid options.',
      secp_group: 'Allow secp256k1, at least as an opt-in hedge. A SHRINCS + secp256k1 hybrid is not weaker, and libsecp256k1 is already audited.',
      shehzan: 'A standalone secp256k1 leaf lets wallets migrate without new signing code; no break of secp256k1 has been shown.',
      roasbeef: 'Defends P-521 for HSM and hardware-wallet support, while flagging nonce-bias and BIP32 porting concerns.',
      weikeng: 'Supports P-521 as a newer curve; warns that multi-device stateful signing needs one leaf per device.',
      carman_curve: 'Asked why not use a custom curve such as secp512k1 rather than a NIST curve.',
      sanders: 'Early numbers suggest P-521 verification costs about 3.6× secp256k1 per byte.',
      wuille_trip: 'The Tripwire makes a later P-521 switch-off expected rather than confiscatory; an opt-in version would see too little adoption.',
      black: 'The mandatory Tripwire alone is reason not to migrate to the new output.',
      shinobi: 'Consensus rules have never been used to stop users creating insecure scripts.',
      calle_trip: 'Disabling is too close to confiscation; tone down the disabling language.',
      carman_trip: 'Separate opcodes per signature scheme, plus an opt-in Tripwire opcode.',
      ingala_trip: 'Make the Tripwire opt-in, but on by default in wallets.',
      linus: 'Asked for a zero-knowledge proof of the claimed break; unverified emergency claims could be an attack on Bitcoin\'s social layer.',
      posner: 'Ship a first soft fork with only P2MR and SHRINCS; decide on curves later.',
      pyth: 'Activating in early 2027 is not serious, given the review, implementation and wallet work required.',
      chow: 'Doubts a wallet restored from backup can safely use stateful signatures, and sees the stateful component as “essentially a penalty for self custody”.',
      bitgould: 'Static SHRINCS keys and signing counters could link spends and hurt privacy.',
      maredia_dec: 'Evan and Shehzan Maredia still ask for a secp256k1-only leaf. Pieter Wuille replied that the goal is to move off secp256k1.',
      zipkin: 'An even smaller start: a P-521-only output with no Tripwire and no SHRINCS, leaving post-quantum to a later fork.',
      gould_shared: 'A SHRINCS leaf shared across outputs could link spends and hurt privacy.',
      poinsot_cache: 'Floated a signature cache to cap the validation time of large SHRINCS signatures.',
      sipa_scope: 'Co-author. Argues a full move to post-quantum signatures is not practical today: “Really this proposal should be seen as a “migration to secp521r1, with SHRINCS backups”.”',
      towns_scram: 'Says the Tripwire mostly serves future soft-fork proposers rather than users, and that disabling a spending path would almost certainly be confiscatory. Sketches an opt-in "SCRAM" circuit breaker instead.',
      zucco_urgency: '“I consider the sense of urgency entirely misguided, if not manufactured.” Explains why his ranking of the fat curves differs from Peter Zafonte’s article, weighing P-521’s weaknesses heavily.',
      carman_way: 'Fully supports Waystone and welcomes how the feedback was taken up.',
      specter_trip: 'Still favors a Tripwire, expecting it to push wallets to add a SHRINCS fallback, but accepts Waystone without it.',
      thestack_trip: 'Doubted that effectively requiring a SHRINCS path would work, since wallets might stay on secp256k1. Fine with dropping the Tripwire or making it opt-in or opt-out, though opt-in could fingerprint wallets.',
      zkchesterton: 'Main objection to Waystone: no standalone secp256k1 option. Wants secp256k1 for everyday spending, with the other branches as backup.',
      dario_k1: 'Supports dropping the Tripwire and using P-521 Schnorr, but still disagrees with excluding standalone secp256k1.',
      black_hybrids: 'Calls Waystone a dramatic improvement, and asks to drop the mandatory key hybrids in favor of three key types.',
      vukolic: 'Suggests a separate bc1k address type for standalone secp256k1 in P2MR, leaving bc1z for hybrids.',
      sorpaas: 'Notes that a standalone secp256k1 spend is already possible in Waystone by pairing it with a well-known anyone-can-spend P-521 key; ACKs the proposal.',
      panicfarm: 'Calls dropping the Tripwire and doubling down on elliptic curves reckless, given sub-exponential progress against ECC.',
      moonsettler_way: 'Says Waystone meets the minimal requirements, but still questions the 5,777-byte stateless signatures.',
      edil: 'Finds dropping the Tripwire reasonable, but sees the lack of any cryptographic deprecation mechanism as a long-term mistake.'
    }
  },

  alternatives: {
    eyebrow: 'Other designs', title: 'Alternatives and related proposals',
    lead: 'Most alternatives keep P2MR and SHRINCS, keep secp256k1 fully usable, and drop the Tripwire. Pick a tab.',
    tabs: { hashcover: 'Hashcover', lnpbp: 'LNP/BP', twophase: 'Two-phase', stark: 'STARKs', more: 'Other ideas', bips: 'BIP-360 / 361' },
    hashcover: {
      title: 'Hashcover', meta: 'hashcover.org · updated 10 Dec 2026 · listed contacts: @reardencode (Brandon Black), James O\'Beirne, Jon Atack, Rijndael, @portlandhodl, avg_gary, Giacomo Zucco',
      flow: [['out', 'P2MR output'], ['+'], ['pqc', 'SHRINCS verify opcode'], ['+'], ['ecc', 'secp256k1 as today']],
      blocks: [
        { t: 'Leaves out, and why', cls: 't-trip', items: ['<b>Tripwire:</b> novel, unclear motive, and could be abused to switch off secp256k1 for P2MR coins.', '<b>P-521:</b> unnecessary now; a larger Koblitz curve could be studied later.'] },
        { t: 'Keeps, and why', cls: 't-pqc', items: ['<b>secp256k1:</b> still useful even if weakened, for Lightning, Ark and MuSig2.', '<b>One opcode</b> in familiar Script keeps wallet options open.'] },
        { t: 'Three-tier path · Brandon Black, Delving, 11 Dec', cls: 't-out', items: ['<b>Tier 1</b> · Hashcover: P2MR plus a SHRINCS opcode.', '<b>Tier 2</b> · larger Koblitz keys (bk383, bk511) as optional key types.', '<b>Tier 3</b> · opt-in tripwire opcodes that let a script disable a key type once it is publicly broken.'] }
      ],
      note: 'Opcode format is still TBD. No activation plan: build, test, then wait for community consensus. Pitched as an opt-in, additive subset of the Delving design. In the three-tier path each tier is a separate soft fork; tiers 2 and 3 are optional.'
    },
    lnpbp: {
      title: 'LNP/BP · Maxim Orlovsky', meta: 'Delving Bitcoin, 9 and 11 Dec 2026 · see also @lnp_bp on X',
      flow: [['out', 'P2MR, one leaf version'], ['+'], ['pqc', 'SHRINCS check'], ['+'], ['ecc', 'Decaf448 Schnorr'], ['+'], ['ecc', 'secp256k1 rules kept']],
      blocks: [
        { t: '"Simply Modernized Bitcoin Cryptography"', cls: 't-ecc', items: ['New P2MR output with a single leaf version (0xC0).', 'New SHRINCS check opcode, plus DECAF448ADD and DECAF448CHECK opcodes.', 'No Tripwire or other <a href="https://delvingbitcoin.org/t/3459" rel="noopener noreferrer" target="_blank">“safety wires”</a>: wallets decide what is safe.'] },
        { t: 'P2ST BIP draft (Pay-to-Script-Tree)', cls: 't-out', items: ['A leaner rival to BIP-360: commits to a Merkle root of script leaves.', 'Drops the annex and the leaf-version byte; a plain Merkle path replaces the control block.', '10,000-byte limits, enough for worst-case SHRINCS. Script rules go in a companion "BIP-LeafScript".'] }
      ],
      note: 'Decaf448 is chosen as a non-NIST curve above 256 bits that still supports Schnorr multisig (MuSig, FROST).'
    },
    twophase: {
      title: 'Two-phase approach', meta: 'pyth · Delving Bitcoin · 10 Dec 2026',
      flow: [['pqc', 'Phase 1: secure'], ['+'], ['trip', 'Phase 2: rescue, only if needed']],
      blocks: [
        { t: 'Phase 1 · Secure', cls: 't-pqc', p: 'A soft fork adds a P2MR-style output. Users move coins in and keep signing with secp256k1, but also commit to a hash-based key and a larger-curve key whose signatures are not yet checked.' },
        { t: 'Phase 2 · Rescue', cls: 't-trip', p: 'Deployed only if real threats appear: a second soft fork turns on verification of the committed keys, so coins can move through the new schemes.' }
      ],
      note: 'No disabling switch in phase 1. Shinobi replied that splitting risks deploying P2MR with no usable post-quantum scheme.'
    },
    stark: {
      title: 'Non-interactive transaction compression (NTC)', meta: 'Ethan Heilman · 7 Apr 2025 · Research proposal for a new transaction type',
      blocks: [
        { t: 'Signature aggregation', cls: 't-pqc', p: 'Users sign independently. For transactions using the new format, a miner replaces the individual post-quantum signatures in a block with one <b>STARK</b> proving that all of them are valid. Nodes verify the proof.' },
        { t: 'One input and two outputs', cls: 't-out', p: 'Heilman assumes 2 bytes for a compressed input reference and 37 per output, giving <b>2 + 2 × 37 = 76 bytes</b>. This estimate excludes the shared proof and gives no virtual size (vB) for calculating fees.' },
        { t: 'Relay and mining costs', p: 'Larger signatures leave more room for savings on chain. Nodes may still relay full transactions, and slow proof generation could favor larger miners.' },
        { t: 'CoinJoin', p: 'Users could combine payments in non-interactive CoinJoins before sending them, which could add privacy together with payjoin techniques such as receiver-side batching. Splitting into many separate CoinJoins would reduce that benefit.' }
      ]
    },
    more: {
      title: 'Other ideas in the debate', meta: 'From the Delving threads and Bitcoin Optech #435',
      blocks: [
        { t: 'One opcode per scheme', p: 'benthecarman, detailed by Erick Cestari: separate opcodes for each signature type, plus an opt-in Tripwire opcode.' },
        { t: 'Smallest first step', p: 'Jesse Posner: a first soft fork with only P2MR and SHRINCS; decide on curves later.' },
        { t: 'Key-prefix encoding', p: 'Salvatore Ingala: say which scheme a key uses, and whether a Tripwire applies, with a prefix byte on the key itself.' },
        { t: 'CHECKSIGMUX', p: 'Draft split out of the SHRINCS work: one checksig whose prefix byte picks the signature scheme or hybrid.' },
        { t: 'Hybrid Lightning channels', p: 'roasbeef, 12 Dec: each channel output gets an ECC leaf (MuSig2 with P-521 or secp256k1) and a hybrid leaf that adds stateful SHRINCS. A turn-based commitment protocol avoids reusing SHRINCS state. Open question: is a pure SHRINCS leaf needed?' },
        { t: 'SHRINCS keys from a seed', p: '21Fruits, 12 Dec: there is no standard yet for deriving SHRINCS keys from a BIP39 seed. A restored key does not restore its counter, so signatures fall back to the large stateless form.' },
        { t: 'P2QOP', p: 'Connoravila1, 14 Dec (<a href="https://delvingbitcoin.org/t/3650" rel="noopener noreferrer" target="_blank">t/3650</a>): a new output whose secp256k1 Schnorr key also needs a 16-byte secret, plus a hidden hash-based one-time key. No Tripwire. The post says three draft BIPs and code exist.' },
        { t: 'Post-quantum key hidden in the EC key', p: 'moonsettler, 14 Dec (<a href="https://delvingbitcoin.org/t/3665" rel="noopener noreferrer" target="_blank">t/3665</a>): commit to a post-quantum public key when creating the EC private key. A Tripwire could then require opening that commitment instead of switching EC signatures off. An idea, not a draft.' },
        { t: 'SHRINCS subaccounts', p: 'Sjors Provoost, 14 Dec (<a href="https://delvingbitcoin.org/t/3666" rel="noopener noreferrer" target="_blank">t/3666</a>): a draft BIP in which a restored device picks a random subaccount, so it can keep using small stateful signatures for its own coins.' }
      ]
    },
    bips: {
      title: 'Earlier foundations', meta: 'BIPs repository · drafts',
      blocks: [
        { t: 'BIP-360 · P2MR', cls: 't-out', p: 'Hunter Beast, Ethan Heilman, Isabel Foxen Duke. Draft. Taproot minus the key path: the base most December designs build on. A recent change (BIPs #2388) makes single-leaf trees execute normally.' },
        { t: 'BIP-361 · Legacy Signature Sunset', cls: 't-trip', p: 'Jameson Lopp and five co-authors, Feb 2026. Phase A (~3 years after activation) blocks sending to quantum-vulnerable outputs; Phase B (~2 years later) restricts old ECDSA/Schnorr spends, freezing unmigrated coins. Deliberately coercive, contested, no activation timeline.' }
      ]
    }
  },

  curves: {
    eyebrow: 'Larger curves', title: 'The “fat curve” trade-offs',
    lead: '“Fat curves” are larger elliptic curves that could be added as a classical hedge in case secp256k1’s maths weakens. None of them resists a large quantum computer. Giacomo Zucco summarized the main candidates against four criteria, drawing on Peter Zafonte’s article of 14 Dec 2026.',
    option: 'Option', shrincsSub: 'hash-based, not a curve',
    cols: { backdoor: 'Backdoor resistance', wallet: 'Wallet composability', margin: 'Future-attack margin', deploy: 'Deployment readiness' },
    colsSub: { backdoor: 'no hidden weakness in the parameters', wallet: 'fit with BIP32, MuSig2, FROST, CISA', margin: 'resilience to unknown maths weaknesses', deploy: 'existing code, tooling, migration' },
    rows: { secp: 'secp256k1', bk383: 'bk383', bk511: 'bk511', decaf: 'Decaf448', p521: 'P-521', shrincs: 'SHRINCS' },
    rating: { S: 'Strong', M: 'Mixed', W: 'Weak' },
    cells: {
      secp: { backdoor: 'Rigid constants, no seed to explain.', wallet: 'Prime-order group: BIP32, MuSig2, FROST and CISA all work.', margin: 'Extra “K1” structure, the smallest possible CM discriminant.', deploy: 'Already in Bitcoin; libsecp256k1 is the most reviewed code.' },
      bk383: { backdoor: 'New parameters with no published cryptanalysis yet.', wallet: 'Same Schnorr-friendly prime-order group as secp256k1.', margin: 'Same K1 family, but a much larger group.', deploy: 'New code: heavily cross-tested, not yet independently reviewed.' },
      bk511: { backdoor: 'New parameters with no published cryptanalysis yet.', wallet: 'Same Schnorr-friendly prime-order group as secp256k1.', margin: 'Same K1 family, but a much larger group.', deploy: 'New code: heavily cross-tested, not yet independently reviewed.' },
      decaf: { backdoor: 'Rigid, non-NIST parameters (Curve448).', wallet: 'Prime-order group, so Schnorr-style linearity holds.', margin: 'Outside the K1 family.', deploy: 'No Bitcoin signature scheme or tooling yet; decoder edge cases could split consensus.' },
      p521: { backdoor: 'NIST curve: the seed is now traced to a 1997 timestamp, but the base point and the discarded seeds are unexplained.', wallet: 'Linear, but its 521-bit order needs wider hashes for challenges, nonces and BIP32.', margin: 'Outside the K1 family.', deploy: 'Mature libraries, but no Bitcoin, MuSig2, FROST or CISA spec yet; about 3.6 times the validation cost per byte.' },
      shrincs: { backdoor: 'Hash-based: no curve parameters to choose.', wallet: 'No key tweaks, aggregation or threshold signing (except perhaps via ZK proofs).', margin: 'Rests only on hash security, already assumed by proof of work.', deploy: 'No hardware wallet support for stateful signing; stateless signatures are about 29 times larger than P-521.' }
    },
    cap: 'Ratings are Giacomo Zucco’s own assessment (X, 15 Dec 2026), with criteria ordered by his priority from left to right, following the <a href="https://x.com/giacomozucco/status/2132799120066666537" rel="noopener noreferrer" target="_blank">“primum non nocere”</a> principle. Notes paraphrase his table and Peter Zafonte’s article. SHRINCS is not an elliptic curve and appears only for comparison. Green = strong, amber = mixed, red = weak.',
    numbersTitle: 'Key figures from Peter Zafonte’s article',
    numbers: [
      { t: 'Validation cost', p: 'P-521 costs about 3.6 times as much as secp256k1 per byte to validate. bk383 and bk511 are about 1.85 times cheaper per byte than P-521 at matched security.' },
      { t: 'Signature size', p: 'A stateless SHRINCS signature is about 29 times larger than a P-521 one, or 20 times a P-521 plus secp256k1 hybrid.' },
      { t: 'P-521 provenance', p: 'Its seed came from drand48 seeded with a clock reading from 8 Aug 1997 (first traced in October 2026 by Anthropic’s Frontier Red Team and checked by Filippo Valsorda; Zafonte reproduced it). Its base point, and why roughly half the seeds passing every known test were discarded, remain unexplained.' },
      { t: 'Decoder risk', p: 'RustCrypto’s ed448-goldilocks pre-release, with its range check removed, accepted 478 of 2,000 out-of-range keys in his test: the kind of gap that could split nodes.' },
      { t: 'bk383 and bk511', p: '4.9 billion checks against independent implementations found no wrong answer; one build setting leaked timing on arm64.' }
    ],
    viewsTitle: 'Two readings of the same table',
    views: [
      { who: 'Giacomo Zucco', p: 'Puts the stability of the rules first. He gives little weight to Decaf448’s missing Bitcoin tooling and much weight to P-521’s unexplained provenance, and expects the article’s author to rank the criteria almost the other way round.' },
      { who: 'Peter Zafonte', p: 'Sees P-521 as the strongest transitional curve: outside secp256k1’s family, mature libraries, extra cost accepted. He finds the bk curves no hedge against a break of the K1 family and Decaf448 unfinished.' },
      { who: 'Maxim Orlovsky (reply)', p: 'If anything changes, Decaf448 is the best option, because deployment readiness is the one column that can be fixed. He says he is working on BIPs for it.' },
      { who: 'Giacomo Zucco (follow-up)', p: 'Suspects SHRINCS might deserve <a href="https://x.com/giacomozucco/status/2132805401250873790" rel="noopener noreferrer" target="_blank">“Mixed”</a> for wallet composability with zero-knowledge techniques, but says he is not sure.' }
    ],
    viewsCap: 'Positions as stated on X and in the article on 14 and 15 Dec 2026. Zafonte also notes that Ed448-style keys cannot use BIP32 derivation; Zucco’s table rates the Decaf448 group itself as composable.'
  },

  compare: {
    eyebrow: 'Side by side', title: 'How the proposals compare',
    lead: 'Pick what matters to you to highlight which designs have that property. This is a filter, not a recommendation.',
    common: '<b>Common ground:</b> a P2MR-style output that hides keys behind a hash, plus a hash-based signature (SHRINCS) as the post-quantum way out.',
    prioTitle: 'Highlight designs that…', prioLead: 'Select one or more.',
    priorities: { keepSecp: 'keep secp256k1 as is', noTrip: 'have no Tripwire', noImpact: 'never touch existing coins', newCurve: 'add a larger curve', pqNow: 'enable SHRINCS spending at once', planned: 'plan a move away from ECC' },
    matchOut: 'Matches: {list}.', noMatch: 'No design matches all the selected properties.',
    question: 'Question',
    cols: { delving: 'Waystone (main design)', hashcover: 'Hashcover', lnpbp: 'LNP/BP (Orlovsky)', twophase: 'Two-phase (pyth)', bips: 'BIP-360 + BIP-361' },
    colsShort: { delving: 'Waystone', hashcover: 'Hashcover', lnpbp: 'LNP/BP', twophase: 'Two-phase', bips: 'BIP-360/361' },
    rows: { output: 'New output', pqsig: 'Post-quantum signature', curve: 'Larger elliptic curve', secp: 'secp256k1', trip: 'Tripwire or forced switch-off', existing: 'Existing coins affected?', philosophy: 'Philosophy', status: 'Status (18 Dec 2026)' },
    cells: {
      output: { delving: 'P2MR, one leaf type; a prefix byte on each key picks its scheme', hashcover: 'P2MR', lnpbp: 'P2MR with one leaf version, or the leaner P2ST draft', twophase: 'P2MR, one leaf version', bips: 'P2MR (BIP-360)' },
      pqsig: { delving: '<b>SHRINCS</b> key type, optional since 17 Dec', hashcover: '<b>SHRINCS</b> opcode, optional', lnpbp: '<b>SHRINCS</b> opcode, optional', twophase: '<b>Hash-based key</b> committed now, checked only in phase 2', bips: '<b>Not chosen yet</b> (BIP-361 needs one)' },
      curve: { delving: '<b>P-521</b> (NIST)', hashcover: '<b>None</b> for now', lnpbp: '<b>Decaf448</b>', twophase: '<b>A larger curve</b>, unspecified', bips: '<b>None</b>' },
      secp: { delving: '<b>Only as an extra</b> signature in hybrids', hashcover: '<b>Kept</b> as today', lnpbp: '<b>Kept</b> as today', twophase: '<b>Kept</b>, main signer in phase 1', bips: '<b>Sunset</b> after ~5 years' },
      trip: { delving: '<b>No</b> since 17 Dec; an opt-in version may return later', hashcover: '<b>No</b>', lnpbp: '<b>No</b>', twophase: '<b>No</b>', bips: '<b>Yes</b>: legacy spends blocked in phase B' },
      existing: { delving: '<b>No</b>, opt-in output', hashcover: '<b>No</b>', lnpbp: '<b>No</b>', twophase: '<b>No</b>', bips: '<b>Yes</b>, unmigrated coins frozen' },
      philosophy: { delving: 'Move off secp256k1 to P-521, with SHRINCS available', hashcover: 'Smallest additive change', lnpbp: 'Modular; wallets choose', twophase: 'Prepare now, enforce only if needed', bips: 'Push holders to migrate on a clock' },
      status: { delving: 'Revised high-level design (Waystone, 17 Dec). SHRINCS draft numbered BIP-363 (PR #2407 open)', hashcover: 'Website; opcode format TBD', lnpbp: 'Forum post + P2ST BIP draft', twophase: 'Forum post', bips: 'Drafts in the BIPs repo' }
    },
    cap: 'Green = keeps today\'s behaviour or no forced change; red = removes, restricts or forces; amber = new or partial. Hide columns with the switches. A simplified summary: see the sections above for detail.'
  },

  you: {
    eyebrow: 'For holders', title: 'What it means for you today',
    steps: [
      { t: 'Nothing to do yet', p: 'No proposal is final or active. Your coins work exactly as before.' },
      { t: 'Good habits now', p: 'Avoid reusing addresses. Be wary of anyone selling a "quantum-safe" Bitcoin wallet before any rule exists.' },
      { t: 'Migrate only later', p: 'If a soft fork activates, wait for audited wallet support, then move coins in your own time.' }
    ],
    cap: 'Commonly given guidance, not financial advice. Only BIP-361 (a separate, contested draft) would ever impose a deadline.',
    watchTitle: 'What to watch next',
    watch: [
      { t: 'Now', p: 'The Waystone debate on Delving, and SHRINCS BIP-363 review (#2407).' },
      { t: 'End of Jan 2027', p: 'Draft consensus BIPs, the goal set in the 3 Dec joint statement.' },
      { t: 'Then', p: 'Review, test networks, wallet and hardware work.' },
      { t: 'Date unknown', p: 'Activation, only if the community agrees.' }
    ],
    watchCap: 'No group has proposed an activation method or date.'
  },

  glossary: {
    eyebrow: 'Reference', title: 'Glossary and sources',
    searchLabel: 'Search the glossary', placeholder: 'e.g. leaf, NUMS, Grover', none: 'No matching term.',
    terms: [
      ['Soft fork', 'A backward-compatible tightening of consensus rules. Old nodes keep working.'],
      ['P2MR', 'Pay-to-Merkle-Root: an output that commits only to the hash of a tree of scripts (BIP-360).'],
      ['P2ST', 'Pay-to-Script-Tree: LNP/BP\'s leaner draft alternative to P2MR.'],
      ['Leaf', 'One spending script inside the tree. Only the leaf you use is revealed.'],
      ['Leaf version', 'A tag that tells nodes which rule set applies to a leaf.'],
      ['SHRINCS', 'A hash-based signature scheme for Bitcoin ("Shrunken SPHINCS"), relying only on SHA-256.'],
      ['STARK', 'A cryptographic proof that lets someone check a computation without repeating it. In non-interactive transaction compression (NTC), the computation checks many signatures.'],
      ['Fat curve', 'Informal name for an elliptic curve larger than secp256k1, proposed as a classical hedge. It does not protect against quantum computers.'],
      ['Decaf448', 'A prime-order group built on Curve448 (RFC 9496), proposed by LNP/BP as Bitcoin’s larger curve.'],
      ['Stateful / stateless', 'Stateful signing needs a counter but gives small signatures; stateless needs no counter but is larger.'],
      ['Hybrid', 'A spend that requires two or three different signature types at once.'],
      ['P-521', 'The largest standard NIST prime-field elliptic curve.'],
      ['Decaf448', 'A non-NIST elliptic-curve construction over a 448-bit field, Schnorr-friendly.'],
      ['NUMS point', '"Nothing up my sleeve": a public key built so that nobody knows its private key.'],
      ['Tripwire', 'A consensus rule that disables ECC leaves if anyone signs for the NUMS point. Proposed on 7 Dec; dropped from Waystone on 17 Dec.'],
      ['Waystone', 'The main group’s revised design (17 Dec 2026): a P2MR output with one leaf type, P-521, SHRINCS and hybrid key types, and no Tripwire.'],
      ['ECDLP', 'The elliptic-curve discrete logarithm problem that curve signatures rely on.'],
      ['CRQC', 'A cryptographically relevant quantum computer: one big enough to break ECDLP.'],
      ['Shor\'s algorithm', 'The quantum algorithm that breaks elliptic-curve and RSA cryptography.'],
      ['Grover\'s algorithm', 'A quantum search algorithm that gives only a square-root speed-up against hashes.'],
      ['xpub / BIP32', 'Deriving many public keys from one extended public key; works for curves, not for SHRINCS.'],
      ['HSM', 'Hardware security module: dedicated hardware that holds keys and signs.']
    ],
    sourcesTitle: 'Sources',
    sources: {
      delving: 'Delving Bitcoin: Design for a Bitcoin cryptography upgrade',
      waystone: 'Delving Bitcoin: Waystone, Bitcoin cryptography upgrade proposal',
      shrincs: 'bitcoin/bips PR #2407: SHRINCS (BIP-363)',
      hashcover: 'hashcover.org',
      lnpbpX: 'LNP/BP on X',
      simply: 'Delving Bitcoin: Simply Modernized Bitcoin Cryptography',
      p2st: 'Delving Bitcoin: P2ST BIP draft',
      twophase: 'Delving Bitcoin: A two-phase approach',
      stark: 'Ethan Heilman · Some Thoughts on Post Quantum Signatures and Scaling Bitcoin',
      leaftypes: 'Delving Bitcoin: Separate leaf types for ECC and PQC scripts',
      statement: 'Delving Bitcoin: Joint statement on post-quantum signature prioritization',
      optech: 'Bitcoin Optech Newsletter #435',
      teeth: 'bitcoindev: Giving teeth to expected EC disabling',
      bip360: 'BIP-360: Pay to Merkle Root',
      bip361: 'BIP-361: Post Quantum Migration and Legacy Signature Sunset',
      threeTier: 'Delving Bitcoin: Hashcover and beyond, a three-tier path',
      lnHybrid: 'Delving Bitcoin: Hybrid Post Quantum Lightning Channels',
      shrincsSeed: 'Delving Bitcoin: Deriving SHRINCS keys from a BIP39 seed phrase',
      zafonte: 'Peter Zafonte · The fire alarm is ringing: what should Bitcoin do?',
      zucco: 'Giacomo Zucco on X · fat-curve trade-offs table',
      p2qop: 'Delving Bitcoin: P2QOP, a gated Schnorr leaf and a hash-based one-time key',
      pqcDelegation: 'Delving Bitcoin: Hiding PQC delegation in EC private keys',
      shrincsSub: 'Delving Bitcoin: SHRINCS subaccounts after a seed restore',
      anthropicSeeds: 'Anthropic Frontier Red Team · Origins of the NIST elliptic curve seeds'
    },
    logTitle: 'Update log',
    log: [
      { date: '2026-12-11', text: 'First edition: Delving design (incl. secp256k1 hybrid update), SHRINCS PR #2407, Hashcover, LNP/BP, two-phase approach, BIP-360/361.' },
      { date: '2026-12-14', text: 'Hashcover three-tier path (Delving t/3567); hybrid post-quantum Lightning channels (t/3575); SHRINCS seed derivation (t/3583); new Delving feedback from 11 to 13 Dec. Design and BIP statuses unchanged.' },
      { date: '2026-12-14', text: 'Added Ethan Heilman’s proposal for transaction compression with STARKs.' },
      { date: '2026-12-15', text: 'New section on the “fat curve” trade-offs: Giacomo Zucco’s table and Peter Zafonte’s article.' },
      { date: '2026-12-15', text: 'Every direct quote now links to its source. Giacomo Zucco’s quote moved to Community feedback; Ava Chow’s quote corrected to her exact words; P-521 seed discovery credited to Anthropic’s Frontier Red Team.' },
      { date: '2026-12-17', text: 'SHRINCS draft numbered BIP-363 (15 Dec), with a 32-bit cap on the stateful index and a rule to save the counter before signing. PR #2407 is still open. New ideas on Delving (P2QOP, post-quantum key hidden in the EC key, SHRINCS subaccounts); feedback from Pieter Wuille and Anthony Towns.' },
      { date: '2026-12-18', text: 'The main design was revised as Waystone (Delving t/3789, 17 Dec): one leaf type with key-type prefixes, P-521 and SHRINCS hybrids, secp256k1 only inside hybrids, no Tripwire and no required SHRINCS path. New feedback from both threads. P-521 signature size updated to 131 bytes.' }
    ]
  }
};
