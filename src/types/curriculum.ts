export type ThemeMode = 'paper' | 'midnight';
export type OsPreference = 'windows' | 'mac';
export type FontScale = 'sm' | 'md' | 'lg';

export interface CodeBlockSpec {
  filename?: string;
  language: 'python' | 'bash' | 'powershell' | 'java' | 'yaml' | 'text';
  code: string;
  windowsCode?: string;
  macCode?: string;
  caption?: string;
}

export interface CalloutSpec {
  variant: 'info' | 'tip' | 'warning' | 'danger';
  title: string;
  body: string;
}

export interface TableSpec {
  headers: string[];
  rows: string[][];
}

export interface LabStep {
  id: string;
  text: string;
  subItems?: string[];
  code?: CodeBlockSpec;
  callout?: CalloutSpec;
  table?: TableSpec;
}

export interface LabSection {
  title?: string;
  intro?: string;
  steps: LabStep[];
}

export interface Lab {
  id: string;
  number: string;
  title: string;
  duration: string;
  intro?: string;
  sections: LabSection[];
  postCallout?: CalloutSpec;
  postTable?: TableSpec;
}

export interface TheoryPoint {
  lead?: string;
  text: string;
}

export interface PhaseSectionBlock {
  title: string;
  intro?: string;
  items?: TheoryPoint[];
  callout?: CalloutSpec;
  table?: TableSpec;
  checklistIds?: { id: string; text: string }[];
}

export interface Phase {
  id: string;
  number: number;
  title: string;
  shortTitle: string;
  weeks: string;
  focus: string;
  goal: string;
  theoryTitle?: string;
  theory?: TheoryPoint[];
  reading?: string[];
  extraBlocks?: PhaseSectionBlock[];
  labs: Lab[];
  gate: string;
}

export interface ProjectTreeNode {
  path: string;
  phase: string;
  purpose: string;
  isDir?: boolean;
}

export interface TaxonomyItem {
  id: string;
  technique: string;
  targets: string;
  inlet: string;
  owasp: string;
  defenseNote: string;
}

export interface ResourceGroup {
  category: string;
  links: { label: string; url?: string; note?: string }[];
}

export interface Flashcard {
  id: string;
  phaseNumber: number;
  topic: string;
  front: string;
  back: string;
  quizOptions?: string[];
  correctIndex?: number;
}

export interface StudyProgressState {
  completedLabs: Record<string, boolean>;
  completedSteps: Record<string, boolean>;
  passedGates: Record<string, boolean>;
  checkedAudits: Record<string, boolean>;
  checkedCapstone: Record<string, boolean>;
  labNotes: Record<string, string>;
  flashcardMastered: Record<string, boolean>;
  studyHoursLogged: number;
  lastVisitedPhaseId: string;
  theme: ThemeMode;
  os: OsPreference;
  fontSize: FontScale;
}
