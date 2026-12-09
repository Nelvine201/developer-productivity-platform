import './style.css';
import { VIEWS, renderViewContent } from './views.js';

let activeViewId = VIEWS[0].id;

function renderShell() {
    const app = document.querySelector('#app');
    app.innerHTML = `
        <div class="app-shell">
            <aside class="sidebar" aria-label="Primary Navigation">
                <div class="brand">
                    <h1 class="brand-title">Dev Productivity</h1>
                    <p class="brand-subtitle">Personal Workspace</p>
                </div>
                <nav>
                    <ul class="nav-list" id="nav-list"></ul>
                </nav>
                <div class="sidebar-footer">
                    Phase 0 Shell · MVP v0.1
                </div>
            </aside>
            <div class="workspace">
                <header class="top-header">
                    <div class="header-title-group">
                        <h2 class="header-title" id="header-title"></h2>
                        <span class="badge badge-green" id="header-phase-badge"></span>
                    </div>
                    <div class="header-controls">
                        <button type="button" class="btn btn-secondary" id="notifications-btn" title="Notifications (coming soon)">
                            Notifications
                        </button>
                        <div class="account-pill" id="account-status">
                            Not signed in
                        </div>
                    </div>
                </header>
                <main class="main-content" id="main-content" tabindex="-1"></main>
            </div>
        </div>
    `;

    renderNavigation();
    renderActiveView();
}

function renderNavigation() {
    const navList = document.getElementById('nav-list');
    navList.innerHTML = VIEWS.map(
        (view) => `
            <li>
                <button
                    type="button"
                    class="nav-item"
                    data-view-id="${view.id}"
                    aria-current="${view.id === activeViewId ? 'page' : 'false'}"
                >
                    <span>${view.label}</span>
                </button>
            </li>
        `
    ).join('');

    navList.querySelectorAll('.nav-item').forEach((button) => {
        button.addEventListener('click', () => {
            const nextId = button.getAttribute('data-view-id');
            if (nextId && nextId !== activeViewId) {
                activeViewId = nextId;
                renderNavigation();
                renderActiveView();
            }
        });
    });
}

function renderActiveView() {
    const currentView = VIEWS.find((v) => v.id === activeViewId) || VIEWS[0];
    document.getElementById('header-title').textContent = currentView.label;

    const badge = document.getElementById('header-phase-badge');
    badge.textContent = currentView.phaseTag;
    badge.className = `badge ${currentView.badgeClass}`;

    document.getElementById('main-content').innerHTML = renderViewContent(currentView);
}

renderShell();
