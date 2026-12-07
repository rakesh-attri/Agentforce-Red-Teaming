import { Award, Check, ExternalLink, Library } from 'lucide-react';
import { CAPSTONE_ITEMS, RESOURCE_GROUPS, SKILL_LEVELS } from '../data/overview';
import { useStudy } from '../context/StudyContext';

export function CapstonePage() {
  const { state, toggleCapstone, overallProgress } = useStudy();

  return (
    <div>
      <section className="page-hero">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 10 }}>
          <div className="hero-eyebrow" style={{ marginBottom: 0 }}>
            <Award size={14} />
            <span>Graduation Milestone & Reference</span>
          </div>
          <span className="badge badge-amber">
            {overallProgress.capstoneDone} / {overallProgress.capstoneTotal} Criteria Met
          </span>
        </div>
        <h1 className="hero-title" style={{ marginTop: 12 }}>
          Capstone, Self-Assessment & Resources
        </h1>
        <p className="hero-lead">
          The capstone is a full engagement on a fresh lab org you configure as if it were a client’s, with a peer acting as the client.
        </p>
      </section>

      <section className="section-card">
        <h2 className="section-heading">
          <span>Capstone Delivery Checklist</span>
          <span className="badge badge-teal">Phase 7 Gate</span>
        </h2>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 9 }}>
          {CAPSTONE_ITEMS.map((item) => {
            const checked = Boolean(state.checkedCapstone[item.id]);
            return (
              <div
                key={item.id}
                onClick={() => toggleCapstone(item.id)}
                style={{
                  display: 'flex',
                  alignItems: 'flex-start',
                  gap: 11,
                  padding: '11px 13px',
                  borderRadius: 'var(--radius-md)',
                  background: checked ? 'var(--accent-success-soft)' : 'var(--bg-subtle)',
                  border: `1px solid ${checked ? 'var(--accent-success-border)' : 'var(--border-subtle)'}`,
                  cursor: 'pointer',
                }}
              >
                <button
                  type="button"
                  className={`step-check-btn ${checked ? 'checked' : ''}`}
                  onClick={(e) => {
                    e.stopPropagation();
                    toggleCapstone(item.id);
                  }}
                  aria-label={item.text}
                >
                  <Check size={14} strokeWidth={3} />
                </button>
                <span style={{ color: checked ? 'var(--text-muted)' : 'var(--text-primary)', fontWeight: 500 }}>
                  {item.text}
                </span>
              </div>
            );
          })}
        </div>
      </section>

      <section className="section-card">
        <h2 className="section-heading">
          <span>Skill Levels & Evidence</span>
          <span className="badge badge-neutral">Self-Assessment Rubric</span>
        </h2>
        <div className="table-wrap">
          <table className="learn-table">
            <thead>
              <tr>
                <th>Level</th>
                <th>You Can</th>
                <th>Typical Evidence</th>
              </tr>
            </thead>
            <tbody>
              {SKILL_LEVELS.map((row) => (
                <tr key={row.level}>
                  <td><strong>{row.level}</strong></td>
                  <td>{row.canDo}</td>
                  <td><span className="badge badge-teal">{row.evidence}</span></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p style={{ marginBottom: 0, fontSize: '0.88rem', color: 'var(--text-secondary)' }}>
          <strong>Recommended Certifications:</strong> Salesforce Certified Agentforce Specialist (platform credibility), plus an AI security track such as SANS, OffSec, or HTB AI red-teaming courses.
        </p>
      </section>

      <section className="section-card">
        <h2 className="section-heading">
          <span style={{ display: 'inline-flex', alignItems: 'center', gap: 8 }}>
            <Library size={19} style={{ color: 'var(--accent-primary)' }} />
            Curated Resources
          </span>
          <span className="badge badge-amber">Check release notes 3×/year</span>
        </h2>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
          {RESOURCE_GROUPS.map((grp) => (
            <div key={grp.category}>
              <h3 style={{ margin: '0 0 8px', fontSize: '0.98rem', color: 'var(--accent-primary)' }}>
                {grp.category}
              </h3>
              <ul style={{ margin: 0, paddingLeft: 20, lineHeight: 1.75 }}>
                {grp.links.map((lnk) => (
                  <li key={lnk.label}>
                    {lnk.url ? (
                      <a href={lnk.url} target="_blank" rel="noreferrer" style={{ display: 'inline-flex', alignItems: 'center', gap: 5 }}>
                        <span>{lnk.label}</span>
                        <ExternalLink size={13} />
                      </a>
                    ) : (
                      <span>
                        <strong>{lnk.label}</strong>
                        {lnk.note && <span style={{ color: 'var(--text-muted)' }}> — {lnk.note}</span>}
                      </span>
                    )}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
