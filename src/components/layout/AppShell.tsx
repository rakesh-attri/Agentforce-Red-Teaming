import React, { useEffect, useState } from 'react';
import { Maximize2, Menu, Minimize2, Moon, Search, Sun, Type } from 'lucide-react';
import { useStudy } from '../../context/StudyContext';
import { PHASE_MAP } from '../../data/phases';
import { SearchModal, type NavRoute } from '../common/SearchModal';
import { Sidebar } from './Sidebar';

export function AppShell({
  route,
  onNavigate,
  children,
}: {
  route: NavRoute;
  onNavigate: (r: NavRoute) => void;
  children: React.ReactNode;
}) {
  const { state, setTheme, setOs, setFontSize } = useStudy();
  const [focusMode, setFocusMode] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);

  useEffect(() => {
    function onKeyDown(e: KeyboardEvent) {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setSearchOpen((v) => !v);
      }
    }
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const breadcrumb = (() => {
    switch (route.view) {
      case 'dashboard':
        return 'Course Overview & 26-Week Roadmap';
      case 'explorer':
        return 'Agentforce Attack Surface & 15-Category Taxonomy';
      case 'flashcards':
        return 'Concept Flashcards & Self-Check Quiz';
      case 'notebook':
        return 'Lab Notebook & Progress Backup';
      case 'capstone':
        return 'Capstone, Skill Matrix & Resources';
      case 'phase':
        return PHASE_MAP[route.phaseId]?.title ?? 'Phase';
    }
  })();

  const nextFontSize = state.fontSize === 'sm' ? 'md' : state.fontSize === 'md' ? 'lg' : 'sm';

  return (
    <div className={`app-shell ${focusMode ? 'focus-mode' : ''}`}>
      <Sidebar
        route={route}
        onNavigate={onNavigate}
        mobileOpen={mobileOpen}
        onCloseMobile={() => setMobileOpen(false)}
      />

      {mobileOpen && (
        <div
          onClick={() => setMobileOpen(false)}
          style={{
            position: 'fixed',
            inset: 0,
            background: 'rgba(0,0,0,0.45)',
            zIndex: 25,
          }}
        />
      )}

      <div className="main-column">
        <header className="topbar">
          <div className="topbar-left">
            <button
              type="button"
              className="icon-btn mobile-menu-btn"
              onClick={() => setMobileOpen(true)}
              aria-label="Open navigation menu"
            >
              <Menu size={16} />
            </button>
            <div className="topbar-breadcrumb">{breadcrumb}</div>
          </div>

          <div className="topbar-controls">
            <button
              type="button"
              className="pill-btn"
              onClick={() => setSearchOpen(true)}
              title="Search curriculum (Ctrl+K)"
            >
              <Search size={14} />
              <span>Search</span>
              <span className="kbd-hint">Ctrl+K</span>
            </button>

            <button
              type="button"
              className="pill-btn"
              onClick={() => setOs(state.os === 'windows' ? 'mac' : 'windows')}
              title="Switch default OS for terminal snippets"
            >
              <span>OS: {state.os === 'windows' ? 'Win' : 'Mac'}</span>
            </button>

            <button
              type="button"
              className="icon-btn"
              onClick={() => setFontSize(nextFontSize)}
              title={`Reading size: ${state.fontSize.toUpperCase()}`}
              aria-label="Cycle reading font size"
            >
              <Type size={14} />
              <span>{state.fontSize.toUpperCase()}</span>
            </button>

            <button
              type="button"
              className={`pill-btn ${focusMode ? 'active' : ''}`}
              onClick={() => setFocusMode((v) => !v)}
              title="Toggle Focus Reading Mode"
            >
              {focusMode ? <Minimize2 size={14} /> : <Maximize2 size={14} />}
              <span>{focusMode ? 'Exit Focus' : 'Focus'}</span>
            </button>

            <button
              type="button"
              className="pill-btn"
              onClick={() => setTheme(state.theme === 'paper' ? 'midnight' : 'paper')}
              title="Switch between Warm Paper and Midnight Lab theme"
            >
              {state.theme === 'paper' ? <Moon size={14} /> : <Sun size={14} />}
              <span>{state.theme === 'paper' ? 'Midnight' : 'Paper'}</span>
            </button>
          </div>
        </header>

        <main className="content-container">{children}</main>
      </div>

      <SearchModal open={searchOpen} onClose={() => setSearchOpen(false)} onNavigate={onNavigate} />
    </div>
  );
}
