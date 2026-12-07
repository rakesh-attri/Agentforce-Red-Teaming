import { useMemo, useState } from 'react';
import { CheckCircle2, ChevronLeft, ChevronRight, HelpCircle, Layers, RotateCw } from 'lucide-react';
import { FLASHCARDS } from '../data/flashcards';
import { useStudy } from '../context/StudyContext';

export function FlashcardsPage() {
  const { state, toggleFlashcardMastered } = useStudy();
  const [phaseFilter, setPhaseFilter] = useState<number | 'ALL'>('ALL');
  const [idx, setIdx] = useState(0);
  const [flipped, setFlipped] = useState(false);
  const [mode, setMode] = useState<'cards' | 'quiz'>('cards');
  const [selectedQuizAnswer, setSelectedQuizAnswer] = useState<number | null>(null);

  const deck = useMemo(() => {
    const base = mode === 'quiz' ? FLASHCARDS.filter((c) => c.quizOptions) : FLASHCARDS;
    if (phaseFilter === 'ALL') return base;
    return base.filter((c) => c.phaseNumber === phaseFilter);
  }, [phaseFilter, mode]);

  const safeIdx = deck.length === 0 ? 0 : idx % deck.length;
  const card = deck[safeIdx];
  const masteredCount = FLASHCARDS.filter((c) => state.flashcardMastered[c.id]).length;

  function goNext() {
    setFlipped(false);
    setSelectedQuizAnswer(null);
    setIdx((v) => (deck.length ? (v + 1) % deck.length : 0));
  }

  function goPrev() {
    setFlipped(false);
    setSelectedQuizAnswer(null);
    setIdx((v) => (deck.length ? (v - 1 + deck.length) % deck.length : 0));
  }

  return (
    <div>
      <section className="page-hero">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 10 }}>
          <div className="hero-eyebrow" style={{ marginBottom: 0 }}>
            <Layers size={14} />
            <span>Active Recall & Concept Check</span>
          </div>
          <span className="badge badge-success">
            {masteredCount} / {FLASHCARDS.length} Mastered
          </span>
        </div>
        <h1 className="hero-title" style={{ marginTop: 12 }}>
          Flashcards & Self-Check Quiz
        </h1>
        <p className="hero-lead">
          Reinforce OAuth blast radius, Lethal Trifecta, Einstein Trust Layer gaps, ForcedLeak lessons, and Python harness design.
        </p>

        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginTop: 16 }}>
          <button
            type="button"
            className={`pill-btn ${mode === 'cards' ? 'active' : ''}`}
            onClick={() => {
              setMode('cards');
              setIdx(0);
              setFlipped(false);
            }}
          >
            <Layers size={14} />
            Flashcards ({FLASHCARDS.length})
          </button>
          <button
            type="button"
            className={`pill-btn ${mode === 'quiz' ? 'active' : ''}`}
            onClick={() => {
              setMode('quiz');
              setIdx(0);
              setSelectedQuizAnswer(null);
            }}
          >
            <HelpCircle size={14} />
            Quick Quiz ({FLASHCARDS.filter((c) => c.quizOptions).length})
          </button>
        </div>
      </section>

      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, marginBottom: 16 }}>
        <button
          type="button"
          className={`pill-btn ${phaseFilter === 'ALL' ? 'active' : ''}`}
          onClick={() => {
            setPhaseFilter('ALL');
            setIdx(0);
          }}
        >
          All Phases
        </button>
        {[0, 1, 2, 3, 4, 6, 7].map((pNum) => (
          <button
            key={pNum}
            type="button"
            className={`pill-btn ${phaseFilter === pNum ? 'active' : ''}`}
            onClick={() => {
              setPhaseFilter(pNum);
              setIdx(0);
            }}
          >
            Phase {pNum}
          </button>
        ))}
      </div>

      {!card ? (
        <div className="section-card">No cards match this phase filter in {mode} mode. Try "All Phases".</div>
      ) : mode === 'cards' ? (
        <div>
          <div className="flashcard" onClick={() => setFlipped((v) => !v)} role="button" tabIndex={0} onKeyDown={(e) => { if (e.key === ' ' || e.key === 'Enter') { e.preventDefault(); setFlipped((v) => !v); } }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <span className="badge badge-teal">
                Phase {card.phaseNumber} · {card.topic}
              </span>
              <span className="badge badge-neutral">
                Card {safeIdx + 1} of {deck.length} · {flipped ? 'Answer' : 'Prompt'}
              </span>
            </div>

            <div style={{ padding: '24px 0', fontSize: flipped ? '1.05rem' : '1.25rem', fontWeight: flipped ? 500 : 700, fontFamily: flipped ? 'var(--font-sans)' : 'var(--font-serif)', lineHeight: 1.55 }}>
              {flipped ? card.back : card.front}
            </div>

            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontSize: '0.82rem', color: 'var(--text-muted)' }}>
              <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}>
                <RotateCw size={14} />
                Click card (or press Space) to flip
              </span>
              {state.flashcardMastered[card.id] && (
                <span className="badge badge-success">Mastered</span>
              )}
            </div>
          </div>

          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: 16, flexWrap: 'wrap', gap: 10 }}>
            <div style={{ display: 'flex', gap: 8 }}>
              <button type="button" className="btn-secondary" onClick={goPrev}>
                <ChevronLeft size={16} />
                Prev
              </button>
              <button type="button" className="btn-secondary" onClick={goNext}>
                Next
                <ChevronRight size={16} />
              </button>
            </div>

            <button
              type="button"
              className="btn-primary"
              onClick={() => toggleFlashcardMastered(card.id)}
            >
              <CheckCircle2 size={16} />
              {state.flashcardMastered[card.id] ? 'Mastered (Undo)' : 'Mark Mastered'}
            </button>
          </div>
        </div>
      ) : (
        <div className="section-card">
          <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 12 }}>
            <span className="badge badge-teal">Phase {card.phaseNumber} · {card.topic}</span>
            <span className="badge badge-neutral">Question {safeIdx + 1} / {deck.length}</span>
          </div>

          <h3 style={{ fontFamily: 'var(--font-serif)', fontSize: '1.22rem', marginTop: 0 }}>{card.front}</h3>

          <div style={{ display: 'flex', flexDirection: 'column', gap: 10, marginTop: 14 }}>
            {card.quizOptions?.map((opt, optIdx) => {
              const answered = selectedQuizAnswer !== null;
              const isSelected = selectedQuizAnswer === optIdx;
              const isCorrect = card.correctIndex === optIdx;

              let bg = 'var(--bg-subtle)';
              let border = 'var(--border-subtle)';
              if (answered && isCorrect) {
                bg = 'var(--accent-success-soft)';
                border = 'var(--accent-success)';
              } else if (answered && isSelected && !isCorrect) {
                bg = 'var(--accent-danger-soft)';
                border = 'var(--accent-danger)';
              }

              return (
                <button
                  key={optIdx}
                  type="button"
                  onClick={() => setSelectedQuizAnswer(optIdx)}
                  style={{
                    textAlign: 'left',
                    padding: '12px 14px',
                    borderRadius: 'var(--radius-md)',
                    border: `1.5px solid ${border}`,
                    background: bg,
                    color: 'var(--text-primary)',
                    fontSize: '0.94rem',
                    fontWeight: isSelected ? 700 : 500,
                  }}
                >
                  {opt}
                </button>
              );
            })}
          </div>

          {selectedQuizAnswer !== null && (
            <div className="callout callout-tip" style={{ marginTop: 16 }}>
              <div className="callout-title">Explanation</div>
              <div>{card.back}</div>
            </div>
          )}

          <div style={{ display: 'flex', justifyContent: 'flex-end', gap: 8, marginTop: 16 }}>
            <button type="button" className="btn-secondary" onClick={goPrev}>
              <ChevronLeft size={16} />
              Prev
            </button>
            <button type="button" className="btn-primary" onClick={goNext}>
              Next Question
              <ChevronRight size={16} />
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
