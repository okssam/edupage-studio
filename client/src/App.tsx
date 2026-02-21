import './i18n/index';
import './App.css';
import Header from './components/Header';
import WarningBanner from './components/WarningBanner';
import InputPanel from './panels/InputPanel';
import CopyPanel from './panels/CopyPanel';
import PosterPanel from './panels/PosterPanel';
import { useThemeStore } from './stores/themeStore';
import { useEffect } from 'react';

function App() {
  const { theme } = useThemeStore();

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
  }, [theme]);

  return (
    <div className="app" data-theme={theme}>
      <WarningBanner />
      <Header />
      <main className="main-layout">
        <div className="panel-container">
          <InputPanel />
          <div className="panel-divider"></div>
          <CopyPanel />
          <div className="panel-divider"></div>
          <PosterPanel />
        </div>
      </main>
    </div>
  );
}

export default App;
