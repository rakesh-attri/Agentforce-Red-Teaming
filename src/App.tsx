import { useState } from 'react';
import { StudyProvider } from './context/StudyContext';
import { AppShell } from './components/layout/AppShell';
import type { NavRoute } from './components/common/SearchModal';
import { DashboardPage } from './pages/DashboardPage';
import { PhasePage } from './pages/PhasePage';
import { AttackExplorerPage } from './pages/AttackExplorerPage';
import { FlashcardsPage } from './pages/FlashcardsPage';
import { NotebookPage } from './pages/NotebookPage';
import { CapstonePage } from './pages/CapstonePage';

export default function App() {
  const [route, setRoute] = useState<NavRoute>({ view: 'dashboard' });

  return (
    <StudyProvider>
      <AppShell route={route} onNavigate={setRoute}>
        {route.view === 'dashboard' && <DashboardPage onNavigate={setRoute} />}
        {route.view === 'phase' && (
          <PhasePage
            phaseId={route.phaseId}
            highlightLabId={route.labId}
            onNavigate={setRoute}
          />
        )}
        {route.view === 'explorer' && <AttackExplorerPage />}
        {route.view === 'flashcards' && <FlashcardsPage />}
        {route.view === 'notebook' && <NotebookPage />}
        {route.view === 'capstone' && <CapstonePage />}
      </AppShell>
    </StudyProvider>
  );
}
