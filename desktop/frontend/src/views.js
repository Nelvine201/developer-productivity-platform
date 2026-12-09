/**
 * Registry of MVP application views for the Phase 0 shell.
 * Keeps navigation and view rendering data-driven without duplicating markup.
 */
export const VIEWS = [
    {
        id: 'dashboard',
        label: 'Dashboard',
        phaseTag: 'Phase 5',
        badgeClass: 'badge-blue',
        summary: 'Daily overview, tasks due today, active projects, and progress summaries.',
        cards: [
            { label: "Today's Plan", value: '0 tasks' },
            { label: 'Tasks Due Today', value: '0' },
            { label: 'Active Projects', value: '0' },
            { label: 'Completed Today', value: '0' },
        ],
    },
    {
        id: 'projects',
        label: 'Projects',
        phaseTag: 'Phase 2',
        badgeClass: 'badge-blue',
        summary: 'Create, organise, and track projects with ordered phases and milestones.',
    },
    {
        id: 'daily-planner',
        label: 'Daily Planner',
        phaseTag: 'Phase 3',
        badgeClass: 'badge-amber',
        summary: 'Plan tasks by day, set planned durations (up to 2h default), and carry unfinished work forward.',
    },
    {
        id: 'tasks',
        label: 'All Tasks',
        phaseTag: 'Phase 3',
        badgeClass: 'badge-amber',
        summary: 'Manage tasks by priority, deadline, status, and quick actions (Working on it / Reschedule).',
    },
    {
        id: 'interruptions',
        label: 'Interruptions',
        phaseTag: 'Phase 4',
        badgeClass: 'badge-amber',
        summary: 'Record and categorise interruptions, pause/resume tasks, and review interruption history.',
    },
    {
        id: 'reports',
        label: 'Reports',
        phaseTag: 'Phase 5',
        badgeClass: 'badge-green',
        summary: 'Daily and weekly achievement summaries, project progress, and interruption breakdowns.',
    },
    {
        id: 'settings',
        label: 'Settings',
        phaseTag: 'Phase 1',
        badgeClass: 'badge-blue',
        summary: 'Account details, session management, and personal workspace preferences.',
    },
];

/**
 * Renders the placeholder view content for a given view definition.
 */
export function renderViewContent(view) {
    const statsMarkup = view.cards
        ? `<div class="stat-grid">
            ${view.cards
                .map(
                    (card) => `
                    <div class="card">
                        <p class="stat-label">${card.label}</p>
                        <p class="stat-value">${card.value}</p>
                    </div>`
                )
                .join('')}
           </div>`
        : '';

    return `
        <div class="content-container">
            ${statsMarkup}
            <section class="card" aria-labelledby="view-heading">
                <div class="card-header">
                    <div>
                        <h2 id="view-heading" class="card-title">${view.label}</h2>
                        <p class="card-subtitle">${view.summary}</p>
                    </div>
                    <span class="badge ${view.badgeClass}">${view.phaseTag}</span>
                </div>
                <div class="empty-state">
                    <strong>Phase 0 Application Shell</strong>
                    <p>This screen's interactive features will be built during ${view.phaseTag}.</p>
                </div>
            </section>
        </div>
    `;
}
