---
id: CTX-20261208-P9JHG-1
---

# Project Context — Nello

## Purpose

Long-lived context that helps an agent understand the project without pretending to be a complete history.

## Project

Name: Nello

Repository/baseline: https://github.com/Hoxolotl/Nello (authoritative branch `main`)

Project causal-graph namespace: `https://github.com/Hoxolotl/Nello#`

Spiral methodology reference: `.spiral-core` submodule declared in `.gitmodules` (git@github.com:muze-labs/spiral-developer) but not yet registered/initialized; local pinning reference is `/Volumes/darknas/Documents/Projects/spiral-developer` @ `b3c1bceb3a5a9d93c08797d12bfb5ff7ba144fc3`.

## Intake state

Status: **Complete**

Human-confirmed complete on: 2026-12-08 (guided intake conversation; source record SRC-20261208-P9JHG-4; confirmed frame summarized and approved as-is by the human).

| Required topic | Disposition | Notes / source |
|---|---|---|
| Purpose, users/stakeholders, goals | Confirmed | SRC-20261208-P9JHG-4; see "Project goals" below |
| Current posture | Exploratory prototype | Confirmed 2026-12-08 |
| Important outcomes / metrics | User outcomes only; no numeric metrics (unmeasured) | Metric profile exploratory-product adopted |
| Consequential prior decisions / reversibility | "Remove old code" wipe (`bb72bca`) is final — mine history selectively; Spiral adoption stands (commit `15ed42e`) | Reversible only via git history at `0b9708e` |
| Invariants / commitments | Prototype account-less + localStorage-only; SLO curriculum database read-only | Confirmed 2026-12-08 |
| Known / tolerated problems | AI coverage assessment approximate; text→kerndoelen matching fuzzy | Accepted for prototype |
| Reliable feedback / reality sources | Pupils trying the prototype; teachers reviewing coverage | Confirmed 2026-12-08 |
| Knowledge gaps / affinity needs | "Select your AI" mechanism; whether a browser-sandboxed AI can query the local simplystore curriculum-store at all | Drives first-cycle choice |
| Relevant future direction | Old Solid Workbench roadmaps do NOT govern the prototype; Solid (pods, logins, teacher authorization, pupil-pod progress) is the later end goal | Confirmed 2026-12-08 |
| Risk-discovery / metric-profile disposition | user-facing-interaction + 2 custom lenses adopted; brownfield-general and broad risks catalog not adopted; metric profile exploratory-product adopted | See tables below |
| Integration target / pre-merge validation | `main` + PRs on GitHub + `spiral validate integration` pre-merge + CI; no merge queue | Confirmed 2026-12-08 |

## Integration context

Authoritative integration branch/ref: `main` (origin/main, https://github.com/Hoxolotl/Nello)

Integration/review boundary: Pull requests into `main` on GitHub

Spiral pre-merge validation: `node .spiral-core/bin/spiral.mjs validate integration --base main --head <cycle-branch> --base-branch main --head-branch <cycle-branch-name>` plus normal project CI. Requires the `.spiral-core` submodule registered/initialized and `pip install -r .spiral-core/requirements.txt`. No merge queue/train.

<!-- Local cycle acceptance means ready to propose for integration. Before merge, validate the actual current target + candidate or the hosting platform's exact prospective merged result. -->

## Intended users

- **Pupils** (primary): select an AI, describe a project in a form, see which curricula/kerndoelen the project covers and a graphic of their current level.
- **Teachers** (later phase): authorize projects, mark completed goals, track individual kerndoelen.

## Current direction

Build the prototype: a simple account-less website where a pupil picks an AI, fills in a project-description form, the AI checks the description against the SLO opendata curriculum database, and the site shows (and keeps updated) a graphic of the pupil's current level. Results stay in browser localStorage.

## Governing plans / roadmaps

| Plan / durable reference | Authority / status | Current position | Reconsider / review trigger |
|---|---|---|---|
| None governing the prototype | Old Solid Workbench roadmaps (in history at `0b9708e:design/`) explicitly do not apply for now | Prototype phase | Revisit when moving to the Solid-based end goal |

## Project goals and important outcomes

| Outcome / metric | Why it matters | Desired/acceptable level | Current evidence / unknown |
|---|---|---|---|
| Pupil completes the core flow end-to-end (pick AI → describe project → see coverage + level graphic) | The reason Nello exists | Works in the prototype without accounts | Unknown — nothing built yet |
| Coverage assessment shown is plausible to a teacher | Trust in the AI's kerndoelen matching | Tolerated approximate for prototype | Known tolerated problem |
| Level graphic reflects and updates stored results | Visible progress for the pupil | localStorage-backed | Unknown — not built |

## Project posture

Exploratory prototype: learning whether the product/technical framing is useful. Not an established service; service-health metrics do not apply yet.

## Consequential prior decisions

| Decision / commitment | Why it still matters | Reversibility / exit cost | Source/confidence |
|---|---|---|---|
| "Remove old code" (`bb72bca`) wiped the imported Solid Workbench codebase; wipe is final | Defines that Nello starts empty; old code is reference only | Reversible only by mining git history (`0b9708e`) | Explicit, human-confirmed 2026-12-08 |
| Spiral Developer process adopted (`.spiral/` causal graph, cycle branches) | Governs how we develop from here | Reversible by human decision | Explicit, commit `15ed42e` |

## Core concepts / vocabulary

| Term | Meaning | Source/confidence |
|---|---|---|
| Kerndoel | Dutch national core curriculum goal (SLO); the unit of pupil progress | Explicit (human), domain knowledge |
| SLO opendata | Stichting Leerplan Ontwikkeling open curriculum data | Explicit (human) |
| curriculum-store | Local simplystore-based database of the SLO opendata at `/Volumes/darknas/Documents/Projects/curriculum-restapi-dev/curriculum-store` | Explicit path; schema still to inspect |
| SimplyStore | Browser-side RDF store (IndexedDB) used by curriculum-store | Inferred from human's words; to verify |
| Solid Pod | Pupil's own data storage in the later Solid-based phase | Explicit (human), future |
| Nello | This project: pupil-facing website bridging project descriptions to curriculum coverage | Explicit |

## Active engineering culture

| Culture/profile | Version/source | Applicability here | Why active here | Local deviations |
|---|---|---|---|---|
| Muze engineering culture (CUL-20261208-P9JHG-2) | muze-labs/spiral-developer `cultures/muze-engineering.md` @ `b3c1bceb3a5a9d93c08797d12bfb5ff7ba144fc3` | Engineering choices across Nello | Human-adopted in intake 2026-12-08 | Muze stack (SimplyFlow etc.) is NOT a constraint here; prototype stack open. Library stewardship not adopted |

## Active warning profiles

| Warning profile | Version/source | Applicability here | Why active here | Local deviations |
|---|---|---|---|---|
| Human impact and epistemic (WPF-20261208-P9JHG-3, pins WPF-HUMAN-001) | muze-labs/spiral-developer `warning-profiles/human-impact-and-epistemic.md` @ `b3c1bceb3a5a9d93c08797d12bfb5ff7ba144fc3` | Consequential decisions involving pupils (minors) and AI assessment of their work | Human-adopted in intake 2026-12-08 | None yet |

## Intake risk-discovery profiles

| Profile / custom lens | Use / exclude / defer | Applicability here | Why |
|---|---|---|---|
| user-facing-interaction (bundled, @ `b3c1bceb…`) | **Use** | Can pupils discover/complete/recover the core task | Pupils are the primary users |
| Custom: AI-in-browser vs local curriculum DB | **Use** | Whether a browser-sandboxed AI can query the local simplystore curriculum-store at all | The central prototype feasibility question |
| Custom: verifiable .ttl agreements | **Use** | Future flow description→kerndoelen→teacher acceptance→verification→save-in-pupil-pod; interface/API for encrypting or truth-proving agreements in .ttl files | Human-flagged later-phase requirement |
| brownfield-general (bundled) | **Exclude** | Fresh prototype; legacy risks only if we mine old code | Not currently applicable |
| catalogs/risks.md (broad) | **Exclude** | Too broad for a small prototype | Avoid warning fatigue |

## Intake metric profiles

| Profile / custom metric lens | Use / exclude / defer | Applicability here | Why |
|---|---|---|---|
| exploratory-product (bundled, @ `b3c1bceb…`) | **Use** | Signals: core task completable, cost to test assumptions, unresolved blockers | Matches exploratory-prototype posture |
| established-service (bundled) | **Exclude** | No service continuity/latency concerns yet | Not an established service |

## Important current constraints

| Constraint | Source | Why it matters |
|---|---|---|
| Prototype has no accounts and no server-side storage; results in browser localStorage | Human commitment 2026-12-08 | Privacy of pupil data; keeps prototype simple |
| SLO curriculum database is read-only reference | Human commitment 2026-12-08 | curriculum-store must never be written by Nello |
| Pupil data stays in the pupil's browser during the prototype | Human commitment 2026-12-08 | School context; minors' data |

## Important dependencies / external systems

| Dependency | Role | Replaceability/constraint | Review scope |
|---|---|---|---|
| curriculum-store (`/Volumes/darknas/Documents/Projects/curriculum-restapi-dev/curriculum-store`, part of curriculum-restapi-dev) | SLO opendata ground truth for curricula/kerndoelen; simplystore-based | Read-only; schema/API to inspect | Needed for any coverage feature |
| AI provider(s) behind "select your AI" | Checks project description against curriculum | TBD — mechanism unknown | Open question for first cycle |
| spiral-developer methodology (`.spiral-core` submodule, declared not registered) | Process + CLI + ontology | Local checkout @ `b3c1bceb…` until submodule is added | Process governance |

## Known / tolerated problems and risks

| Concern | Current disposition | Evidence/source | Notes |
|---|---|---|---|
| AI coverage assessment will be approximate | Accepted (prototype) | Human, 2026-12-08 | Show uncertainty, don't overclaim |
| Text→kerndoelen matching is fuzzy | Accepted (prototype) | Human, 2026-12-08 | Matching is best-effort |
| Browser-sandboxed AI querying local curriculum DB may not work at all | Investigate | Human-flagged knowledge gap | Candidate first-cycle uncertainty |

## Reliable feedback / reality sources

| Source | What it can tell us | Limits / freshness |
|---|---|---|
| Pupils trying the prototype | Whether the core flow is understandable/completable | Small sample; qualitative |
| Teachers reviewing coverage | Whether kerndoelen assessment is plausible | Requires teacher time |
| curriculum-store itself | Ground truth for curricula/kerndoelen structure | Static opendata; schema to inspect |

## Areas needing affinity / human guidance

| Area | What is poorly understood | Useful people/sources |
|---|---|---|
| "Select your AI" mechanism | Which AIs, how called (API key? local model?), how sandboxed | Human |
| curriculum-store schema/API | How to query SLO data from the browser via simplystore | curriculum-restapi-dev project |
| SLO kerndoelen domain model | vak/leerjaar/niveau structure of kerndoelen | SLO opendata + human |
| Legacy Solid Workbench code | Exists only in history at `0b9708e`; wiped from HEAD | Mine selectively if needed |

## Known legacy areas

| Area/capability | Confidence | Notes |
|---|---|---|
| Solid Workbench suite (old apps: launcher, Contacts, Files, Profile, Presenter, Notebook, Resource Viewer) | Opaque | Present only at initial commit `0b9708e`; deleted by `bb72bca`; not part of Nello's direction for the prototype |

## Later possibilities

- Solid-based phase: pupils get Pods; teachers authorize projects, mark completed kerndoelen, track individual progress.
- Verifiable .ttl-based agreements for the description→kerndoelen→acceptance→verification→save-in-pupil-pod flow (encrypting or truth-proving agreements).
- Server-side component if the prototype outgrows localStorage.

## Durable non-goals

- No accounts, no server-side pupil storage in the prototype.
- Never write to the SLO curriculum database.
- Old Solid Workbench roadmaps do not govern the prototype.
- No npm publication or deployment of the old suite.

## Links

- Intake source record: `.spiral/sources/SRC-20261208-P9JHG-4.md`
- Culture adoption: `.spiral/culture.md` (CUL-20261208-P9JHG-2)
- Warning profile: `.spiral/warning-profiles/human-impact-and-epistemic.md` (WPF-20261208-P9JHG-3)
- Curriculum data: `/Volumes/darknas/Documents/Projects/curriculum-restapi-dev/curriculum-store`
- Methodology: `/Volumes/darknas/Documents/Projects/spiral-developer` @ `b3c1bceb3a5a9d93c08797d12bfb5ff7ba144fc3` (until `.spiral-core` is registered)
