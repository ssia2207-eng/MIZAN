import React from 'react';
import { MizanProvider, useMizan } from './context/MizanContext';
import { Shell } from './components/Shell';
import { HomePage } from './pages/HomePage';
import { LibraryPage } from './pages/LibraryPage';
import { LegalSearchPage } from './pages/LegalSearchPage';
import { AssistantPage } from './pages/AssistantPage';
import { AnalysisPage } from './pages/AnalysisPage';
import { StudyCenterPage } from './pages/StudyCenterPage';
import { ResearchEditorPage } from './pages/ResearchEditorPage';
import { DictionaryPage } from './pages/DictionaryPage';
import { SourcesPage } from './pages/SourcesPage';
import { HistoryFavoritesPage } from './pages/HistoryFavoritesPage';
import { CollaborationPage } from './pages/CollaborationPage';
import { AdminPage } from './pages/AdminPage';
import { SettingsAccountPage } from './pages/SettingsAccountPage';

const MizanRouter: React.FC = () => {
  const { page } = useMizan();

  switch (page) {
    case 'home':
      return <HomePage />;
    case 'library':
      return <LibraryPage />;
    case 'search':
      return <LegalSearchPage />;
    case 'assistant':
      return <AssistantPage />;
    case 'analysis':
      return <AnalysisPage />;
    case 'study':
      return <StudyCenterPage />;
    case 'research':
      return <ResearchEditorPage />;
    case 'dictionary':
      return <DictionaryPage />;
    case 'sources':
      return <SourcesPage />;
    case 'history':
      return <HistoryFavoritesPage />;
    case 'collaboration':
      return <CollaborationPage />;
    case 'admin':
      return <AdminPage />;
    case 'settings':
      return <SettingsAccountPage />;
    default:
      return <HomePage />;
  }
};

export default function App() {
  return (
    <MizanProvider>
      <Shell>
        <MizanRouter />
      </Shell>
    </MizanProvider>
  );
}
