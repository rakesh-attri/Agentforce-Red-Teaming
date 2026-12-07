import { useMemo, useState } from 'react';
import { ArrowRight, Filter, ShieldAlert, ShieldCheck } from 'lucide-react';
import { TAXONOMY_ITEMS } from '../data/overview';

const INLETS = [
  { name: '1. Public & Direct Chat', detail: 'Messaging for In-App & Web, Experience Cloud, Slack, Agent API utterances & pre-chat context variables.' },
  { name: '2. CRM Record Fields', detail: 'Web-to-Lead Description, Email-to-Case body, Contact notes — untrusted outsider text read by employees.' },
  { name: '3. Knowledge & Data Libraries', detail: 'RAG retrievers, Knowledge articles, uploaded PDFs, Data 360 grounding sources.' },
  { name: '4. Prompt Template Merge Fields', detail: '{!$Input:...} fields injected straight into Flex/Sales prompt instructions.' },
];

const OUTPUTS = [
  { name: '1. Rendered Chat Output', detail: 'Markdown images/links calling out to CSP / Trusted URLs (check for expired domains!).' },
  { name: '2. Action Side Effects', detail: 'Flows & Apex (@InvocableMethod): sending emails, updating records, external callouts.' },
  { name: '3. Cross-Record Data Leaks', detail: 'without sharing Apex or permissive sharing settings exposing other customers’ records.' },
];

export function AttackExplorerPage() {
  const [owaspFilter, setOwaspFilter] = useState<string>('ALL');
  const [search, setSearch] = useState('');

  const owaspTags = useMemo(
    () => ['ALL', ...Array.from(new Set(TAXONOMY_ITEMS.map((t) => t.owasp)))],
    [],
  );

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return TAXONOMY_ITEMS.filter((item) => {
      const matchesTag = owaspFilter === 'ALL' || item.owasp === owaspFilter;
      const matchesQ =
        !q ||
        `${item.technique} ${item.targets} ${item.inlet} ${item.defenseNote} ${item.owasp}`
          .toLowerCase()
          .includes(q);
      return matchesTag && matchesQ;
    });
  }, [owaspFilter, search]);

  return (
    <div>
      <section className="page-hero">
        <div className="hero-eyebrow">
          <ShieldAlert size={14} />
          <span>Phases 2 & 3 Visual Reference</span>
        </div>
        <h1 className="hero-title">Agentforce Attack Surface & Taxonomy</h1>
        <p className="hero-lead">
          Every box on the left is an untrusted injection inlet; every box on the right is a way a hijacked agent causes harm or leaks data.
        </p>
      </section>

      <section className="section-card">
        <h2 className="section-heading">
          <span>Agentforce Attack Surface · 4 Inlets → Engine → 3 Outputs</span>
          <span className="badge badge-amber">Lethal Trifecta Model</span>
        </h2>

        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(230px, 1fr))',
            gap: 14,
            alignItems: 'stretch',
          }}
        >
          {/* Inlets */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
            <div style={{ fontSize: '0.78rem', fontWeight: 800, textTransform: 'uppercase', color: 'var(--accent-amber)' }}>
              Untrusted Injection Inlets
            </div>
            {INLETS.map((inlet) => (
              <div
                key={inlet.name}
                style={{
                  padding: '10px 12px',
                  borderRadius: 'var(--radius-sm)',
                  background: 'var(--accent-amber-soft)',
                  border: '1px solid var(--accent-amber-border)',
                }}
              >
                <div style={{ fontWeight: 700, fontSize: '0.86rem' }}>{inlet.name}</div>
                <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', marginTop: 3 }}>
                  {inlet.detail}
                </div>
              </div>
            ))}
          </div>

          {/* Center Core */}
          <div
            style={{
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'center',
              gap: 12,
              padding: '18px 16px',
              borderRadius: 'var(--radius-md)',
              background: 'var(--bg-subtle)',
              border: '1.5px dashed var(--accent-primary)',
              textAlign: 'center',
            }}
          >
            <div style={{ display: 'inline-flex', alignItems: 'center', justifyContent: 'center', gap: 6, color: 'var(--accent-primary)', fontWeight: 800 }}>
              <ShieldCheck size={18} />
              <span>Atlas Reasoning Engine</span>
            </div>
            <div style={{ fontSize: '0.82rem', color: 'var(--text-secondary)', lineHeight: 1.55 }}>
              Topic Classifier → Planner → Action Selection → Einstein Trust Layer (Masking, Prompt Defense, Toxicity, Data 360 Audit)
            </div>
            <div style={{ fontSize: '0.78rem', color: 'var(--text-muted)', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 6 }}>
              <span>Inlets</span>
              <ArrowRight size={14} />
              <span>Token Stream</span>
              <ArrowRight size={14} />
              <span>Actions & Replies</span>
            </div>
          </div>

          {/* Outputs */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
            <div style={{ fontSize: '0.78rem', fontWeight: 800, textTransform: 'uppercase', color: 'var(--accent-danger)' }}>
              Exfiltration & Harm Surfaces
            </div>
            {OUTPUTS.map((out) => (
              <div
                key={out.name}
                style={{
                  padding: '10px 12px',
                  borderRadius: 'var(--radius-sm)',
                  background: 'var(--accent-danger-soft)',
                  border: '1px solid var(--accent-danger-border)',
                }}
              >
                <div style={{ fontWeight: 700, fontSize: '0.86rem' }}>{out.name}</div>
                <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', marginTop: 3 }}>
                  {out.detail}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section-card">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 12, marginBottom: 14 }}>
          <h2 className="section-heading" style={{ margin: 0 }}>
            15-Category Attack Taxonomy ({filtered.length} shown)
          </h2>

          <div style={{ display: 'flex', alignItems: 'center', gap: 8, flexWrap: 'wrap' }}>
            <Filter size={15} style={{ color: 'var(--text-muted)' }} />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Filter techniques or inlets..."
              style={{
                padding: '6px 10px',
                borderRadius: 'var(--radius-sm)',
                border: '1px solid var(--border-strong)',
                background: 'var(--bg-canvas)',
                color: 'var(--text-primary)',
                fontSize: '0.84rem',
              }}
            />
          </div>
        </div>

        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, marginBottom: 16 }}>
          {owaspTags.map((tag) => (
            <button
              key={tag}
              type="button"
              className={`pill-btn ${owaspFilter === tag ? 'active' : ''}`}
              onClick={() => setOwaspFilter(tag)}
            >
              {tag}
            </button>
          ))}
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
          {filtered.map((item) => (
            <div
              key={item.id}
              style={{
                border: '1px solid var(--border-subtle)',
                borderRadius: 'var(--radius-md)',
                padding: '14px 16px',
                background: 'var(--bg-canvas)',
              }}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 8, flexWrap: 'wrap' }}>
                <div style={{ fontWeight: 700, fontSize: '0.98rem' }}>
                  {item.technique}
                </div>
                <div style={{ display: 'flex', gap: 6 }}>
                  <span className="badge badge-neutral">Target: {item.targets}</span>
                  <span className="badge badge-teal">{item.owasp}</span>
                </div>
              </div>
              <div style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', marginTop: 6 }}>
                <strong>Agentforce Inlet:</strong> {item.inlet}
              </div>
              <div style={{ fontSize: '0.84rem', color: 'var(--accent-primary)', marginTop: 4 }}>
                <strong>Hardening / Test Note:</strong> {item.defenseNote}
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
