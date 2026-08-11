import { Desktop } from './shell/Desktop';
import { AudioManager } from './components/AudioManager';
import { ContextMenu } from './components/ContextMenu';
import { SearchModal } from './components/SearchModal';
import { HelpModal } from './components/HelpModal';
import { NotificationCenter } from './components/NotificationCenter';
import { useState, useEffect } from 'react';

function App() {
  const [isSearchOpen, setIsSearchOpen] = useState(false);

  useEffect(() => {
    const handleGlobalKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setIsSearchOpen(true);
      }
    };
    window.addEventListener('keydown', handleGlobalKeyDown);
    return () => window.removeEventListener('keydown', handleGlobalKeyDown);
  }, []);

  return (
    <>
      <AudioManager />
      <ContextMenu />
      <SearchModal isOpen={isSearchOpen} onClose={() => setIsSearchOpen(false)} />
      <HelpModal />
      <NotificationCenter />
      <Desktop />
    </>
  );
}

export default App;
