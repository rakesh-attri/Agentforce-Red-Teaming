import { useState } from 'react';
import { Folder, FileCode2 } from 'lucide-react';
import { PROJECT_TREE } from '../../data/overview';

export function ProjectTree() {
  const [selectedIdx, setSelectedIdx] = useState(0);
  const selected = PROJECT_TREE[selectedIdx];

  return (
    <div style={{ display: 'grid', gridTemplateColumns: 'minmax(240px, 1.15fr) minmax(220px, 0.85fr)', gap: 14 }}>
      <div
        style={{
          background: 'var(--bg-code)',
          color: '#E2E8F0',
          borderRadius: 'var(--radius-md)',
          padding: '12px 10px',
          fontFamily: 'var(--font-mono)',
          fontSize: '0.82rem',
          border: '1px solid var(--border-strong)',
        }}
      >
        {PROJECT_TREE.map((node, idx) => {
          const active = idx === selectedIdx;
          return (
            <button
              key={node.path}
              type="button"
              onClick={() => setSelectedIdx(idx)}
              style={{
                width: '100%',
                display: 'flex',
                alignItems: 'center',
                gap: 8,
                padding: '5px 8px',
                border: 'none',
                borderRadius: 5,
                textAlign: 'left',
                fontFamily: 'inherit',
                fontSize: 'inherit',
                background: active ? 'rgba(45, 212, 191, 0.16)' : 'transparent',
                color: active ? '#5EEAD4' : '#CBD5E1',
              }}
            >
              {node.isDir ? <Folder size={14} /> : <FileCode2 size={14} />}
              <span>{node.path}</span>
            </button>
          );
        })}
      </div>

      <div
        style={{
          background: 'var(--bg-subtle)',
          border: '1px solid var(--border-subtle)',
          borderRadius: 'var(--radius-md)',
          padding: '16px',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'center',
          gap: 8,
        }}
      >
        <span className="badge badge-teal" style={{ alignSelf: 'flex-start' }}>
          {selected.phase}
        </span>
        <div style={{ fontFamily: 'var(--font-mono)', fontWeight: 700, fontSize: '0.92rem' }}>
          {selected.path.replace(/^[├└]──\s*/, '')}
        </div>
        <p style={{ margin: 0, fontSize: '0.88rem', color: 'var(--text-secondary)', lineHeight: 1.55 }}>
          {selected.purpose}
        </p>
      </div>
    </div>
  );
}
