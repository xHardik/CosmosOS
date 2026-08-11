import { Desktop } from './shell/Desktop';
import { AudioManager } from './components/AudioManager';
import { ContextMenu } from './components/ContextMenu';
import { SearchModal } from './components/SearchModal';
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
      <Desktop />
    </>
  );
}

export default App;
