import { ArrowRight, BookMarked, CheckCircle2, Clock, PlayCircle, Plus, ShieldAlert } from 'lucide-react';
import { COURSE_META, LAB_CONVENTIONS, RULES_OF_ENGAGEMENT } from '../data/overview';
import { PHASES, PHASE_MAP } from '../data/phases';
import { getPhaseStats, useStudy } from '../context/StudyContext';
import { ProjectTree } from '../components/learn/ProjectTree';
import type { NavRoute } from '../components/common/SearchModal';

export function DashboardPage({ onNavigate }: { onNavigate: (r: NavRoute) => void }) {
  const { state, overallProgress, addStudyHours } = useStudy();
  const resumePhase = PHASE_MAP[state.lastVisitedPhaseId] ?? PHASES[0];

  return (
    <div>
      <section className="page-hero">
        <div className="hero-eyebrow">
          <BookMarked size={13} />
          <span>{COURSE_META.duration} · {COURSE_META.date} · {COURSE_META.author}</span>
        </div>
        <h1 className="hero-title">{COURSE_META.title}</h1>
        <p className="hero-lead">{COURSE_META.summary}</p>

        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10, marginTop: 20 }}>
          <button
            type="button"
            className="btn-primary"
            onClick={() => onNavigate({ view: 'phase', phaseId: resumePhase.id })}
          >
            <PlayCircle size={17} />
            Continue: Phase {resumePhase.number} ({resumePhase.shortTitle})
          </button>
          <button
            type="button"
            className="btn-secondary"
            onClick={() => onNavigate({ view: 'explorer' })}
          >
            <ShieldAlert size={16} />
            Explore Attack Surface & Taxonomy
          </button>
          <button
            type="button"
            className="btn-secondary"
            onClick={() => addStudyHours(1)}
            title="Log +1 hour of study time"
          >
            <Plus size={15} />
            Log +1 Study Hour
          </button>
        </div>
      </section>

      <section className="stats-grid" aria-label="Course progress summary">
        <div className="stat-card">
          <div className="stat-label">Labs Completed</div>
          <div className="stat-value">
            {overallProgress.doneLabs} / {overallProgress.totalLabs}
          </div>
          <div className="stat-sub">{overallProgress.pct}% of hands-on labs</div>
        </div>
        <div className="stat-card">
          <div className="stat-label">Phase Gates Passed</div>
          <div className="stat-value">
            {overallProgress.passedGates} / {overallProgress.totalPhases}
          </div>
          <div className="stat-sub">Verified milestones</div>
        </div>
        <div className="stat-card">
          <div className="stat-label">Study Time Logged</div>
          <div className="stat-value">{state.studyHoursLogged} hrs</div>
          <div className="stat-sub">Target: ~8–10 hrs/week</div>
        </div>
        <div className="stat-card">
          <div className="stat-label">Capstone Readiness</div>
          <div className="stat-value">
            {overallProgress.capstoneDone} / {overallProgress.capstoneTotal}
          </div>
          <div className="stat-sub">Final engagement criteria</div>
        </div>
      </section>

      <section className="section-card">
        <h2 className="section-heading">
          <span>What You Will Be Able to Do</span>
          <span className="badge badge-teal">Learning Outcomes</span>
        </h2>
        <ul style={{ margin: 0, paddingLeft: 20, color: 'var(--text-secondary)', lineHeight: 1.7 }}>
          {COURSE_META.outcomes.map((out, idx) => (
            <li key={idx} style={{ marginBottom: 6 }}>
              {out}
            </li>
          ))}
        </ul>
      </section>

      <section className="section-card" style={{ borderLeft: '4px solid var(--accent-danger)' }}>
        <h2 className="section-heading">
          <span style={{ display: 'inline-flex', alignItems: 'center', gap: 8 }}>
            <ShieldAlert size={20} style={{ color: 'var(--accent-danger)' }} />
            Rules of Engagement
          </span>
          <span className="badge badge-danger">Mandatory Safety Boundaries</span>
        </h2>
        <p style={{ marginTop: 0, color: 'var(--text-secondary)' }}>
          Test only systems you own or have written permission to test. Every lab runs against your own Developer Edition / sandbox org or a local mock agent.
        </p>
        <ul style={{ margin: 0, paddingLeft: 20, color: 'var(--text-primary)', lineHeight: 1.68 }}>
          {RULES_OF_ENGAGEMENT.map((rule, i) => (
            <li key={i} style={{ marginBottom: 6 }}>
              {rule}
            </li>
          ))}
        </ul>
      </section>

      <section style={{ marginBottom: 24 }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 14 }}>
          <h2 className="section-heading" style={{ margin: 0 }}>
            26-Week Curriculum Roadmap
          </h2>
          <span style={{ fontSize: '0.84rem', color: 'var(--text-muted)' }}>
            Select any phase to study theory & labs
          </span>
        </div>

        <div className="roadmap-grid">
          {PHASES.map((phase) => {
            const stats = getPhaseStats(phase, state);
            return (
              <button
                key={phase.id}
                type="button"
                className="phase-tile"
                onClick={() => onNavigate({ view: 'phase', phaseId: phase.id })}
              >
                <div className="phase-tile-top">
                  <span className="badge badge-teal">
                    Phase {phase.number} · {phase.weeks}
                  </span>
                  {stats.gatePassed ? (
                    <span className="badge badge-success">
                      <CheckCircle2 size={12} />
                      Gate Passed
                    </span>
                  ) : (
                    <span className="badge badge-neutral">
                      {stats.doneLabs}/{stats.totalLabs} labs
                    </span>
                  )}
                </div>

                <h3 className="phase-tile-title">{phase.shortTitle}</h3>
                <p className="phase-tile-goal">{phase.focus} — {phase.goal}</p>

                <div className="progress-bar-track" style={{ height: 5 }}>
                  <div className="progress-bar-fill" style={{ width: `${stats.pct}%` }} />
                </div>

                <div className="phase-tile-gate">
                  <strong>Gate:</strong> {phase.gate}
                </div>
                <div style={{ display: 'inline-flex', alignItems: 'center', gap: 5, fontSize: '0.8rem', fontWeight: 700, color: 'var(--accent-primary)' }}>
                  <span>Open Phase {phase.number}</span>
                  <ArrowRight size={14} />
                </div>
              </button>
            );
          })}
        </div>
      </section>

      <section className="section-card">
        <h2 className="section-heading">
          <span>How to Follow the Labs & Project Structure</span>
          <span className="badge badge-neutral">
            <Clock size={12} />
            Single Repo Workflow
          </span>
        </h2>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: 12, marginBottom: 18 }}>
          {LAB_CONVENTIONS.map((item) => (
            <div
              key={item.label}
              style={{
                background: 'var(--bg-subtle)',
                border: '1px solid var(--border-subtle)',
                borderRadius: 'var(--radius-md)',
                padding: '12px 14px',
              }}
            >
              <div style={{ fontWeight: 700, fontSize: '0.85rem', marginBottom: 4, color: 'var(--accent-primary)' }}>
                {item.label}
              </div>
              <div style={{ fontSize: '0.83rem', color: 'var(--text-secondary)', lineHeight: 1.55 }}>
                {item.text}
              </div>
            </div>
          ))}
        </div>

        <p style={{ fontSize: '0.88rem', color: 'var(--text-secondary)', marginBottom: 10 }}>
          Click any folder or file in the <code>agentforce-redteam/</code> workspace tree to see which phase builds it:
        </p>
        <ProjectTree />
      </section>
    </div>
  );
}
