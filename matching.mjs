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

export function matchKerndoelen(entities, description, { limit = 25, niveaus = null } = {}) {
  const terms = extractTerms(description)
  // Niveau filter: when a non-empty selection is given, only entities whose
  // niveau list intersects the selection are considered.
  const niveauSet = niveaus ? new Set(niveaus) : null
  const scoped = niveauSet?.size ? entities.filter((e) => (e.niveau ?? []).some((n) => niveauSet.has(n))) : entities
  const hits = []
  for (const entity of scoped) {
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

// All niveau values available in the bundled data, grouped into columns that
// follow the niveau tree (po / onderbouw vo / bovenbouw vo / so / vso), so the
// checkbox list reads as one column per branch instead of a flat list.
const NIVEAU_GROUPS = [
  { group: 'Primair onderwijs', titles: ['po', 'fase 1', 'fase 2', 'fase 3', 'pro'] },
  {
    group: 'Onderbouw vo',
    titles: ['ob vo', 'ob vmbo', 'ob vmbo bb', 'ob vmbo kb', 'ob vmbo gl', 'ob vmbo tl', 'ob havo', 'ob vwo', '3 h/v', 'fase 4'],
  },
  {
    group: 'Bovenbouw vo',
    titles: ['bb vmbo', 'bb vmbo bb', 'bb vmbo kb', 'bb vmbo gl', 'bb vmbo tl', 'bb havo', 'bb vwo', 'fase 5'],
  },
  { group: 'Speciaal onderwijs', titles: ['so', 'so nl/ml', 'so zml/mb'] },
  { group: 'Voortgezet speciaal onderwijs', titles: ['vso', 'vso vo', 'vso am', 'vso db'] },
]

export function availableNiveaus(entities) {
  const labels = {}
  const seen = new Set()
  for (const e of entities) {
    for (const n of e.niveau ?? []) {
      if (seen.has(n)) continue
      seen.add(n)
      labels[n] = e.niveauLabels?.[n] ?? null
    }
  }
  const groups = NIVEAU_GROUPS.map((g) => ({
    group: g.group,
    items: g.titles.filter((t) => seen.has(t)).map((title) => ({ title, label: labels[title] })),
  })).filter((g) => g.items.length)
  const rest = [...seen].filter((t) => !NIVEAU_GROUPS.some((g) => g.titles.includes(t))).sort((a, b) => a.localeCompare(b))
  if (rest.length) groups.push({ group: 'Overig', items: rest.map((title) => ({ title, label: labels[title] })) })
  return groups
}

// Official SLO opendata API base; each kerndoel links to its uuid resource.
// The public API is year-versioned: /curriculum/<year>/api/v1/uuid/<id>
// (curriculum-rest-api's own default is .../curriculum/2024/api/; the current
// 2026 dataset is served under /curriculum/2026/api/v1/ — verified by the
// human against uuid 505b940f-c07c-482d-aa16-3263b1580223, a FoDoelzin whose
// text matches). The unversioned /curriculum/api/v1/ base we used before was
// wrong. Remote API is not fetched from here.
export const OPENDATA_API_BASE = 'https://opendata.slo.nl/curriculum/2026/api/v1'

export function kerndoelUrl(entity) {
  return entity?.id ? `${OPENDATA_API_BASE}/uuid/${entity.id}` : null
}
