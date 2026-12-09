# UI/UX Specification

> **Status:** Phase 0 — Design Plan (for review before implementing the initial application shell and MVP screens).

## 1. Design Philosophy & Direction

- **Target Feel:** Clean, modern, desktop-first developer productivity workspace — focused, organised, minimal, and calm.
- **Principles:**
  - Avoid overcrowded screens, unnecessary animations, and excessive visual clutter.
  - Keep common task operations (e.g., `"Working on it"`, `"Reschedule"`) in lightweight modals/popups without forcing full-page navigation.
  - Support desktop mouse and keyboard navigation cleanly (visible focus rings, logical tab order, `Escape` to close modals).

## 2. Styling Approach

- **Choice:** Plain CSS with CSS custom properties (design tokens) inside `desktop/frontend/src/`.
- **Rationale:** Matches the vanilla Wails + Vite setup with zero extra CSS framework dependencies, keeps styles transparent for learning, and enforces consistent tokens across all components.

## 3. Colour Palette & Design Tokens

| Token | Hex | Usage |
| --- | --- | --- |
| `--bg-app` | `#111827` | Deep Navy — main application background |
| `--bg-surface` | `#1F2937` | Slate — cards, panels, sidebar, top header |
| `--bg-surface-hover` | `#273244` | Subtle hover/active surface tint |
| `--border-subtle` | `#374151` | Card, panel, and divider borders |
| `--accent-primary` | `#3B82F6` | Electric Blue — primary actions, links, active nav highlight |
| `--status-success` | `#22C55E` | Emerald — completed states, positive feedback |
| `--status-warning` | `#F59E0B` | Amber — warnings, pending/rescheduled/interrupted states |
| `--status-danger` | `#EF4444` | Red — destructive actions (delete) and error states |
| `--text-primary` | `#F9FAFB` | Soft White — primary text and headings |
| `--text-secondary` | `#9CA3AF` | Muted gray — metadata, labels, timestamps |

## 4. Main Application Shell & Navigation

```text
+--------------------+------------------------------------------------------+
| Sidebar (240px)    | Top Header (56px)                                    |
|                    | [Current View Title]      [Notifications] [Account]  |
| - Dashboard        +------------------------------------------------------+
| - Projects         | Main Content Area (scrollable)                       |
| - Daily Planner    |                                                      |
| - All Tasks        |  - View-specific layout                              |
| - Interruptions    |  - Loading / Empty / Success / Error states          |
| - Reports          |                                                      |
| - Settings         |                                                      |
+--------------------+------------------------------------------------------+
```

- **Persistent Sidebar:** Fixed left column (`240px`) with application brand/title and the 7 primary navigation items in exact order:
  1. Dashboard
  2. Projects
  3. Daily Planner
  4. All Tasks
  5. Interruptions
  6. Reports
  7. Settings
- **Top Header:** Fixed top bar (`56px`) showing the active screen title, relevant view controls, notifications indicator, and the user's account/profile menu (with sign-in/sign-out access once Phase 1 is implemented).
- **Main Content Area:** Fluid workspace area on `--bg-app` (`#111827`) with consistent padding and max-width containers for readability.

## 5. MVP Screen Layouts

### 1. Dashboard
- Welcome header & current date.
- Summary stat cards: Today's plan count, Tasks due today, Active projects, Tasks in progress / completed.
- Two-column main grid: **Today's Overview & Current Tasks** (with priority summary) + **Active Projects & Progress Summaries**.

### 2. Projects
- Header with `New Project` action and status filter (`Active`, `Archived`, `All`).
- Project cards / structured list showing project name, status badge, progress bar, and phase/milestone counts.
- Project Detail view: project metadata, ordered **Phases** list (order, status), and associated **Milestones** (status, progress).

### 3. Daily Planner
- Date selector (defaults to Today) + `Carry Unfinished Forward` action.
- Planned daily task list sorted by priority, showing priority badge, project/phase tag, and planned working duration (dropdown/radio up to 2 hours default max).
- Quick actions on each task (`Working on it`, `Reschedule`).
- Daily plan summary bar (total planned duration vs. completed count).

### 4. All Tasks (Task Management)
- Filter/sort bar (by project, phase, status, priority) + `New Task` action.
- Structured task list sorted by priority order showing: title, priority indicator, deadline, status, planned duration, project/phase association, and quick actions (`Working on it`, `Reschedule`, Edit, Delete).
- Task detail / edit modal or drawer.

### 5. Interruptions
- Quick `Record Interruption` action + active work/pause state banner (showing paused task and timestamps when applicable).
- Interruption history list with category badge, associated task, timestamps, duration/notes, and resume status.

### 6. Reports
- Timeframe toggle (`Daily` / `Weekly`).
- Summary cards: completed tasks, total planned vs. focused work, interruption count.
- Simple, readable charts: project progress bars, weekly completion summary, and interruption breakdown by category.

### 7. Settings
- Account information (name, email, verification status).
- User preferences (default planned duration options, theme/workspace preferences).
- Session / sign-out controls.

## 6. Reusable UI Components

1. **Navigation Item (`nav-item`):** Icon/label, active Electric Blue indicator, keyboard focusable.
2. **Card (`card`):** Slate `#1F2937` container with subtle `#374151` border and consistent header/body spacing.
3. **Button (`btn`):** Variants `primary` (`#3B82F6`), `secondary` (outline/slate), `danger` (`#EF4444`), `ghost`.
4. **Badge / Pill (`badge`):** Priority indicators, task/project statuses, interruption categories.
5. **Modal / Quick-Action Popup (`modal`):** Centered overlay for `"Working on it"` confirmation/session note, `"Reschedule"` date/time picker, and create/edit forms.
6. **Confirmation Dialog (`confirm-dialog`):** Dedicated modal for destructive actions (e.g., deleting a project or task).
7. **State Views (`state-loading`, `state-empty`, `state-error`, `toast-success`):** Consistent feedback for async operations, empty lists with helpful CTA, and recoverable errors.
8. **Form Controls (`input`, `select`, `radio-group`):** Accessible labels, inline validation messages, and planned duration selector (default options up to 2 hours).
