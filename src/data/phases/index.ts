import { phase0 } from './phase0';
import { phase1 } from './phase1';
import { phase2 } from './phase2';
import { phase3 } from './phase3';
import { phase4 } from './phase4';
import { phase5 } from './phase5';
import { phase6 } from './phase6';
import { phase7 } from './phase7';
import type { Phase } from '../../types/curriculum';

export const PHASES: Phase[] = [
  phase0,
  phase1,
  phase2,
  phase3,
  phase4,
  phase5,
  phase6,
  phase7,
];

export const PHASE_MAP: Record<string, Phase> = Object.fromEntries(
  PHASES.map((p) => [p.id, p]),
);
