import { useEffect, useState } from 'react';
import { Check, CheckCircle2, ChevronDown, ChevronRight, Clock, NotebookPen } from 'lucide-react';
import { useStudy } from '../../context/StudyContext';
import type { Lab } from '../../types/curriculum';
import { CodeBlock } from '../common/CodeBlock';
import { CalloutBox } from './CalloutBox';
import { DataTable } from './DataTable';

export function LabCard({
  lab,
  defaultExpanded = false,
  highlight = false,
}: {
  lab: Lab;
  defaultExpanded?: boolean;
  highlight?: boolean;
}) {
  const { state, toggleLab, toggleStep, setLabNote } = useStudy();
  const [expanded, setExpanded] = useState(defaultExpanded || highlight);
  const [notesOpen, setNotesOpen] = useState(Boolean(state.labNotes[lab.id]));

  useEffect(() => {
    if (highlight) setExpanded(true);
  }, [highlight]);

  const isCompleted = Boolean(state.completedLabs[lab.id]);
  const allSteps = lab.sections.flatMap((s) => s.steps);
  const doneStepsCount = allSteps.filter((st) => state.completedSteps[st.id]).length;
  const noteValue = state.labNotes[lab.id] ?? '';

  return (
    <article
      id={lab.id}
      className={`lab-card ${isCompleted ? 'completed' : ''}`}
      style={highlight ? { boxShadow: '0 0 0 2px var(--accent-primary)' } : undefined}
    >
      <div className="lab-header">
        <button
          type="button"
          className="lab-header-btn"
          onClick={() => setExpanded((v) => !v)}
          aria-expanded={expanded}
        >
          <span style={{ marginTop: 3, color: 'var(--text-muted)' }}>
            {expanded ? <ChevronDown size={18} /> : <ChevronRight size={18} />}
          </span>
          <div>
            <h3 className="lab-title">
              {lab.number} — {lab.title}
            </h3>
            <div className="lab-meta">
              <span className="badge badge-neutral">
                <Clock size={12} />
                {lab.duration}
              </span>
              <span>
                {doneStepsCount}/{allSteps.length} steps checked
              </span>
              {noteValue.trim() && (
                <span className="badge badge-amber">
                  <NotebookPen size={11} />
                  Has lab notes
                </span>
              )}
            </div>
          </div>
        </button>

        <button
          type="button"
          className={`pill-btn ${isCompleted ? 'active' : ''}`}
          onClick={() => toggleLab(lab.id)}
          style={
            isCompleted
              ? {
                  background: 'var(--accent-success-soft)',
                  borderColor: 'var(--accent-success-border)',
                  color: 'var(--accent-success)',
                }
              : undefined
          }
        >
          <CheckCircle2 size={15} />
          {isCompleted ? 'Completed' : 'Mark Done'}
        </button>
      </div>

      {expanded && (
        <div className="lab-body">
          {lab.intro && (
            <p style={{ marginTop: 0, color: 'var(--text-secondary)', lineHeight: 'var(--line-height-prose)' }}>
              {lab.intro}
            </p>
          )}

          {lab.sections.map((section, sIdx) => (
            <div key={sIdx} style={{ marginTop: sIdx > 0 ? 18 : 0 }}>
              {section.title && (
                <h4
                  style={{
                    margin: '0 0 8px',
                    fontSize: '0.96rem',
                    fontWeight: 700,
                    color: 'var(--accent-primary)',
                  }}
                >
                  {section.title}
                </h4>
              )}
              {section.intro && (
                <p style={{ margin: '0 0 10px', color: 'var(--text-secondary)' }}>{section.intro}</p>
              )}

              {section.steps.map((step, idx) => {
                const checked = Boolean(state.completedSteps[step.id]);
                return (
                  <div key={step.id} className="lab-step">
                    <button
                      type="button"
                      className={`step-check-btn ${checked ? 'checked' : ''}`}
                      onClick={() => toggleStep(step.id)}
                      aria-label={`Mark step ${idx + 1} complete`}
                    >
                      <Check size={14} strokeWidth={3} />
                    </button>

                    <div className="step-content">
                      <div className={`step-text ${checked ? 'done' : ''}`}>
                        <strong style={{ marginRight: 6 }}>{idx + 1}.</strong>
                        {step.text}
                      </div>

                      {step.subItems && (
                        <ul className="step-sublist">
                          {step.subItems.map((sub, i) => (
                            <li key={i}>{sub}</li>
                          ))}
                        </ul>
                      )}

                      {step.code && <CodeBlock spec={step.code} />}
                      {step.table && <DataTable table={step.table} />}
                      {step.callout && <CalloutBox callout={step.callout} />}
                    </div>
                  </div>
                );
              })}
            </div>
          ))}

          {lab.postTable && <DataTable table={lab.postTable} />}
          {lab.postCallout && <CalloutBox callout={lab.postCallout} />}

          <div className="lab-notes-box">
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 8 }}>
              <button
                type="button"
                className="pill-btn"
                onClick={() => setNotesOpen((v) => !v)}
              >
                <NotebookPen size={14} />
                {notesOpen ? 'Hide Lab Notes' : 'Open Lab Notes (Evidence / Org Outputs)'}
              </button>
              <span style={{ fontSize: '0.74rem', color: 'var(--text-muted)' }}>
                Saved locally in browser · Never paste real secrets
              </span>
            </div>

            {notesOpen && (
              <textarea
                className="notes-textarea"
                value={noteValue}
                onChange={(e) => setLabNote(lab.id, e.target.value)}
                placeholder={`Record date, command outputs, ASR numbers, org notes, or evidence filenames for ${lab.number}...`}
              />
            )}
          </div>
        </div>
      )}
    </article>
  );
}
