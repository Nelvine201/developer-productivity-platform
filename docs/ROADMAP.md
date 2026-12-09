# Roadmap

Development follows a strict sequential order—working on **one phase at a time** without introducing unrelated features. Each phase requires inspection, proposal, implementation, and verification before moving forward.

## Phases

### Phase 0: Planning and foundation *(Completed)*
- Established core project documentation (`README.md`, `docs/PROJECT_OVERVIEW.md`, `docs/ROADMAP.md`, `docs/ARCHITECTURE.md`, `docs/PROGRESS.md`, `docs/FUTURE_ENHANCEMENTS.md`, and `docs/UI_UX_SPECIFICATION.md`).
- Verified development environment: Go `1.27.4`, Git `2.53.0`, Node.js `v24.22.2`, npm `12.2.2`, PostgreSQL `18.6` (installed, `18/main` cluster currently `down`), Wails CLI `v2.17.2`, `libgtk-3-dev`, `libwebkit2gtk-4.1-dev`, and `pkg-config`.
- Agreed monorepo layout (`backend/`, `desktop/`, `docs/`).
- Initialized starter Wails desktop app in `desktop/` and implemented the initial application shell (persistent 7-item sidebar, top header, and placeholder views), verified building with `wails build -tags webkit2_41`.

### Phase 1: Authentication and database *(Pending)*
- Covers MVP item 1: User authentication.
- Design and initialize database foundations and authentication flows.
- *Implementation details, schema, and auth mechanism:* **Undecided** (to be proposed after Phase 0).

### Phase 2: Project management *(Pending)*
- Covers MVP item 2: Project management, phases, and milestones.
- *Detailed tasks and API/UI scope:* **Undecided**.

### Phase 3: Tasks and daily planning *(Pending)*
- Covers MVP item 3: Task management and daily planning.
- *Detailed tasks and API/UI scope:* **Undecided**.

### Phase 4: Interruption management *(Pending)*
- Covers MVP item 4: Interruption tracking and pause/resume.
- *Detailed tasks and API/UI scope:* **Undecided**.

### Phase 5: Reports and dashboard *(Pending)*
- Covers MVP item 5: Reports and productivity dashboard.
- *Detailed tasks and API/UI scope:* **Undecided**.

### Phase 6: Testing and release *(Pending)*
- End-to-end verification, testing, packaging, and release preparation.
- *Distribution targets and release checklist:* **Undecided**.
