# Bitcoin post-quantum upgrade proposals

A neutral, interactive, multilingual guide to the December 2026 proposals for a Bitcoin post-quantum cryptography upgrade.

Languages: **English (US)**, **Italiano**, **Español**.

## What it covers

- The Delving Bitcoin design "Design for a Bitcoin cryptography upgrade" (Poinsot, Wuille, Corallo and seven co-authors, 7 Dec 2026)
- SHRINCS hash-based signatures ([bitcoin/bips#2407](https://github.com/bitcoin/bips/pull/2407))
- The P-521 vs secp256k1 debate and the P-521 NUMS Tripwire
- Community feedback from the Delving thread
- Alternatives: [Hashcover](https://hashcover.org/), LNP/BP (Simply Modernized, P2ST), the two-phase approach, and other ideas
- [Ethan Heilman's proposal](https://www.ethanheilman.com/x/32/index.html) for non-interactive transaction compression with STARKs
- Earlier foundations: BIP-360 (P2MR) and BIP-361 (legacy signature sunset)
- A side-by-side comparison, guidance for holders, a glossary and sources

## Interactive parts

- Exposure checker by output type
- P2MR spend explorer: pick a leaf, toggle SHRINCS stateful/stateless and the Tripwire, change the fee rate, see the witness size and rough fee
- Signature size chart (linear or log scale) with a fee calculator
- Step-by-step Tripwire simulator
- Filterable community feedback board
- Comparison table with "highlight designs that…" filters and column toggles
- Searchable glossary
- Dark mode, print / save as PDF (A4), reading progress and section highlighting

## Hosting

It is a static site: plain HTML, CSS and JavaScript. No build step, no dependencies, no trackers, no cookies, and no requests to third-party servers (system fonts only).

Copy the whole folder to any web server:

```sh
rsync -av --delete ./ user@yourserver:/var/www/bitcoin-pq/
```

Example nginx block:

```nginx
server {
    listen 80;
    server_name pq.example.com;
    root /var/www/bitcoin-pq;
    index index.html;
}
```

It also works on GitHub Pages, Netlify or similar, and opens directly from disk (`index.html`).

To try it locally:

```sh
python3 -m http.server 8000
# then open http://localhost:8000
```

### Language selection

1. `?lang=en-US`, `?lang=it` or `?lang=es` in the URL
2. otherwise the language the visitor picked last time (stored in `localStorage`)
3. otherwise the browser language, falling back to English

## Project structure

```
index.html              page shell
assets/style.css        styles, dark mode and print rules
assets/app.js           data (sizes, stances, tones) and all interactions
assets/i18n/en-US.js    English text
assets/i18n/it.js       Italian text
assets/i18n/es.js       Spanish text
assets/favicon.svg
```

All text lives in `assets/i18n/*.js`. Every locale has the same keys; anything missing falls back to English.

### Adding a language

1. Copy `assets/i18n/en-US.js` to `assets/i18n/<code>.js` and change `window.PQ_I18N['en-US']` to the new code.
2. Translate the strings.
3. Add a `<script>` tag for it in `index.html`, a button in `#langSwitch`, and the code to `LANGS` in `assets/app.js`.

### Updating the content

- New facts or proposals: edit the locale files (all three), and `DATA` in `assets/app.js` for structured parts (feedback stances, comparison tones, sources).
- Change `DATA.updated` and add an entry to `glossary.log` in each locale.

## Accuracy and neutrality

Everything described here is a proposal or draft as of the date shown on the page. Positions from forum threads are paraphrased and may have changed since. This is not investment advice. Corrections are welcome via issues or pull requests, ideally with a link to the primary source.

## License

[CC0 1.0 Universal](LICENSE): dedicated to the public domain. You can copy, modify, distribute and use it, even commercially, without asking permission or giving credit.
