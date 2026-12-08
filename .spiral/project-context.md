---
id: CTX-20261208-P9JHG-1
---

# Project Context

## Purpose

Long-lived context that helps an agent understand the project without pretending to be a complete history.

## Project

Name: Nello

Repository/baseline: https://github.com/Hoxolotl/Nello (authoritative branch `main`)

Project causal-graph namespace: `https://github.com/Hoxolotl/Nello#`

Spiral methodology reference: `.spiral-core` submodule (git@github.com:muze-labs/spiral-developer), not yet initialized locally.

## Intake state

Status: **Incomplete** <!-- Incomplete | Complete | Stale -->

Human-confirmed complete on: <!-- date / reference, or leave blank while incomplete -->

| Required topic | Disposition | Notes / source |
|---|---|---|
| Purpose, users/stakeholders, goals | Pending | |
| Current posture | Pending | |
| Important outcomes / metrics | Pending | |
| Consequential prior decisions / reversibility | Pending | |
| Invariants / commitments | Pending | |
| Known / tolerated problems | Pending | |
| Reliable feedback / reality sources | Pending | |
| Knowledge gaps / affinity needs | Pending | |
| Relevant future direction | Pending | |
| Risk-discovery / metric-profile disposition | Pending | |
| Integration target / pre-merge validation | Pending | |

<!-- Pending is not a valid final disposition. Unknown / Not relevant / Deferred with reason are valid explicit outcomes. While Status is Incomplete or Stale, surface the remaining Pending topics in every user-visible response while intake remains active. -->

## Integration context

Authoritative integration branch/ref: `main` (origin/main, https://github.com/Hoxolotl/Nello)

Integration/review boundary: Pull requests into `main` on GitHub

Spiral pre-merge validation: `node .spiral-core/bin/spiral.mjs validate integration --base main --head <cycle-branch> --base-branch main --head-branch <cycle-branch-name>` plus normal project CI. Requires the `.spiral-core` submodule and `pip install -r .spiral-core/requirements.txt`.

<!-- Local cycle acceptance means ready to propose for integration. Before merge, validate the actual current target + candidate or the hosting platform's exact prospective merged result. -->

## Intended users

## Current direction

## Governing plans / roadmaps

| Plan / durable reference | Authority / status | Current position | Reconsider / review trigger |
|---|---|---|---|
| | | | |

<!-- Optional: use when a multi-cycle implementation plan, migration sequence, roadmap, or equivalent human-confirmed direction actually governs future cycle choices. Do not invent a long-range plan for ceremony. Re-read the referenced plan before selecting a next cycle; recent discoveries may revise it but should not silently replace it. -->

## Project goals and important outcomes

<!-- Include qualitative outcomes as well as metrics. Unknown/unmeasured is a valid state. -->

| Outcome / metric | Why it matters | Desired/acceptable level | Current evidence / unknown |
|---|---|---|---|
| | | | |

## Project posture

<!-- Describe in ordinary language (for example exploratory, growing, established service, maintenance, migration). This is context, not a maturity score. -->

## Consequential prior decisions

| Decision / commitment | Why it still matters | Reversibility / exit cost | Source/confidence |
|---|---|---|---|
| | | | |

## Core concepts / vocabulary

| Term | Meaning | Source/confidence |
|---|---|---|
| | | | |

## Active engineering culture

| Culture/profile | Version/source | Applicability here | Why active here | Local deviations |
|---|---|---|---|---|
| None adopted | | | | |

<!-- In Turtle, use sd:adoptsCulture when exact culture-version provenance is materially useful. -->

## Active warning profiles

| Warning profile | Version/source | Applicability here | Why active here | Local deviations |
|---|---|---|---|---|
| None adopted | | | | |

<!-- In Turtle, use sd:adoptsWarningProfile. Warning profiles are replaceable inspection lenses, not culture or automatic blockers. -->

## Intake risk-discovery profiles

| Profile / custom lens | Use / exclude / defer | Applicability here | Why |
|---|---|---|---|
| | | | |

<!-- Plain Markdown discovery prompts are enough for now. A selected profile does not prove that its candidate risks exist. -->

## Intake metric profiles

| Profile / custom metric lens | Use / exclude / defer | Applicability here | Why |
|---|---|---|---|
| | | | |

## Important current constraints

| Constraint | Source | Why it matters |
|---|---|---|
| | | |

## Important dependencies / external systems

| Dependency | Role | Replaceability/constraint | Review scope |
|---|---|---|---|
| `.spiral-core` submodule (muze-labs/spiral-developer) | Spiral Developer methodology + CLI | Version-pinned by submodule commit | `.spiral-core/` |

## Known / tolerated problems and risks

| Concern | Current disposition | Evidence/source | Notes |
|---|---|---|---|
| | Accepted / Deferred / Investigate / Unknown | | |

## Reliable feedback / reality sources

| Source | What it can tell us | Limits / freshness |
|---|---|---|
| | | |

## Areas needing affinity / human guidance

| Area | What is poorly understood | Useful people/sources |
|---|---|---|
| | | |

## Known legacy areas

| Area/capability | Confidence | Notes |
|---|---|---|
| | Opaque / Characterized / Traced / Governed | |

## Later possibilities

<!-- Record without designing for them now. -->

## Durable non-goals

## Links
