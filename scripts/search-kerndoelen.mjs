#!/usr/bin/env node
// Retrieval helper for the CYC-20261208-P9JHG-5 probe: search the SLO
// curriculum data (JSONTag export of the curriculum-store) for kerndoelen.
//
// Usage:
//   node scripts/search-kerndoelen.mjs --data <curriculum.jsontag> [--layer flat|fo] dump [--out file.json]
//   node scripts/search-kerndoelen.mjs --data <curriculum.jsontag> [--layer flat|fo] search --keywords "meten,temperatuur,gemiddelde" [--out file.json]
//
// --layer flat (default) searches the flat Kerndoel list (probe layer);
// --layer fo searches the curriculum-fo kerndoelen (FoKernzin) with
// vak/domein/set/niveau annotations and FoDoelzin/FoUitwerking text.
//
// --data may also be given via the CURRICULUM_DATA env var. The curriculum
// data is read-only reference data; this script never writes to it.

import fs from 'node:fs'
import path from 'node:path'
import process from 'node:process'
import JSONTag from '@muze-nl/jsontag'

const KERDOEL_TYPES = ['Kerndoel', 'KerndoelVakleergebied', 'KerndoelDomein', 'KerndoelUitstroomprofiel']

function parseArgs(argv) {
  const args = { _: [] }
  for (let i = 2; i < argv.length; i++) {
    if (argv[i].startsWith('--')) {
      args[argv[i].slice(2)] = argv[i + 1] && !argv[i + 1].startsWith('--') ? argv[++i] : true
    } else {
      args._.push(argv[i])
    }
  }
  return args
}

function stringFields(obj, acc = []) {
  for (const value of Object.values(obj)) {
    if (typeof value === 'string') acc.push(value)
    else if (Array.isArray(value)) {
      for (const item of value) {
        if (typeof item === 'string') acc.push(item)
        else if (item && typeof item === 'object') stringFields(item, acc)
      }
    } else if (value && typeof value === 'object') {
      stringFields(value, acc)
    }
  }
  return acc
}

function toEntity(type, entity) {
  const strings = stringFields(entity)
  return {
    id: entity.id ?? null,
    prefix: entity.prefix ?? null,
    type,
    kerndoelLabel: entity.kerndoelLabel ?? null,
    description: entity.description ?? null,
    title: entity.title ?? null,
    niveau: Array.isArray(entity.Niveau)
      ? entity.Niveau.map((n) => (typeof n === 'string' ? n : (n?.title ?? n?.niveau ?? JSON.stringify(n)).toString()))
      : [],
    text: strings.join('\n')
  }
}

function linkId(link) {
  if (typeof link === 'string') return link.replace(/^\/uuid\//, '')
  return link?.id ?? null
}

// Collect the kerndoelen of curriculum-fo (the Fo layer: SLO Wettelijk
// Curriculum FO — FoSet -> FoDomein -> FoKernzin -> FoDoelzin -> FoUitwerking),
// annotated with vak/niveau from FoSet.Vakleergebied and domein/set context.
// The FoDoelzin/FoUitwerking text is included in the searchable blob.
function collectStrings(obj, acc, seen) {
  if (!obj || typeof obj !== 'object' || seen.has(obj)) return
  seen.add(obj)
  for (const value of Object.values(obj)) {
    if (typeof value === 'string') acc.push(value)
    else if (Array.isArray(value)) {
      for (const item of value) {
        if (typeof item === 'string') acc.push(item)
        else collectStrings(item, acc, seen)
      }
    } else collectStrings(value, acc, seen)
  }
}

function collectFoKerndoelen(data) {
  const list = data.FoSet
  const sets = Array.isArray(list) ? list : list ? Object.values(list) : []
  const byId = new Map()
  for (const set of sets) {
    const vak = Array.isArray(set.Vakleergebied) ? set.Vakleergebied[0] : set.Vakleergebied
    const vakTitle = vak?.title ?? null
    const niveau = Array.isArray(vak?.Niveau) ? vak.Niveau.map((n) => n.title ?? n.description).filter(Boolean) : []
    const niveauLabels = {}
    if (Array.isArray(vak?.Niveau)) {
      for (const n of vak.Niveau) if (n?.title && n?.description) niveauLabels[n.title] = n.description
    }
    const domeinen = Array.isArray(set.FoDomein) ? set.FoDomein : set.FoDomein ? [set.FoDomein] : []
    for (const domein of domeinen) {
      const kernzinnen = Array.isArray(domein.FoKernzin) ? domein.FoKernzin : domein.FoKernzin ? [domein.FoKernzin] : []
      for (const kz of kernzinnen) {
        if (!kz?.id) continue
        const blob = []
        collectStrings({ set: set.title, vak: vakTitle, domein: domein.title, kernzin: kz, doelzinnen: kz.FoDoelzin }, blob, new Set())
        const existing = byId.get(kz.id)
        if (existing) {
          for (const n of niveau) if (!existing.niveau.includes(n)) existing.niveau.push(n)
          Object.assign(existing.niveauLabels, niveauLabels)
          if (!existing.vak && vakTitle) existing.vak = vakTitle
          continue
        }
        byId.set(kz.id, {
          id: kz.id,
          prefix: `Kerndoel ${kz.prefix ?? ''}`.trim(),
          type: 'FoKernzin',
          kerndoelLabel: null,
          description: kz.description ?? null,
          title: kz.description ?? kz.title ?? null,
          vak: vakTitle,
          set: set.title ?? null,
          domein: domein.title ?? null,
          niveau,
          niveauLabels,
          text: blob.join('\n'),
        })
      }
    }
  }
  return [...byId.values()]
}

// Build uuid -> {vak, domein} from KerndoelVakleergebied -> KerndoelDomein -> Kerndoel links.
function buildSubjectMap(data) {
  const map = new Map()
  const vakList = data.KerndoelVakleergebied
  const vaks = Array.isArray(vakList) ? vakList : vakList ? Object.values(vakList) : []
  for (const vak of vaks) {
    const vakTitle = vak.title ?? vak.naam ?? null
    const domeinen = vak.KerndoelDomein ?? []
    for (const domein of Array.isArray(domeinen) ? domeinen : Object.values(domeinen)) {
      const domeinTitle = domein.title ?? domein.naam ?? null
      const links = domein.Kerndoel ?? []
      for (const link of Array.isArray(links) ? links : Object.values(links)) {
        const id = linkId(link)
        if (id) map.set(id, { vak: vakTitle, domein: domeinTitle })
      }
    }
  }
  return map
}

function collectKerndoelen(data) {
  const subjects = buildSubjectMap(data)
  const entities = []
  for (const type of KERDOEL_TYPES) {
    const list = data[type]
    const arr = Array.isArray(list) ? list : list ? Object.values(list) : []
    for (const entity of arr) {
      if (type === 'Kerndoel' && entity.id && subjects.has(entity.id)) {
        entities.push({ ...toEntity(type, entity), ...subjects.get(entity.id) })
      } else if (type === 'Kerndoel') {
        entities.push(toEntity(type, entity))
      }
      // Vakleergebied/Domein/Uitstroomprofiel wrappers are navigation structure,
      // not searchable kerndoelen themselves; their kerndoelen appear in the
      // top-level Kerndoel list with vak/domein annotations.
    }
  }
  return entities
}

function main() {
  const args = parseArgs(process.argv)
  const mode = args._[0]
  const dataFile =
    args.data || process.env.CURRICULUM_DATA ||
    path.resolve('../curriculum-restapi-dev/curriculum-store/data/curriculum.jsontag')
  if (!fs.existsSync(dataFile)) {
    console.error(`data file not found: ${dataFile}\npass --data <path> or set CURRICULUM_DATA`)
    process.exit(2)
  }
  const data = JSONTag.parse(fs.readFileSync(dataFile, 'utf8'))
  const layer = args.layer || 'flat'
  const entities = layer === 'fo' ? collectFoKerndoelen(data) : collectKerndoelen(data)
  let output
  if (mode === 'dump') {
    output = entities
  } else if (mode === 'search') {
    const keywords = String(args.keywords || '')
      .split(',')
      .map((k) => k.trim().toLowerCase())
      .filter(Boolean)
    if (!keywords.length) {
      console.error('search mode needs --keywords "a,b,c"')
      process.exit(2)
    }
    output = entities
      .map((e) => ({ ...e, matched: keywords.filter((k) => e.text.toLowerCase().includes(k)) }))
      .filter((e) => e.matched.length)
      .map(({ matched, ...rest }) => ({ ...rest, matchedKeywords: matched }))
  } else {
    console.error('usage: search-kerndoelen.mjs --data <file> [--layer flat|fo] dump|search --keywords "a,b"')
    process.exit(2)
  }
  const json = JSON.stringify(output, null, 2)
  if (args.out) {
    fs.writeFileSync(args.out, json)
    console.error(`wrote ${output.length} entities to ${args.out}`)
  } else {
    console.log(json)
  }
}

main()
