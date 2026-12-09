# Developer Productivity Platform

> **Current Status:** Phase 0 Complete — Ready to begin Phase 1 (Authentication and Database).

## Overview

The **Developer Productivity Platform** is a desktop-first productivity application designed for individual developers. Each developer has an individual account backed by a central online backend so they can access their data across computers.

For full details, see the documentation in [`docs/`](docs/):

- [Project Overview](docs/PROJECT_OVERVIEW.md) — Product direction, MVP scope, project discipline, and decision status.
- [Roadmap](docs/ROADMAP.md) — Sequential development phases (Phases 0–6).
- [Architecture](docs/ARCHITECTURE.md) — Proposed technology stack, high-level system structure, and undecided technical choices.
- [UI/UX Specification](docs/UI_UX_SPECIFICATION.md) — Colour palette, layout shell, screen specifications, and reusable UI components.
- [Progress](docs/PROGRESS.md) — Milestone log and verification status.
- [Future Enhancements](docs/FUTURE_ENHANCEMENTS.md) — Post-MVP ideas intentionally deferred to preserve MVP focus.

## Proposed Technology Stack

*(All stack choices below are currently **Proposed** and have not yet been locked in or implemented.)*

- **Desktop application:** Wails, Go, HTML, CSS, and JavaScript
- **Backend:** Go with Gin
- **API:** HTTPS and JSON
- **Database:** PostgreSQL
- **Version control:** Git and GitHub

## MVP Scope

1. User authentication
2. Project management, phases, and milestones
3. Task management and daily planning
4. Interruption tracking and pause/resume
5. Reports and productivity dashboard

## Project Discipline

- Work on one phase at a time.
- Do not introduce unrelated features.
- Keep unfinished ideas in [`docs/FUTURE_ENHANCEMENTS.md`](docs/FUTURE_ENHANCEMENTS.md).
- Record decisions and reasons.
- Update [`docs/PROGRESS.md`](docs/PROGRESS.md) at the end of each meaningful milestone.
- Never mark a task complete without verification.
- Inspect and propose before making implementation changes.

## Running the Desktop Application

The Wails desktop application lives in [`desktop/`](desktop/). On Kali Linux (using `libwebkit2gtk-4.1-dev`), pass `-tags webkit2_41` to Wails commands.

- **Run the compiled binary:**
  ```bash
  ./desktop/build/bin/desktop
  ```
- **Run in live development mode (hot-reload):**
  ```bash
  cd desktop && ~/go/bin/wails dev -tags webkit2_41
  ```
- **Build the production binary:**
  ```bash
  cd desktop && ~/go/bin/wails build -tags webkit2_41
  ```
