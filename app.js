// Nello website skeleton (CYC-20261210-P9JHG-10). Browser glue around the
// shared matching module. All state lives in localStorage under STORAGE_KEY;
// nothing leaves the browser.

import { matchKerndoelen } from './matching.mjs'

const STORAGE_KEY = 'nello.v1.projects'

const els = {
  ai: document.getElementById('ai-select'),
  description: document.getElementById('description'),
  loadExample: document.getElementById('load-example'),
  match: document.getElementById('match'),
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
  els.loadExample.addEventListener('click', loadExample)
  els.match.addEventListener('click', onMatch)
  els.save.addEventListener('click', onSave)
  els.clearAll.addEventListener('click', onClearAll)
  renderSaved()
}

async function loadExample() {
  const res = await fetch('tests/descriptions/pond-temperature.md')
  els.description.value = (await res.text()).trim()
}

function onMatch() {
  const description = els.description.value.trim()
  if (!description) {
    els.description.focus()
    return
  }
  pendingMatches = matchKerndoelen(entities, description, { limit: 25 }).map((m) => ({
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
      title.textContent = `${m.prefix} — ${m.kerndoelLabel ?? m.title ?? ''}`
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
      head.textContent = `${new Date(p.createdAt).toLocaleString('nl-NL')} · AI: ${p.ai}`
      const desc = document.createElement('p')
      desc.className = 'desc'
      desc.textContent = p.description
      const ul = document.createElement('ul')
      for (const m of p.matches) {
        const li = document.createElement('li')
        if (m.confirmed) li.className = 'confirmed'
        li.textContent = `${m.prefix} — ${m.kerndoelLabel ?? m.title ?? ''}`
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
