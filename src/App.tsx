import { useState } from 'react';
import { AppShell, type View } from './components/layout/AppShell';
import { HomePage } from './pages/HomePage';
import { ArchivePage } from './pages/ArchivePage';
import { SettingsPage } from './pages/SettingsPage';

function App() {
  const [view, setView] = useState<View>('home');

  return (
    <AppShell view={view} onNavigate={setView}>
      {view === 'home' && <HomePage />}
      {view === 'archive' && <ArchivePage />}
      {view === 'settings' && <SettingsPage />}
    </AppShell>
  );
}

export default App;
