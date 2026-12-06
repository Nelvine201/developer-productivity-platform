# Architecture

> **Status:** Phase 0 — High-level direction only. No application code or database tables exist yet. All stack choices below are **Proposed**, and implementation specifics marked **Undecided** will be resolved via inspect-and-propose before writing code.

## High-Level System Direction

The system is structured around three agreed architectural characteristics:

1. **Desktop-first client** running on the developer's workstation.
2. **Central online backend API** communicating over **HTTPS and JSON** *(Proposed)*.
3. **Central relational database** allowing each individual developer account to access their data across computers.

```text
[ Desktop Client (Proposed: Wails / Go / HTML / CSS / JS) ]
                          |
               HTTPS + JSON (Proposed)
                          |
                          v
[ Central Backend API (Proposed: Go / Gin) ]
                          |
                          v
[ Database (Proposed: PostgreSQL) ]
```

## Active Local Tools vs. Proposed Architecture Choices

### Active Local Tools & Environment

The following tools and services are verified installed or active in the Kali development environment (with no application code, project packages, or database tables created yet):

| Tool / Service | Verified State | Notes |
| --- | --- | --- |
| Go | `1.27.4` installed | Available for backend and desktop application development. |
| Git | `2.53.0` installed (active local version control) | Local repository initialized on `main` at `/home/kali/developer-productivity-platform` (no commits or remote yet). |
| Node.js / npm | Node.js `24.22.2`, npm `12.2.2` installed | Available locally if needed for frontend or Wails asset tooling. |
| PostgreSQL | PostgreSQL `18` cluster online | Database service is running; no project databases or tables created yet. |
| Antigravity | Active (connected to Kali through SSH) | AI-assisted development workflow environment. |

### Proposed Technology Stack

The application-level architecture choices below remain **Proposed** and are not yet implemented or locked in:

| Layer                  | Proposed Choice                        | Status   | Notes                                                                          |
| ---------------------- | -------------------------------------- | -------- | ------------------------------------------------------------------------------ |
| Desktop application    | Wails, Go, HTML, CSS, and JavaScript   | Proposed | Desktop-first UI shell and frontend (Wails CLI/project not yet initialized).   |
| Backend service        | Go with Gin                            | Proposed | Central online HTTP API server (Gin not yet added/implemented).                |
| API protocol & format  | HTTPS and JSON                         | Proposed | Transport and payload format between desktop client and backend.               |
| Database               | PostgreSQL                             | Proposed | Central persistent storage for accounts and productivity data.                 |
| Remote hosting         | GitHub                                 | Proposed | Proposed remote repository hosting (no remote configured yet).                 |

## Undecided Technical Details

The following architectural decisions have **not** been finalized and are intentionally left **Undecided** until their corresponding phases:

- **Repository layout:** Monorepo (desktop + backend in one repository) vs. separate repositories/Go modules — **Undecided**.
- **Authentication mechanism:** Session tokens, JWTs, refresh flow, and password hashing parameters — **Undecided** (Phase 1).
- **Database schema & migrations:** Table definitions, PostgreSQL driver/query approach, and migration tooling — **Undecided** (Phase 1; no database tables exist in Phase 0).
- **Offline/connectivity model:** Whether the desktop client caches data locally when offline or requires an active backend connection — **Undecided**.
- **Frontend structure:** Plain HTML/CSS/JS organization vs. build tooling/components — **Undecided**.
- **Hosting, TLS, and deployment:** Where the central backend and PostgreSQL database will be hosted and how HTTPS certificates are managed — **Undecided**.
- **Testing & packaging strategy:** Unit/integration test setup and Wails target OS builds — **Undecided** (addressed across phases and finalized in Phase 6).

## Architectural Discipline

- Decisions will be recorded here (and/or in [`PROJECT_OVERVIEW.md`](PROJECT_OVERVIEW.md)) with their reasons before implementation begins.
- No database tables, API endpoints, or application modules are introduced until their phase is active and approved.
