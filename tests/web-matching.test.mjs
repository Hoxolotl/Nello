// Node test for the website skeleton's shared matching module
// (CYC-20261210-P9JHG-10, REQ-20261210-P9JHG-11 outcome-3).
// Runs matching.mjs over the bundled data/kerndoelen.json with the pond
// description and checks the result against the probe's judged matches
// (EVD-20261208-P9JHG-8). Run: node tests/web-matching.test.mjs

import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import { matchKerndoelen } from '../matching.mjs'

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const entities = JSON.parse(fs.readFileSync(path.join(root, 'data/kerndoelen.json'), 'utf8'))
const description = fs.readFileSync(path.join(root, 'tests/descriptions/pond-temperature.md'), 'utf8')

// The 10 kerndoelen the AI selected and the human judged plausible (EVD-20261208-P9JHG-8).
const EVD8_IDS = [
  'd4b16fc2-8c8a-46ae-956c-d5cdfc6ff03d', // PO Kerndoel 33 Eenheden en maten
  'f4b825b6-3399-439e-becf-99e434e3eaec', // SO nl/ml LS 48 Meten en rekenen
  'c3d8c8c0-0f94-4dec-8ce6-f52fab27158f', // PO Kerndoel 42 Natuurkundige verschijnselen
  'adc02a35-0900-4fcd-be91-8d7b1eaf4342', // SO nl/ml LS 58 Onderzoek doen
  'ae2a7b51-65e1-4186-b4ec-8355dba8cb80', // PO Kerndoel 43 Weer en klimaat
  'afe38292-93af-4091-804f-44d962e76199', // SO nl/ml LS 59 Weer en Klimaat
  '93556d3a-c7d0-4a49-a692-6fddf17f9aa5', // PO Kerndoel 30 Standaardprocedures
  '2989d830-2c5f-4c81-8125-896c918b4c59', // SO nl/ml LS 45 Schriftelijk rekenen
  'c2bfba34-1ca1-4560-9131-67cd068f9713', // PO Kerndoel 27 Basisbewerkingen
  '7d5c1454-ab48-4ef8-ba1c-32a42f4dd4e2', // SO zml/mg LS 37 Weer
]
const CORE_IDS = [
  'd4b16fc2-8c8a-46ae-956c-d5cdfc6ff03d', // PO 33 (math/units, temperature)
  'c3d8c8c0-0f94-4dec-8ce6-f52fab27158f', // PO 42 (nature: onderzoek aan temperatuur)
  'ae2a7b51-65e1-4186-b4ec-8355dba8cb80', // PO 43 (weer en klimaat)
]

const top25 = matchKerndoelen(entities, description, { limit: 25 })
const top30 = matchKerndoelen(entities, description, { limit: 30 })
const top25Ids = new Set(top25.map((h) => h.id))
const top30Ids = new Set(top30.map((h) => h.id))

let failed = 0
function check(name, ok) {
  console.log(`${ok ? 'ok' : 'FAIL'} - ${name}`)
  if (!ok) failed++
}

check('matching returns hits for the pond description', top25.length > 0)
check('core EVD-8 matches (PO 33/42/43) all in top 25', CORE_IDS.every((id) => top25Ids.has(id)))
const evd8InTop30 = EVD8_IDS.filter((id) => top30Ids.has(id)).length
check(`at least 8 of 10 EVD-8 judged matches in top 30 (got ${evd8InTop30})`, evd8InTop30 >= 8)

if (failed) {
  console.error(`${failed} check(s) failed`)
  process.exit(1)
}
console.log('all checks passed')
