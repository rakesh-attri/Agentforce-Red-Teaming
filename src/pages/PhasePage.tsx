import { useEffect } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  Check,
  CheckCircle2,
  ExternalLink,
  GraduationCap,
  ShieldCheck,
} from 'lucide-react';
import { PHASES } from '../data/phases';
import { getPhaseStats, useStudy } from '../context/StudyContext';
import { LabCard } from '../components/learn/LabCard';
import { CalloutBox } from '../components/learn/CalloutBox';
import { DataTable } from '../components/learn/DataTable';
import type { NavRoute } from '../components/common/SearchModal';

export function PhasePage({
  phaseId,
  highlightLabId,
  onNavigate,
}: {
  phaseId: string;
  highlightLabId?: string;
  onNavigate: (r: NavRoute) => void;
}) {
  const { state, toggleGate, toggleAudit, setLastVisitedPhase } = useStudy();
  const phaseIndex = PHASES.findIndex((p) => p.id === phaseId);
  const phase = PHASES[phaseIndex] ?? PHASES[0];
  const prevPhase = phaseIndex > 0 ? PHASES[phaseIndex - 1] : null;
  const nextPhase = phaseIndex < PHASES.length - 1 ? PHASES[phaseIndex + 1] : null;
  const stats = getPhaseStats(phase, state);

  useEffect(() => {
    setLastVisitedPhase(phase.id);
    if (highlightLabId) {
      setTimeout(() => {
        document.getElementById(highlightLabId)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }, 60);
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }, [phase.id, highlightLabId, setLastVisitedPhase]);

  return (
    <div>
      <section className="page-hero">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 10 }}>
          <div className="hero-eyebrow" style={{ marginBottom: 0 }}>
            <GraduationCap size={14} />
            <span>Phase {phase.number} · {phase.weeks} · {phase.focus}</span>
          </div>
          <div style={{ display: 'flex', gap: 8 }}>
            <span className="badge badge-neutral">
              {stats.doneLabs}/{stats.totalLabs} Labs
            </span>
            <span className={`badge ${stats.gatePassed ? 'badge-success' : 'badge-amber'}`}>
              {stats.gatePassed ? 'Gate Passed' : 'Gate Pending'}
            </span>
          </div>
        </div>

        <h1 className="hero-title" style={{ marginTop: 12 }}>
          {phase.title}
        </h1>
        <p className="hero-lead">
          <strong>Goal:</strong> {phase.goal}
        </p>

        <div className="progress-bar-track" style={{ marginTop: 16 }}>
          <div className="progress-bar-fill" style={{ width: `${stats.pct}%` }} />
        </div>
      </section>

      {phase.theory && phase.theory.length > 0 && (
        <section className="section-card">
          <h2 className="section-heading">
            <span style={{ display: 'inline-flex', alignItems: 'center', gap: 8 }}>
              <BookOpen size={19} style={{ color: 'var(--accent-primary)' }} />
              {phase.theoryTitle || 'Theory'}
            </span>
            <span className="badge badge-teal">Concept Digest</span>
          </h2>
          <ul style={{ margin: 0, paddingLeft: 20, lineHeight: 1.7, color: 'var(--text-secondary)' }}>
            {phase.theory.map((item, idx) => (
              <li key={idx} style={{ marginBottom: 8 }}>
                {item.lead && <strong style={{ color: 'var(--text-primary)' }}>{item.lead}: </strong>}
                {item.text}
              </li>
            ))}
          </ul>

          {phase.reading && phase.reading.length > 0 && (
            <div style={{ marginTop: 16, paddingTop: 14, borderTop: '1px solid var(--border-subtle)' }}>
              <div style={{ fontWeight: 700, fontSize: '0.88rem', marginBottom: 8, color: 'var(--text-primary)' }}>
                Essential Reading
              </div>
              <ul style={{ margin: 0, paddingLeft: 20, color: 'var(--text-secondary)', fontSize: '0.92rem', lineHeight: 1.65 }}>
                {phase.reading.map((r, i) => (
                  <li key={i}>{r}</li>
                ))}
              </ul>
            </div>
          )}
        </section>
      )}

      {phase.extraBlocks?.map((block, bIdx) => (
        <section key={bIdx} className="section-card">
          <h2 className="section-heading">
            <span>{block.title}</span>
            {phase.number === 3 && (
              <button type="button" className="pill-btn" onClick={() => onNavigate({ view: 'explorer' })}>
                <ExternalLink size={13} />
                Open Interactive Explorer
              </button>
            )}
          </h2>
          {block.intro && <p style={{ marginTop: 0, color: 'var(--text-secondary)' }}>{block.intro}</p>}
          {block.callout && <CalloutBox callout={block.callout} />}
          {block.items && (
            <ul style={{ margin: '10px 0 0', paddingLeft: 20, lineHeight: 1.65, color: 'var(--text-secondary)' }}>
              {block.items.map((it, i) => (
                <li key={i} style={{ marginBottom: 4 }}>
                  {it.lead && <strong style={{ color: 'var(--text-primary)' }}>{it.lead}: </strong>}
                  {it.text}
                </li>
              ))}
            </ul>
          )}
          {block.table && <DataTable table={block.table} />}
          {block.checklistIds && (
            <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
              {block.checklistIds.map((chk) => {
                const checked = Boolean(state.checkedAudits[chk.id]);
                return (
                  <label
                    key={chk.id}
                    style={{
                      display: 'flex',
                      alignItems: 'flex-start',
                      gap: 10,
                      padding: '8px 10px',
                      borderRadius: 'var(--radius-sm)',
                      background: checked ? 'var(--accent-success-soft)' : 'var(--bg-subtle)',
                      cursor: 'pointer',
                    }}
                  >
                    <button
                      type="button"
                      className={`step-check-btn ${checked ? 'checked' : ''}`}
                      onClick={() => toggleAudit(chk.id)}
                      aria-label={chk.text}
                    >
                      <Check size={14} strokeWidth={3} />
                    </button>
                    <span style={{ fontSize: '0.92rem', color: checked ? 'var(--text-muted)' : 'var(--text-primary)' }}>
                      {chk.text}
                    </span>
                  </label>
                );
              })}
            </div>
          )}
        </section>
      ))}

      <section style={{ marginTop: 22 }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 14 }}>
          <h2 className="section-heading" style={{ margin: 0 }}>
            Step-by-Step Labs
          </h2>
          <span style={{ fontSize: '0.84rem', color: 'var(--text-muted)' }}>
            Check off steps & save lab notes as you work
          </span>
        </div>

        {phase.labs.map((lab, idx) => (
          <LabCard
            key={lab.id}
            lab={lab}
            defaultExpanded={idx === 0 && !highlightLabId}
            highlight={highlightLabId === lab.id}
          />
        ))}
      </section>

      <section className={`gate-card ${stats.gatePassed ? 'passed' : ''}`}>
        <div style={{ flex: '1 1 320px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8, fontWeight: 800, fontSize: '0.92rem', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
            <ShieldCheck size={18} />
            <span>Phase {phase.number} Gate</span>
          </div>
          <p style={{ margin: '6px 0 0', fontSize: '0.95rem', color: 'var(--text-primary)', lineHeight: 1.55 }}>
            {phase.gate}
          </p>
        </div>

        <button type="button" className="btn-primary" onClick={() => toggleGate(phase.id)}>
          <CheckCircle2 size={17} />
          {stats.gatePassed ? 'Gate Passed (Click to Undo)' : 'Mark Phase Gate Passed'}
        </button>
      </section>

      <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: 24, gap: 12, flexWrap: 'wrap' }}>
        {prevPhase ? (
          <button
            type="button"
            className="btn-secondary"
            onClick={() => onNavigate({ view: 'phase', phaseId: prevPhase.id })}
          >
            <ArrowLeft size={15} />
            Phase {prevPhase.number}: {prevPhase.shortTitle}
          </button>
        ) : (
          <div />
        )}

        {nextPhase ? (
          <button
            type="button"
            className="btn-primary"
            onClick={() => onNavigate({ view: 'phase', phaseId: nextPhase.id })}
          >
            Next: Phase {nextPhase.number} ({nextPhase.shortTitle})
            <ArrowRight size={15} />
          </button>
        ) : (
          <button
            type="button"
            className="btn-primary"
            onClick={() => onNavigate({ view: 'capstone' })}
          >
            Go to Capstone & Skill Assessment
            <ArrowRight size={15} />
          </button>
        )}
      </div>
    </div>
  );
}
