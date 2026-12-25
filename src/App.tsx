import React, { Suspense, lazy, useEffect } from 'react';
import { useAppStore } from './store/useAppStore';
import { Layout } from './components/layout/Layout';
import { OverviewPage } from './pages/OverviewPage';

const EquationStudioPage = lazy(() =>
  import('./pages/EquationStudioPage').then((m) => ({ default: m.EquationStudioPage }))
);
const Graph2DPage = lazy(() =>
  import('./pages/Graph2DPage').then((m) => ({ default: m.Graph2DPage }))
);
const Visualisation3DPage = lazy(() =>
  import('./pages/Visualisation3DPage').then((m) => ({ default: m.Visualisation3DPage }))
);
const SolverPage = lazy(() =>
  import('./pages/SolverPage').then((m) => ({ default: m.SolverPage }))
);
const CalculusLabPage = lazy(() =>
  import('./pages/CalculusLabPage').then((m) => ({ default: m.CalculusLabPage }))
);
const AITutorPage = lazy(() =>
  import('./pages/AITutorPage').then((m) => ({ default: m.AITutorPage }))
);
const LibraryPage = lazy(() =>
  import('./pages/LibraryPage').then((m) => ({ default: m.LibraryPage }))
);
const HistoryPage = lazy(() =>
  import('./pages/HistoryPage').then((m) => ({ default: m.HistoryPage }))
);
const SettingsPage = lazy(() =>
  import('./pages/SettingsPage').then((m) => ({ default: m.SettingsPage }))
);

const PageLoader: React.FC = () => (
  <div className="flex items-center justify-center min-h-[260px] rounded-md border border-border bg-panel p-6">
    <div className="flex items-center gap-2.5 text-xs text-text-muted">
      <span className="w-2 h-2 rounded-full bg-text-main animate-pulse" />
      <span>Loading module...</span>
    </div>
  </div>
);

export function App() {
  const { activeSection, loadProjects, loadHistory } = useAppStore();

  useEffect(() => {
    loadProjects();
    loadHistory();
  }, [loadProjects, loadHistory]);

  const renderActivePage = () => {
    switch (activeSection) {
      case 'overview':
        return <OverviewPage />;
      case 'equation-studio':
        return <EquationStudioPage />;
      case '2d-graphs':
        return <Graph2DPage />;
      case '3d-visualisation':
        return <Visualisation3DPage />;
      case 'solver':
        return <SolverPage />;
      case 'calculus-lab':
        return <CalculusLabPage />;
      case 'ai-tutor':
        return <AITutorPage />;
      case 'library':
        return <LibraryPage />;
      case 'history':
        return <HistoryPage />;
      case 'settings':
        return <SettingsPage />;
      default:
        return <OverviewPage />;
    }
  };

  return (
    <Layout>
      <Suspense fallback={<PageLoader />}>{renderActivePage()}</Suspense>
    </Layout>
  );
}

export default App;
