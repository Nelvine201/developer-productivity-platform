# Project Overview

## Product Direction

- **Desktop-first:** The primary user experience is a desktop application tailored to an individual developer's workflow.
- **Individual accounts:** Each developer has an individual account.
- **Cross-computer access:** User data is stored in a central online backend so developers can access their data across multiple computers.

## MVP Scope

The initial release (MVP) is strictly limited to the following five capabilities:

1. **User authentication**
2. **Project management, phases, and milestones**
3. **Task management and daily planning**
4. **Interruption tracking and pause/resume**
5. **Reports and productivity dashboard**

Detailed functional specifications and acceptance criteria for each MVP item are **Undecided** and will be inspected and proposed one phase at a time before implementation.

## Out of Scope for MVP

Ideas outside the five MVP capabilities above are deferred to [`FUTURE_ENHANCEMENTS.md`](FUTURE_ENHANCEMENTS.md) and must not be introduced during MVP phases.

## Project Discipline

All work on this repository follows these working rules:

- **One phase at a time:** Complete and verify the current phase before moving to the next.
- **No unrelated features:** Do not introduce features outside the active phase and agreed MVP scope.
- **Park unfinished ideas:** Record out-of-scope or unscheduled ideas in [`FUTURE_ENHANCEMENTS.md`](FUTURE_ENHANCEMENTS.md).
- **Record decisions and reasons:** Document architectural and product decisions along with their rationale before acting on them.
- **Track progress:** Update [`PROGRESS.md`](PROGRESS.md) at the end of each meaningful milestone.
- **Verify before completion:** Never mark a task complete without verification.
- **Inspect and propose first:** Inspect the current state and propose changes before making implementation edits.

## Decision Log

| Area | Decision | Status | Reason / Notes |
| --- | --- | --- | --- |
| Product form factor | Desktop-first application | Agreed | Matches target developer workflow. |
| Account model | Individual developer accounts | Agreed | MVP focuses on single-developer productivity; team collaboration is deferred. |
| Data persistence | Central online backend | Agreed | Enables developers to access their data across computers. |
| Technology stack (proposed) | Wails, Gin, HTTPS/JSON, GitHub, HTML/CSS/JS architecture | Proposed | Proposed application stack and remote hosting; not yet installed, configured, or finalized in code. |
| Repository layout | Monorepo (`backend/`, `desktop/`, `docs/`) | Agreed | Keeps desktop client and central backend decoupled with separate Go modules inside one repository. |
| Verified local tools & services | Go `1.27.4`, Git `2.53.0` (repo on `main` with GitHub `origin`), Node.js `24.22.2`, npm `12.2.2`, PostgreSQL `18.6` (installed, `18/main` currently `down`), Antigravity (via SSH) | Installed / Verified | Verified present in the Kali development environment; usage in project code awaits Phase 0/1+. |
| Auth protocol, DB schema, hosting | — | Undecided | To be inspected and proposed when entering the relevant phase. |
