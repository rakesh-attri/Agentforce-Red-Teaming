import { useEffect, useMemo, useRef, useState } from 'react';
import { BookOpen, Code2, Search, ShieldAlert, X } from 'lucide-react';
import { PHASES } from '../../data/phases';
import { TAXONOMY_ITEMS } from '../../data/overview';

export type NavRoute =
  | { view: 'dashboard' }
  | { view: 'phase'; phaseId: string; labId?: string }
  | { view: 'explorer' }
  | { view: 'flashcards' }
  | { view: 'notebook' }
  | { view: 'capstone' };

interface SearchHit {
  id: string;
  kind: 'Phase' | 'Lab' | 'Code' | 'Technique';
  title: string;
  subtitle: string;
  route: NavRoute;
}

export function SearchModal({
  open,
  onClose,
  onNavigate,
}: {
  open: boolean;
  onClose: () => void;
  onNavigate: (route: NavRoute) => void;
}) {
  const [query, setQuery] = useState('');
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (open) {
      setQuery('');
      setTimeout(() => inputRef.current?.focus(), 20);
    }
  }, [open]);

  const index = useMemo<SearchHit[]>(() => {
    const items: SearchHit[] = [];
    for (const p of PHASES) {
      items.push({
        id: `p-${p.id}`,
        kind: 'Phase',
        title: p.title,
        subtitle: `${p.weeks} · ${p.focus} — ${p.goal}`,
        route: { view: 'phase', phaseId: p.id },
      });
      for (const lab of p.labs) {
        items.push({
          id: `l-${lab.id}`,
          kind: 'Lab',
          title: `${lab.number}: ${lab.title}`,
          subtitle: `${p.shortTitle} (${lab.duration})`,
          route: { view: 'phase', phaseId: p.id, labId: lab.id },
        });
        for (const sec of lab.sections) {
          for (const st of sec.steps) {
            if (st.code?.filename) {
              items.push({
                id: `c-${st.id}`,
                kind: 'Code',
                title: st.code.filename,
                subtitle: `${lab.number} · ${lab.title}`,
                route: { view: 'phase', phaseId: p.id, labId: lab.id },
              });
            }
          }
        }
      }
    }
    for (const t of TAXONOMY_ITEMS) {
      items.push({
        id: `t-${t.id}`,
        kind: 'Technique',
        title: `${t.technique} (${t.owasp})`,
        subtitle: `Inlet: ${t.inlet}`,
        route: { view: 'explorer' },
      });
    }
    return items;
  }, []);

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return index.slice(0, 10);
    return index
      .filter((item) =>
        `${item.title} ${item.subtitle} ${item.kind}`.toLowerCase().includes(q),
      )
      .slice(0, 16);
  }, [index, query]);

  if (!open) return null;

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div className="modal-panel" onClick={(e) => e.stopPropagation()} role="dialog" aria-label="Search study guide">
        <div className="search-input-row">
          <Search size={18} style={{ color: 'var(--text-muted)' }} />
          <input
            ref={inputRef}
            className="search-input"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search phases, labs, Python files (af_client.py), OWASP LLM01..."
            onKeyDown={(e) => {
              if (e.key === 'Escape') onClose();
              if (e.key === 'Enter' && results[0]) {
                onNavigate(results[0].route);
                onClose();
              }
            }}
          />
          <button type="button" className="icon-btn" onClick={onClose} aria-label="Close search">
            <X size={15} />
          </button>
        </div>

        <div className="search-results">
          {results.length === 0 ? (
            <div style={{ padding: '20px', textAlign: 'center', color: 'var(--text-muted)', fontSize: '0.9rem' }}>
              No matching labs, files, or techniques found.
            </div>
          ) : (
            results.map((hit) => (
              <button
                key={hit.id}
                type="button"
                className="search-hit"
                onClick={() => {
                  onNavigate(hit.route);
                  onClose();
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                  <span className="badge badge-neutral" style={{ fontSize: '0.68rem' }}>
                    {hit.kind === 'Code' && <Code2 size={11} />}
                    {hit.kind === 'Lab' && <BookOpen size={11} />}
                    {hit.kind === 'Technique' && <ShieldAlert size={11} />}
                    {hit.kind}
                  </span>
                  <span style={{ fontWeight: 650, fontSize: '0.92rem' }}>{hit.title}</span>
                </div>
                <div style={{ fontSize: '0.79rem', color: 'var(--text-muted)', paddingLeft: 4 }}>
                  {hit.subtitle}
                </div>
              </button>
            ))
          )}
        </div>
      </div>
    </div>
  );
}
