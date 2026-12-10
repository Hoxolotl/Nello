// Nello website skeleton (CYC-20261210-P9JHG-10). Browser glue around the
// shared matching module. All state lives in localStorage under STORAGE_KEY;
// nothing leaves the browser.

import { matchKerndoelen, availableNiveaus, kerndoelUrl } from './matching.mjs'

const STORAGE_KEY = 'nello.v1.projects'
// All SLO opendata links open in one shared new tab (named target), not a new
// tab per link.
const SLO_LINK_TARGET = 'slo-opendata'

const els = {
  ai: document.getElementById('ai-select'),
  description: document.getElementById('description'),
  match: document.getElementById('match'),
  loader: document.getElementById('loader'),
  niveauChecks: document.getElementById('niveau-checks'),
  resultsCard: document.getElementById('results-card'),
  results: document.getElementById('results'),
  save: document.getElementById('save'),
  saved: document.getElementById('saved'),
  clearAll: document.getElementById('clear-all'),
}

let entities = []
let pendingMatches = []

function loadProjects() {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEY)) ?? []
  } catch {
    return []
  }
}

function storeProjects(projects) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(projects))
}

async function init() {
  const res = await fetch('data/kerndoelen.json')
  entities = await res.json()
  renderNiveauChecks()
  document.querySelectorAll('button[data-description]').forEach((btn) => {
    btn.addEventListener('click', () => loadExample(btn.dataset.description))
  })
  els.match.addEventListener('click', onMatch)
  els.save.addEventListener('click', onSave)
  els.clearAll.addEventListener('click', onClearAll)
  renderSaved()
}

function renderNiveauChecks() {
  const groups = availableNiveaus(entities)
  els.niveauChecks.replaceChildren(
    ...groups.map((g) => {
      const col = document.createElement('fieldset')
      col.className = 'nello-niveau-col'
      const legend = document.createElement('legend')
      legend.textContent = g.group
      col.append(legend)
      for (const n of g.items) {
        const id = `niveau-${n.title.replace(/[^a-z0-9]+/gi, '-')}`
        const label = document.createElement('label')
        label.className = 'nello-niveau-check'
        label.htmlFor = id
        const cb = document.createElement('input')
        cb.type = 'checkbox'
        cb.id = id
        cb.value = n.title
        const text = document.createElement('span')
        text.textContent = n.label ? `${n.title} — ${n.label}` : n.title
        label.append(cb, text)
        col.append(label)
      }
      return col
    })
  )
}

function selectedNiveaus() {
  return [...els.niveauChecks.querySelectorAll('input:checked')].map((cb) => cb.value)
}

async function loadExample(path) {
  const res = await fetch(path)
  els.description.value = (await res.text()).trim()
}

async function onMatch() {
  const description = els.description.value.trim()
  if (!description) {
    els.description.focus()
    return
  }
  els.match.disabled = true
  els.loader.hidden = false
  els.resultsCard.hidden = true
  // Deliberate ~1s UX delay with loader before results appear.
  await new Promise((resolve) => setTimeout(resolve, 1000))
  pendingMatches = matchKerndoelen(entities, description, { limit: 25, niveaus: selectedNiveaus() }).map((m) => ({
    id: m.id,
    prefix: m.prefix,
    kerndoelLabel: m.kerndoelLabel,
    title: m.title,
    vak: m.vak ?? null,
    domein: m.domein ?? null,
    niveau: m.niveau ?? [],
    matchedKeywords: m.matchedKeywords,
    confirmed: false,
  }))
  els.loader.hidden = true
  els.match.disabled = false
  renderPending()
}

function renderPending() {
  els.resultsCard.hidden = pendingMatches.length === 0
  els.results.replaceChildren(
    ...pendingMatches.map((m, i) => {
      const li = document.createElement('li')
      const cb = document.createElement('input')
      cb.type = 'checkbox'
      cb.checked = m.confirmed
      cb.addEventListener('change', () => {
        m.confirmed = cb.checked
      })
      const body = document.createElement('div')
      const title = document.createElement('span')
      title.className = 'prefix'
      const link = document.createElement('a')
      link.href = kerndoelUrl(m) ?? '#'
      link.target = SLO_LINK_TARGET
      // No rel=noopener/noreferrer: those force a fresh tab per click, which
      // would defeat the shared named target above. opendata.slo.nl is a
      // trusted read-only source.
      link.title = 'Bekijk dit kerndoel in de SLO opendata API'
      link.textContent = m.prefix
      title.append(link, document.createTextNode(` — ${m.kerndoelLabel ?? m.title ?? ''}`))
      const meta = document.createElement('div')
      meta.className = 'meta'
      meta.textContent = [m.vak, m.domein, (m.niveau ?? []).join(', ')].filter(Boolean).join(' · ')
      const kw = document.createElement('div')
      kw.className = 'kw'
      kw.textContent = `trefwoorden: ${m.matchedKeywords.join(', ')}`
      body.append(title, meta, kw)
      li.append(cb, body)
      return li
    })
  )
}

function onSave() {
  const description = els.description.value.trim()
  if (!description || !pendingMatches.length) return
  const projects = loadProjects()
  projects.unshift({
    id: crypto.randomUUID(),
    ai: els.ai.value,
    description,
    niveaus: selectedNiveaus(),
    createdAt: new Date().toISOString(),
    matches: pendingMatches,
  })
  storeProjects(projects)
  pendingMatches = []
  els.resultsCard.hidden = true
  renderSaved()
}

function renderSaved() {
  const projects = loadProjects()
  els.saved.replaceChildren(
    ...projects.map((p) => {
      const div = document.createElement('div')
      div.className = 'saved-project'
      const head = document.createElement('div')
      head.className = 'meta'
      head.textContent = `${new Date(p.createdAt).toLocaleString('nl-NL')} · AI: ${p.ai} · niveau: ${p.niveaus?.length ? p.niveaus.join(', ') : 'alle'}`
      const desc = document.createElement('p')
      desc.className = 'desc'
      desc.textContent = p.description
      const ul = document.createElement('ul')
      for (const m of p.matches) {
        const li = document.createElement('li')
        if (m.confirmed) li.className = 'confirmed'
        const link = document.createElement('a')
        link.href = kerndoelUrl(m) ?? '#'
        link.target = SLO_LINK_TARGET
        link.textContent = m.prefix
        li.append(link, document.createTextNode(` — ${m.kerndoelLabel ?? m.title ?? ''}`))
        ul.append(li)
      }
      const del = document.createElement('button')
      del.textContent = 'Verwijder project'
      del.addEventListener('click', () => {
        storeProjects(loadProjects().filter((x) => x.id !== p.id))
        renderSaved()
      })
      div.append(head, desc, ul, del)
      return div
    })
  )
}

function onClearAll() {
  localStorage.removeItem(STORAGE_KEY)
  renderSaved()
}

init()
