---
id: CUL-20261208-P9JHG-2
---

# Engineering Culture — adoption record

## Purpose

Records that Nello intentionally adopts the **Muze engineering culture** profile. Culture is defeasible influence on underdetermined engineering choices, not a hidden requirement or machine-checkable constraint. Distinguish culturally preferred choices from hard constraints, and record material deviations with `sd:shapedBy` provenance where they matter.

## Canonical sources

| Source | Commit/version | Role |
|---|---|---|
| `cultures/muze-engineering.md` in muze-labs/spiral-developer | `b3c1bceb3a5a9d93c08797d12bfb5ff7ba144fc3` (2026-11-15) | Organization culture profile being adopted |
| Local checkout used for this pinning | `/Volumes/darknas/Documents/Projects/spiral-developer` @ `b3c1bceb3a5a9d93c08797d12bfb5ff7ba144fc3` | Pinning reference; not a commit of this repository |
| `.spiral-core` submodule (`git@github.com:muze-labs/spiral-developer`) | declared in `.gitmodules`, not yet registered in the index or initialized | Intended canonical in-repo location once `git submodule add` is run |

## Human validation / recognition

Adopted by the project human during the guided brownfield intake on 2026-12-08 (source: SRC-20261208-P9JHG-4; frame persisted in CTX-20261208-P9JHG-1). The agent did not self-certify cultural accuracy.

## Adoption / scope

Applies to engineering choices across Nello (prototype included). **Muze library stewardship is explicitly not adopted** — Nello has no Muze-owned shared packages yet; revisit if we create shared tooling. The old Solid Workbench stack (SimplyFlow/Muze design system) is not a current constraint: Nello is a new direction and the prototype's stack is open.

## Historical rationale / current uncertainty

The Muze profile was shaped for interactive web work (frontend-first probes, thin vertical slices, readable correctable code). Whether all of its heuristics fit a small pupil-facing prototype is untested; revisit if the profile's assumptions (e.g. Muze libraries as the default stack) stop matching this project.
