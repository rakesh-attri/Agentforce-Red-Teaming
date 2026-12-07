import {
  Award,
  BookOpen,
  CheckCircle2,
  ChevronDown,
  ChevronRight,
  Compass,
  Layers,
  NotebookPen,
  Shield,
  ShieldAlert,
} from 'lucide-react';
import { useState } from 'react';
import { PHASES } from '../../data/phases';
import { getPhaseStats, useStudy } from '../../context/StudyContext';
import type { NavRoute } from '../common/SearchModal';

export function Sidebar({
  route,
  onNavigate,
  mobileOpen,
  onCloseMobile,
}: {
  route: NavRoute;
  onNavigate: (r: NavRoute) => void;
  mobileOpen: boolean;
  onCloseMobile: () => void;
}) {
  const { state, overallProgress } = useStudy();
  const [expandedPhase, setExpandedPhase] = useState<string>(
    route.view === 'phase' ? route.phaseId : state.lastVisitedPhaseId,
  );

  function go(r: NavRoute) {
    onNavigate(r);
    onCloseMobile();
  }

  return (
    <aside className={`sidebar ${mobileOpen ? 'open' : ''}`} aria-label="Course navigation">
      <div className="sidebar-brand">
        <div className="brand-badge">
          <Shield size={19} />
        </div>
        <div>
          <div className="brand-title">Agentforce Red Team</div>
          <div className="brand-subtitle">Interactive Study Guide</div>
        </div>
      </div>

      <div className="sidebar-progress-box">
        <div className="progress-row">
          <span>Overall Mastery</span>
          <span>
            {overallProgress.doneLabs}/{overallProgress.totalLabs} labs ({overallProgress.pct}%)
          </span>
        </div>
        <div className="progress-bar-track">
          <div className="progress-bar-fill" style={{ width: `${overallProgress.pct}%` }} />
        </div>
        <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: 8, fontSize: '0.73rem', color: 'var(--text-muted)' }}>
          <span>Gates: {overallProgress.passedGates}/{overallProgress.totalPhases}</span>
          <span>Logged: {state.studyHoursLogged}h</span>
        </div>
      </div>

      <nav className="sidebar-nav">
        <div className="nav-section-label">Learn Hub</div>
        <button
          type="button"
          className={`nav-item ${route.view === 'dashboard' ? 'active' : ''}`}
          onClick={() => go({ view: 'dashboard' })}
        >
          <Compass size={16} />
          <span>Overview & Roadmap</span>
        </button>
        <button
          type="button"
          className={`nav-item ${route.view === 'explorer' ? 'active' : ''}`}
          onClick={() => go({ view: 'explorer' })}
        >
          <ShieldAlert size={16} />
          <span>Attack Surface & Taxonomy</span>
        </button>
        <button
          type="button"
          className={`nav-item ${route.view === 'flashcards' ? 'active' : ''}`}
          onClick={() => go({ view: 'flashcards' })}
        >
          <Layers size={16} />
          <span>Flashcards & Quiz</span>
        </button>
        <button
          type="button"
          className={`nav-item ${route.view === 'notebook' ? 'active' : ''}`}
          onClick={() => go({ view: 'notebook' })}
        >
          <NotebookPen size={16} />
          <span>Lab Notebook & Export</span>
        </button>
        <button
          type="button"
          className={`nav-item ${route.view === 'capstone' ? 'active' : ''}`}
          onClick={() => go({ view: 'capstone' })}
        >
          <Award size={16} />
          <span>Capstone & Resources</span>
        </button>

        <div className="nav-section-label">Course Curriculum</div>
        {PHASES.map((phase) => {
          const isCurrent = route.view === 'phase' && route.phaseId === phase.id;
          const isOpen = expandedPhase === phase.id || isCurrent;
          const stats = getPhaseStats(phase, state);

          return (
            <div key={phase.id} className="nav-phase-group">
              <button
                type="button"
                className={`nav-phase-btn ${isCurrent ? 'active' : ''}`}
                onClick={() => {
                  setExpandedPhase(phase.id);
                  go({ view: 'phase', phaseId: phase.id });
                }}
              >
                <span className="nav-phase-left">
                  <span className="nav-phase-pill">P{phase.number}</span>
                  <span style={{ overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                    {phase.shortTitle}
                  </span>
                </span>
                <span style={{ display: 'inline-flex', alignItems: 'center', gap: 4, flexShrink: 0 }}>
                  {stats.gatePassed && <CheckCircle2 size={14} style={{ color: 'var(--accent-success)' }} />}
                  {isOpen ? <ChevronDown size={14} /> : <ChevronRight size={14} />}
                </span>
              </button>

              {isOpen && (
                <div className="nav-sublabs">
                  {phase.labs.map((lab) => {
                    const done = Boolean(state.completedLabs[lab.id]);
                    return (
                      <button
                        key={lab.id}
                        type="button"
                        className={`nav-sublab-btn ${done ? 'done' : ''}`}
                        onClick={() => go({ view: 'phase', phaseId: phase.id, labId: lab.id })}
                      >
                        <BookOpen size={12} style={{ flexShrink: 0 }} />
                        <span style={{ overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                          {lab.number}: {lab.title}
                        </span>
                      </button>
                    );
                  })}
                </div>
              )}
            </div>
          );
        })}
      </nav>
    </aside>
  );
}
