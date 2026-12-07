import { useState } from 'react';
import { Highlight, themes } from 'prism-react-renderer';
import { Check, Copy, FileCode2, Terminal } from 'lucide-react';
import { useStudy } from '../../context/StudyContext';
import type { CodeBlockSpec, OsPreference } from '../../types/curriculum';

function mapPrismLanguage(lang: CodeBlockSpec['language']): string {
  switch (lang) {
    case 'java':
      return 'java';
    case 'yaml':
      return 'yaml';
    case 'python':
      return 'python';
    case 'bash':
    case 'powershell':
      return 'bash';
    default:
      return 'markup';
  }
}

export function CodeBlock({ spec }: { spec: CodeBlockSpec }) {
  const { state } = useStudy();
  const hasOsVariants = Boolean(spec.windowsCode && spec.macCode);
  const [localOs, setLocalOs] = useState<OsPreference | null>(null);
  const [copied, setCopied] = useState(false);

  const activeOs = localOs ?? state.os;
  const activeCode = hasOsVariants
    ? activeOs === 'windows'
      ? spec.windowsCode!
      : spec.macCode!
    : spec.code;

  const displayLang = hasOsVariants
    ? activeOs === 'windows'
      ? 'PowerShell'
      : 'macOS / Bash'
    : spec.language;

  async function handleCopy() {
    try {
      await navigator.clipboard.writeText(activeCode);
      setCopied(true);
      setTimeout(() => setCopied(false), 1600);
    } catch {
      // Fallback ignored if clipboard is restricted
    }
  }

  return (
    <div className="code-wrapper">
      <div className="code-header">
        <div className="code-header-left">
          {spec.filename ? (
            <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6, color: '#E2E8F0', fontWeight: 600 }}>
              <FileCode2 size={14} />
              <span style={{ fontFamily: 'var(--font-mono)' }}>{spec.filename}</span>
            </span>
          ) : (
            <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6, color: '#CBD5E1' }}>
              <Terminal size={14} />
            </span>
          )}
          <span className="code-lang-pill">{displayLang}</span>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
          {hasOsVariants && (
            <div className="code-os-tabs" role="group" aria-label="Operating system command variant">
              <button
                type="button"
                className={`code-os-tab ${activeOs === 'windows' ? 'active' : ''}`}
                onClick={() => setLocalOs('windows')}
              >
                Windows
              </button>
              <button
                type="button"
                className={`code-os-tab ${activeOs === 'mac' ? 'active' : ''}`}
                onClick={() => setLocalOs('mac')}
              >
                Mac
              </button>
            </div>
          )}
          <button type="button" className="code-copy-btn" onClick={handleCopy} aria-label="Copy code snippet">
            {copied ? <Check size={13} /> : <Copy size={13} />}
            {copied ? 'Copied' : 'Copy'}
          </button>
        </div>
      </div>

      <Highlight theme={themes.nightOwl} code={activeCode.trimEnd()} language={mapPrismLanguage(spec.language)}>
        {({ style, tokens, getLineProps, getTokenProps }) => (
          <pre className="code-pre" style={{ ...style, background: 'transparent' }}>
            <code>
              {tokens.map((line, i) => (
                <div key={i} {...getLineProps({ line })}>
                  {line.map((token, key) => (
                    <span key={key} {...getTokenProps({ token })} />
                  ))}
                </div>
              ))}
            </code>
          </pre>
        )}
      </Highlight>
    </div>
  );
}
