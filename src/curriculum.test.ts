import { describe, expect, it } from 'vitest';
import { PHASES } from './data/phases';
import { FLASHCARDS } from './data/flashcards';
import { TAXONOMY_ITEMS, CAPSTONE_ITEMS } from './data/overview';
import { compileMarkdownNotebook, getPhaseStats } from './context/StudyContext';
import type { StudyProgressState } from './types/curriculum';

describe('Study Guide curriculum integrity', () => {
  it('contains all 8 phases (Phase 0 through Phase 7)', () => {
    expect(PHASES).toHaveLength(8);
    expect(PHASES.map((p) => p.number)).toEqual([0, 1, 2, 3, 4, 5, 6, 7]);
  });

  it('has unique lab IDs and non-empty steps across every phase', () => {
    const labIds = new Set<string>();
    const stepIds = new Set<string>();
    for (const phase of PHASES) {
      expect(phase.labs.length).toBeGreaterThan(0);
      for (const lab of phase.labs) {
        expect(labIds.has(lab.id)).toBe(false);
        labIds.add(lab.id);
        const steps = lab.sections.flatMap((s) => s.steps);
        expect(steps.length).toBeGreaterThan(0);
        for (const st of steps) {
          expect(stepIds.has(st.id)).toBe(false);
          stepIds.add(st.id);
        }
      }
    }
    expect(labIds.size).toBeGreaterThanOrEqual(40);
  });

  it('has 15 taxonomy techniques and 7 capstone criteria', () => {
    expect(TAXONOMY_ITEMS).toHaveLength(15);
    expect(CAPSTONE_ITEMS).toHaveLength(7);
  });

  it('has valid quiz indices on quiz-enabled flashcards', () => {
    for (const card of FLASHCARDS) {
      if (card.quizOptions) {
        expect(card.correctIndex).toBeDefined();
        expect(card.correctIndex!).toBeGreaterThanOrEqual(0);
        expect(card.correctIndex!).toBeLessThan(card.quizOptions.length);
      }
    }
  });

  it('computes phase progress and compiles markdown notebook accurately', () => {
    const mockState: StudyProgressState = {
      completedLabs: { 'lab-0-1': true, 'lab-0-2': true },
      completedSteps: { '0.1.1': true },
      passedGates: { 'phase-0': true },
      checkedAudits: {},
      checkedCapstone: {},
      labNotes: { 'lab-0-1': 'Installed Python 3.12 and VS Code' },
      flashcardMastered: {},
      studyHoursLogged: 3,
      lastVisitedPhaseId: 'phase-0',
      theme: 'paper',
      os: 'windows',
      fontSize: 'md',
    };

    const stats = getPhaseStats(PHASES[0], mockState);
    expect(stats.doneLabs).toBe(2);
    expect(stats.totalLabs).toBe(10);
    expect(stats.pct).toBe(20);
    expect(stats.gatePassed).toBe(true);

    const md = compileMarkdownNotebook(mockState);
    expect(md).toContain('Lab 0.1 — Install your tools');
    expect(md).toContain('Installed Python 3.12 and VS Code');
    expect(md).toContain('Gate: PASSED');
  });
});
