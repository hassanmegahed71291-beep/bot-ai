import { useEffect, useState } from 'react';
import { I18nProvider } from './i18n';
import { ThemeProvider } from './theme';
import { AuthProvider, useAuth } from './auth';
import Landing from './pages/Landing';
import Login from './pages/Login';
import AppShell, { type PageId } from './components/AppShell';
import Dashboard from './pages/Dashboard';
import Academy from './pages/Academy';
import SimulationCenter from './pages/SimulationCenter';
import AIAssistant from './pages/AIAssistant';
import QualityLab from './pages/QualityLab';
import InspectionHub from './pages/InspectionHub';
import Reports from './pages/Reports';
import Certificates from './pages/Certificates';
import Community from './pages/Community';
import Career from './pages/Career';
import Marketplace from './pages/Marketplace';
import Templates from './pages/Templates';
import Settings from './pages/Settings';
import Profile from './pages/Profile';

type View = 'landing' | 'auth' | 'app';

function Shell() {
  const { user, loading } = useAuth();
  const [view, setView] = useState<View>('landing');
  const [page, setPage] = useState<PageId>('dashboard');

  useEffect(() => {
    if (!loading && user && view === 'auth') {
      setView('app');
    }
  }, [user, loading, view]);

  const renderPage = () => {
    switch (page) {
      case 'dashboard': return <Dashboard />;
      case 'academy': return <Academy />;
      case 'simulation': return <SimulationCenter />;
      case 'ai': return <AIAssistant />;
      case 'lab': return <QualityLab />;
      case 'inspection': return <InspectionHub />;
      case 'reports': return <Reports />;
      case 'certificates': return <Certificates />;
      case 'community': return <Community />;
      case 'career': return <Career />;
      case 'marketplace': return <Marketplace />;
      case 'templates': return <Templates />;
      case 'settings': return <Settings />;
      case 'profile': return <Profile />;
      default: return <Dashboard />;
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-space-radial flex items-center justify-center">
        <div className="w-10 h-10 rounded-full border-2 border-white/10 border-t-aqua-400 animate-spin" />
      </div>
    );
  }

  if (view === 'app' && user) {
    return (
      <AppShell page={page} onNavigate={setPage} onExit={() => setView('landing')}>
        {renderPage()}
      </AppShell>
    );
  }

  if (view === 'auth') {
    return <Login onBack={() => setView('landing')} />;
  }

  return <Landing onEnter={() => setView(user ? 'app' : 'auth')} />;
}

function App() {
  return (
    <ThemeProvider>
      <I18nProvider>
        <AuthProvider>
          <Shell />
        </AuthProvider>
      </I18nProvider>
    </ThemeProvider>
  );
}

export default App;
