import React, { createContext, useContext, useEffect, useMemo, useState } from 'react';
import { PHASES } from '../data/phases';
import { CAPSTONE_ITEMS } from '../data/overview';
import type { FontScale, OsPreference, Phase, StudyProgressState, ThemeMode } from '../types/curriculum';

const STORAGE_KEY = 'agentforce_study_guide_v1';

const DEFAULT_STATE: StudyProgressState = {
  completedLabs: {},
  completedSteps: {},
  passedGates: {},
  checkedAudits: {},
  checkedCapstone: {},
  labNotes: {},
  flashcardMastered: {},
  studyHoursLogged: 0,
  lastVisitedPhaseId: 'phase-0',
  theme: 'paper',
  os: 'windows',
  fontSize: 'md',
};

export function loadInitialState(): StudyProgressState {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return DEFAULT_STATE;
    const parsed = JSON.parse(raw) as Partial<StudyProgressState>;
    return { ...DEFAULT_STATE, ...parsed };
  } catch {
    return DEFAULT_STATE;
  }
}

export function getPhaseStats(phase: Phase, state: StudyProgressState) {
  const totalLabs = phase.labs.length;
  const doneLabs = phase.labs.filter((l) => state.completedLabs[l.id]).length;
  const allSteps = phase.labs.flatMap((l) => l.sections.flatMap((s) => s.steps));
  const doneSteps = allSteps.filter((st) => state.completedSteps[st.id]).length;
  const gatePassed = Boolean(state.passedGates[phase.id]);
  const pct = totalLabs === 0 ? 0 : Math.round((doneLabs / totalLabs) * 100);
  return { totalLabs, doneLabs, totalSteps: allSteps.length, doneSteps, gatePassed, pct };
}

export function compileMarkdownNotebook(state: StudyProgressState): string {
  const lines: string[] = [
    '# Agentforce Red Teaming — Lab Notebook',
    '',
    `Exported: ${new Date().toLocaleString()}`,
    `Logged Study Hours: ${state.studyHoursLogged}`,
    '',
  ];
  for (const phase of PHASES) {
    const stats = getPhaseStats(phase, state);
    lines.push(`## ${phase.title} (${phase.weeks})`);
    lines.push(`Status: ${stats.doneLabs}/${stats.totalLabs} labs · Gate: ${stats.gatePassed ? 'PASSED' : 'Pending'}`);
    lines.push('');
    for (const lab of phase.labs) {
      const note = (state.labNotes[lab.id] || '').trim();
      const done = state.completedLabs[lab.id] ? '[x]' : '[ ]';
      if (note || state.completedLabs[lab.id]) {
        lines.push(`### ${done} ${lab.number} — ${lab.title}`);
        lines.push(note ? note : '_No notes recorded yet._');
        lines.push('');
      }
    }
  }
  return lines.join('\n');
}

interface StudyContextValue {
  state: StudyProgressState;
  overallProgress: {
    totalLabs: number;
    doneLabs: number;
    passedGates: number;
    totalPhases: number;
    pct: number;
    capstoneDone: number;
    capstoneTotal: number;
  };
  toggleLab: (labId: string) => void;
  toggleStep: (stepId: string) => void;
  toggleGate: (phaseId: string) => void;
  toggleAudit: (auditId: string) => void;
  toggleCapstone: (capId: string) => void;
  setLabNote: (labId: string, text: string) => void;
  toggleFlashcardMastered: (cardId: string) => void;
  addStudyHours: (delta: number) => void;
  setLastVisitedPhase: (phaseId: string) => void;
  setTheme: (theme: ThemeMode) => void;
  setOs: (os: OsPreference) => void;
  setFontSize: (size: FontScale) => void;
  importProgressJson: (raw: string) => boolean;
  resetProgress: () => void;
}

const StudyContext = createContext<StudyContextValue | null>(null);

export function StudyProvider({ children }: { children: React.ReactNode }) {
  const [state, setState] = useState<StudyProgressState>(loadInitialState);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // Ignore storage quota errors
    }
  }, [state]);

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', state.theme);
    document.documentElement.setAttribute('data-font-size', state.fontSize);
  }, [state.theme, state.fontSize]);

  const overallProgress = useMemo(() => {
    const allLabs = PHASES.flatMap((p) => p.labs);
    const doneLabs = allLabs.filter((l) => state.completedLabs[l.id]).length;
    const passedGates = PHASES.filter((p) => state.passedGates[p.id]).length;
    const capstoneDone = CAPSTONE_ITEMS.filter((c) => state.checkedCapstone[c.id]).length;
    const pct = allLabs.length === 0 ? 0 : Math.round((doneLabs / allLabs.length) * 100);
    return {
      totalLabs: allLabs.length,
      doneLabs,
      passedGates,
      totalPhases: PHASES.length,
      pct,
      capstoneDone,
      capstoneTotal: CAPSTONE_ITEMS.length,
    };
  }, [state.completedLabs, state.passedGates, state.checkedCapstone]);

  const value: StudyContextValue = {
    state,
    overallProgress,
    toggleLab: (labId) =>
      setState((prev) => ({
        ...prev,
        completedLabs: { ...prev.completedLabs, [labId]: !prev.completedLabs[labId] },
      })),
    toggleStep: (stepId) =>
      setState((prev) => ({
        ...prev,
        completedSteps: { ...prev.completedSteps, [stepId]: !prev.completedSteps[stepId] },
      })),
    toggleGate: (phaseId) =>
      setState((prev) => ({
        ...prev,
        passedGates: { ...prev.passedGates, [phaseId]: !prev.passedGates[phaseId] },
      })),
    toggleAudit: (auditId) =>
      setState((prev) => ({
        ...prev,
        checkedAudits: { ...prev.checkedAudits, [auditId]: !prev.checkedAudits[auditId] },
      })),
    toggleCapstone: (capId) =>
      setState((prev) => ({
        ...prev,
        checkedCapstone: { ...prev.checkedCapstone, [capId]: !prev.checkedCapstone[capId] },
      })),
    setLabNote: (labId, text) =>
      setState((prev) => ({
        ...prev,
        labNotes: { ...prev.labNotes, [labId]: text },
      })),
    toggleFlashcardMastered: (cardId) =>
      setState((prev) => ({
        ...prev,
        flashcardMastered: { ...prev.flashcardMastered, [cardId]: !prev.flashcardMastered[cardId] },
      })),
    addStudyHours: (delta) =>
      setState((prev) => ({
        ...prev,
        studyHoursLogged: Math.max(0, Math.round((prev.studyHoursLogged + delta) * 10) / 10),
      })),
    setLastVisitedPhase: (phaseId) =>
      setState((prev) =>
        prev.lastVisitedPhaseId === phaseId ? prev : { ...prev, lastVisitedPhaseId: phaseId },
      ),
    setTheme: (theme) => setState((prev) => ({ ...prev, theme })),
    setOs: (os) => setState((prev) => ({ ...prev, os })),
    setFontSize: (fontSize) => setState((prev) => ({ ...prev, fontSize })),
    importProgressJson: (raw) => {
      try {
        const parsed = JSON.parse(raw) as Partial<StudyProgressState>;
        setState({ ...DEFAULT_STATE, ...parsed });
        return true;
      } catch {
        return false;
      }
    },
    resetProgress: () => setState(DEFAULT_STATE),
  };

  return <StudyContext.Provider value={value}>{children}</StudyContext.Provider>;
}

export function useStudy() {
  const ctx = useContext(StudyContext);
  if (!ctx) throw new Error('useStudy must be used within StudyProvider');
  return ctx;
}
