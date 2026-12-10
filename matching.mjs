// Shared kerndoelen matching logic for the Nello website skeleton
// (CYC-20261210-P9JHG-10). Pure ES module: imported by app.js in the browser
// and by tests/web-matching.test.mjs in node, so both run the same code.
//
// Method: extract terms from the project description, expand them with a small
// bilingual domain map (the probe in EVD-20261208-P9JHG-8 used a curated
// keyword list; this approximates it), then substring-match each term against
// every kerndoel's searchable text. Lexical, best-effort — the AI-judgment
// step from the probe is stubbed in this cycle (the pupil confirms matches).

export const STOPWORDS = new Set(
  ('de het een en of van in op aan met voor door naar bij tot uit over onder tussen ' +
    'ik jij hij zij wij ze mijn jouw zijn haar hun heeft hebben ben is zijn was waren ' +
    'wordt worden zal zullen moet moeten kan kunnen dit dat die deze er hier daar nu ' +
    'dan ook nog maar niet wel als toen om omdat zodat alle elke veel meer meest ' +
    'i me my we our us you your he she it they them the a an and or of to in on at ' +
    'for with am is are was were be been being do does did have has had will would ' +
    'can could this that these those there here now then also not but so as about ' +
    'into over end all same one see what when find show think near house warm cold ' +
    'down whole going project excited changes number numbers seven time each every ' +
    'how up out off again further once')
    .split(' ')
    .filter(Boolean)
)

// Normalize for lexical matching: lowercase and remove hyphens/soft hyphens so
// e.g. "weer­-meetinstrumenten" in the curriculum text matches "weermeetinstrumenten".
export function normalize(s) {
  return String(s).toLowerCase().replace(/[­-]/g, '')
}

// Bilingual domain-term expansion: description token -> extra curriculum terms.
// Dutch curriculum text is matched against these expanded terms.
export const TERM_EXPANSIONS = new Map([
  ['temperature', ['temperatuur']],
  ['pond', ['vijver', 'water']],
  ['lake', ['meer', 'water', 'vijver']],
  ['thermometer', ['thermometer', 'weermeetinstrumenten', 'meten', 'aflezen']],
  ['measure', ['meten', 'meet', 'onderzoek']],
  ['measuring', ['meten', 'meet', 'onderzoek']],
  ['measured', ['meten', 'meet', 'onderzoek']],
  ['measurement', ['meting', 'meten', 'onderzoek']],
  ['notebook', ['schrift', 'noteren']],
  ['write', ['schrijven', 'noteren']],
  ['wrote', ['schrijven', 'noteren']],
  ['written', ['schrijven', 'noteren']],
  ['writing', ['schrijven', 'noteren']],
  ['fair', ['eerlijk']],
  ['add', ['optellen']],
  ['sum', ['optellen', 'som']],
  ['divide', ['delen']],
  ['average', ['gemiddelde', 'rekenen']],
  ['sunny', ['zon', 'zonnig', 'weer']],
  ['rainy', ['regen', 'weer']],
  ['rain', ['regen', 'neerslag', 'weer']],
  ['weather', ['weer']],
  ['climate', ['klimaat']],
  ['water', ['water']],
  ['graph', ['grafiek']],
  ['chart', ['grafiek']],
  ['table', ['tabel']],
  ['research', ['onderzoek']],
  ['calculate', ['rekenen']],
  ['compute', ['rekenen']],
  ['calculation', ['rekenen']],
  ['unit', ['eenheid']],
  ['units', ['eenheden']],
  ['data', ['gegevens']],
  ['day', ['dag']],
  ['daily', ['dagelijks', 'dag']],
  ['week', ['week']],
])

export function extractTerms(text) {
  const tokens = String(text)
    .toLowerCase()
    .split(/[^a-zà-ÿ0-9]+/i)
    .map((t) => normalize(t))
    .filter((t) => t.length >= 3 && !STOPWORDS.has(t))
  const terms = new Set(tokens)
  for (const token of tokens) {
    for (const extra of TERM_EXPANSIONS.get(token) ?? []) terms.add(normalize(extra))
  }
  return [...terms]
}

export function matchKerndoelen(entities, description, { limit = 25 } = {}) {
  const terms = extractTerms(description)
  const hits = []
  for (const entity of entities) {
    const haystack = normalize(entity.text ?? '')
    if (!haystack) continue
    const matched = terms.filter((t) => haystack.includes(t))
    if (matched.length) {
      hits.push({ ...entity, score: matched.length, matchedKeywords: matched })
    }
  }
  hits.sort((a, b) => b.score - a.score || String(a.prefix).localeCompare(String(b.prefix)))
  return hits.slice(0, limit)
}
