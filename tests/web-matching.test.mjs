// Node test for the website skeleton's shared matching module
// (CYC-20261210-P9JHG-10, REQ-20261210-P9JHG-11 outcome-3).
// Runs matching.mjs over the bundled data/kerndoelen.json — the curriculum-fo
// kerndoelen (FoKernzin layer) — with the two test descriptions and checks
// plausibility. (The earlier probe, EVD-20261208-P9JHG-8, used the flat
// Kerndoel list; since 2026-12-10 the site only displays curriculum-fo
// kerndoelen.) Run: node tests/web-matching.test.mjs

import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import { matchKerndoelen, availableNiveaus, kerndoelUrl, OPENDATA_API_BASE } from '../matching.mjs'

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const entities = JSON.parse(fs.readFileSync(path.join(root, 'data/kerndoelen.json'), 'utf8'))

let failed = 0
function check(name, ok) {
  console.log(`${ok ? 'ok' : 'FAIL'} - ${name}`)
  if (!ok) failed++
}

// Bundled data is the curriculum-fo layer only.
check('bundled data has 171 unique FoKernzin kerndoelen', entities.length === 171 && new Set(entities.map((e) => e.id)).size === 171 && entities.every((e) => e.type === 'FoKernzin'))

// Pond description: expect the nature investigation kerndoelen, the
// earth-system kerndoel, and the math units/arithmetic kerndoelen on top.
const pond = matchKerndoelen(entities, fs.readFileSync(path.join(root, 'tests/descriptions/pond-temperature.md'), 'utf8'), { limit: 10 })
const pondIds = new Set(pond.map((h) => h.id))
const POND_EXPECTED = [
  'fc5fe6a9-5b81-411c-867f-8da52c919fcc', // Kerndoel 30: natuurkundige/scheikundige verschijnselen, experimenteren
  '6c731938-9d4c-4c86-b91c-d919bdc14fbf', // Kerndoel 10: grootheden en eenheden (temperatuur, meten)
  'f8094d7b-f45d-421d-b551-bafcc4039cab', // Kerndoel 29: verkent en verklaart de wereld (onderzoek)
  '52278a69-d6ba-4df6-9bf8-66635743e521', // Kerndoel 32: systeem aarde (water, temperatuur)
]
check('pond: core Fo kerndoelen (30/10/29/32) all in top 10', POND_EXPECTED.every((id) => pondIds.has(id)))

// Volcano description: the Fo doelzinnen/uitwerkingen mention vulkanen and
// chemische processen, so the science kerndoelen must surface on top.
const volcanoDesc = fs.readFileSync(path.join(root, 'tests/descriptions/volcano-chemistry.md'), 'utf8')
const volcano10Ids = new Set(matchKerndoelen(entities, volcanoDesc, { limit: 10 }).map((h) => h.id))
const volcano30Ids = new Set(matchKerndoelen(entities, volcanoDesc, { limit: 30 }).map((h) => h.id))
check('volcano: Fo Kerndoel 29 (onderzoek) in top 10', volcano10Ids.has('f8094d7b-f45d-421d-b551-bafcc4039cab'))
check(
  'volcano: Fo kerndoelen 30 and 31 (scheikundige verschijnselen) in top 30',
  volcano30Ids.has('332d79af-df79-4fd2-b151-9ff22f0ec074') && // Kerndoel 30: natuur-/scheikundige verschijnselen
    volcano30Ids.has('c31a9633-362f-43c6-bbb5-76fda0c3d08d') // Kerndoel 31: domein "Scheikundige verschijnselen"
)

// Niveau selection (section "3. Kies je niveau"): available niveaus come from
// the bundled data; a selection restricts results to entities of those niveaus.
const niveauGroups = availableNiveaus(entities)
const niveaus = niveauGroups.flatMap((g) => g.items.map((n) => n.title))
check('available niveaus include po and ob vwo (from the database)', niveaus.includes('po') && niveaus.includes('ob vwo'))
check(
  'niveaus are grouped into tree columns (po group, ob/bb vo groups, so, vso)',
  niveauGroups.some((g) => g.items.some((n) => n.title === 'po')) &&
    niveauGroups.some((g) => g.items.some((n) => n.title === 'ob vwo')) &&
    niveauGroups.some((g) => g.items.some((n) => n.title === 'bb vwo')) &&
    niveauGroups.some((g) => g.items.some((n) => n.title === 'so')) &&
    niveauGroups.some((g) => g.items.some((n) => n.title === 'vso')) &&
    niveauGroups.every((g) => g.items.length > 0)
)
const pondDesc = fs.readFileSync(path.join(root, 'tests/descriptions/pond-temperature.md'), 'utf8')
const poHits = matchKerndoelen(entities, pondDesc, { limit: 25, niveaus: ['po'] })
const bbVwoHits = matchKerndoelen(entities, pondDesc, { limit: 25, niveaus: ['bb vwo'] })
const poAndVwo = matchKerndoelen(entities, pondDesc, { limit: 25, niveaus: ['po', 'bb vwo'] })
check('niveau filter po: every hit has niveau po', poHits.length > 0 && poHits.every((h) => h.niveau.includes('po')))
check('niveau filter bb vwo: every hit has niveau bb vwo', bbVwoHits.length > 0 && bbVwoHits.every((h) => h.niveau.includes('bb vwo')))
check('multi-niveau po+bb vwo returns hits with either niveau', poAndVwo.length > 0 && poAndVwo.every((h) => h.niveau.includes('po') || h.niveau.includes('bb vwo')))
check('niveau filter changes the result set', new Set(poHits.map((h) => h.id)).size !== new Set(bbVwoHits.map((h) => h.id)).size || poHits[0]?.id !== bbVwoHits[0]?.id)

// Opendata links: every bundled kerndoel must have a uuid so the displayed
// link can be built; URL is pure string construction — no network calls here.
check('every bundled kerndoel has a uuid id', entities.every((e) => /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/.test(e.id)))
check(
  'kerndoelUrl builds the year-versioned api uuid URL',
  OPENDATA_API_BASE === 'https://opendata.slo.nl/curriculum/2026/api/v1' &&
    kerndoelUrl({ id: 'fc5fe6a9-5b81-411c-867f-8da52c919fcc' }) ===
      'https://opendata.slo.nl/curriculum/2026/api/v1/uuid/fc5fe6a9-5b81-411c-867f-8da52c919fcc' &&
    kerndoelUrl({}) === null
)

if (failed) {
  console.error(`${failed} check(s) failed`)
  process.exit(1)
}
console.log('all checks passed')
