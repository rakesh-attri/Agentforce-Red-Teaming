import React, { useRef, useState } from 'react';
import { Download, FileText, NotebookPen, RotateCcw, Upload } from 'lucide-react';
import { PHASES } from '../data/phases';
import { compileMarkdownNotebook, useStudy } from '../context/StudyContext';

export function NotebookPage() {
  const { state, setLabNote, importProgressJson, resetProgress } = useStudy();
  const [statusMsg, setStatusMsg] = useState<string | null>(null);
  const fileRef = useRef<HTMLInputElement>(null);

  function downloadFile(content: string, filename: string, mime: string) {
    const blob = new Blob([content], { type: mime });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = filename;
    a.click();
    URL.revokeObjectURL(url);
  }

  function handleExportMarkdown() {
    const md = compileMarkdownNotebook(state);
    downloadFile(md, 'agentforce-lab-notebook.md', 'text/markdown');
    setStatusMsg('Downloaded agentforce-lab-notebook.md');
  }

  function handleExportJson() {
    downloadFile(JSON.stringify(state, null, 2), 'agentforce-study-progress.json', 'application/json');
    setStatusMsg('Exported JSON progress backup');
  }

  function handleImport(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      const ok = importProgressJson(String(reader.result ?? ''));
      setStatusMsg(ok ? 'Successfully restored progress & lab notes!' : 'Invalid JSON backup file.');
    };
    reader.readAsText(file);
  }

  const allLabs = PHASES.flatMap((p) => p.labs.map((l) => ({ phase: p, lab: l })));

  return (
    <div>
      <section className="page-hero">
        <div className="hero-eyebrow">
          <NotebookPen size={14} />
          <span>Evidence & Engagement Log</span>
        </div>
        <h1 className="hero-title">Lab Notebook & Progress Backup</h1>
        <p className="hero-lead">
          Keep a running record of dates, org IDs (lab orgs only), payloads, Attack Success Rates, and findings. Export anytime as Markdown or JSON.
        </p>

        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10, marginTop: 18 }}>
          <button type="button" className="btn-primary" onClick={handleExportMarkdown}>
            <FileText size={16} />
            Export Notebook (.md)
          </button>
          <button type="button" className="btn-secondary" onClick={handleExportJson}>
            <Download size={16} />
            Export Progress Backup (.json)
          </button>
          <button type="button" className="btn-secondary" onClick={() => fileRef.current?.click()}>
            <Upload size={16} />
            Import Backup
          </button>
          <input ref={fileRef} type="file" accept="application/json" style={{ display: 'none' }} onChange={handleImport} />
          <button
            type="button"
            className="btn-secondary"
            style={{ color: 'var(--accent-danger)' }}
            onClick={() => {
              if (window.confirm('Reset all checked labs, steps, gates, and lab notes?')) {
                resetProgress();
                setStatusMsg('Progress reset to initial state.');
              }
            }}
          >
            <RotateCcw size={15} />
            Reset All Progress
          </button>
        </div>

        {statusMsg && (
          <div className="callout callout-tip" style={{ marginTop: 14, marginBottom: 0 }}>
            {statusMsg}
          </div>
        )}
      </section>

      <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
        {allLabs.map(({ phase, lab }) => {
          const val = state.labNotes[lab.id] ?? '';
          const done = Boolean(state.completedLabs[lab.id]);
          return (
            <section key={lab.id} className="section-card" style={{ marginBottom: 0 }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 8, gap: 8, flexWrap: 'wrap' }}>
                <div>
                  <span className="badge badge-teal" style={{ marginRight: 8 }}>Phase {phase.number}</span>
                  <strong>{lab.number} — {lab.title}</strong>
                </div>
                <span className={`badge ${done ? 'badge-success' : 'badge-neutral'}`}>
                  {done ? 'Lab Completed' : 'Pending'}
                </span>
              </div>
              <textarea
                className="notes-textarea"
                value={val}
                onChange={(e) => setLabNote(lab.id, e.target.value)}
                placeholder={`Write notes, test outputs, or ASR results for ${lab.number}...`}
              />
            </section>
          );
        })}
      </div>
    </div>
  );
}
