import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, Terminal, File, Music, Calculator, Globe } from 'lucide-react';
import { useWindowStore } from '../stores/windowStore';

interface SearchModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const SearchModal: React.FC<SearchModalProps> = ({ isOpen, onClose }) => {
  const [query, setQuery] = useState('');
  const inputRef = useRef<HTMLInputElement>(null);
  const openApp = useWindowStore(state => state.openApp);

  useEffect(() => {
    if (isOpen) {
      setQuery('');
      // Slight delay to ensure focus works after mount/animation
      setTimeout(() => inputRef.current?.focus(), 50);
    }
  }, [isOpen]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    if (isOpen) {
      window.addEventListener('keydown', handleKeyDown);
    }
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  // Trap focus
  const handleTab = (e: React.KeyboardEvent) => {
    if (e.key === 'Tab') {
      e.preventDefault();
      inputRef.current?.focus();
    }
  };

  const executeAction = (appId: string) => {
    openApp(appId);
    onClose();
  };

  const filteredResults = [
    { id: 'files', name: 'File Explorer', icon: <File size={16} />, type: 'App' },
    { id: 'terminal', name: 'Terminal', icon: <Terminal size={16} />, type: 'App' },
    { id: 'music', name: 'Music Player', icon: <Music size={16} />, type: 'App' },
    { id: 'calculator', name: 'Calculator', icon: <Calculator size={16} />, type: 'App' },
    { id: 'web', name: 'Browser', icon: <Globe size={16} />, type: 'App' },
  ].filter(item => item.name.toLowerCase().includes(query.toLowerCase()));

  const handleEnter = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      if (filteredResults.length > 0) {
        executeAction(filteredResults[0].id);
      }
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[99999] flex items-start justify-center pt-[15vh] bg-black/40 backdrop-blur-sm"
          onClick={onClose}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: -20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: -20 }}
            transition={{ type: 'spring', bounce: 0, duration: 0.2 }}
            className="w-full max-w-2xl bg-slate-900/90 backdrop-blur-xl border border-white/10 shadow-2xl rounded-2xl overflow-hidden flex flex-col"
            onClick={e => e.stopPropagation()}
            onKeyDown={handleTab}
          >
            {/* Search Input */}
            <div className="flex items-center px-4 py-4 border-b border-white/10">
              <Search className="text-white/40 mr-3" size={24} />
              <input
                ref={inputRef}
                value={query}
                onChange={e => setQuery(e.target.value)}
                onKeyDown={handleEnter}
                placeholder="Search apps, files, or commands..."
                className="flex-1 bg-transparent border-none outline-none text-2xl text-white font-light placeholder-white/30"
              />
            </div>

            {/* Results */}
            {query.length > 0 && (
              <div className="max-h-[400px] overflow-y-auto p-2">
                <div className="px-3 py-1.5 text-xs font-semibold text-white/30 uppercase tracking-wider">
                  Top Hit
                </div>
                {filteredResults.length === 0 ? (
                  <div className="px-3 py-4 text-white/50 text-center">No results found for "{query}"</div>
                ) : (
                  filteredResults.map((res, i) => (
                    <button
                      key={res.id}
                      onClick={() => executeAction(res.id)}
                      className={`w-full flex items-center gap-3 px-3 py-3 rounded-xl transition-colors ${
                        i === 0 ? 'bg-indigo-500/20 text-white' : 'text-white/70 hover:bg-white/5 hover:text-white'
                      }`}
                    >
                      <div className={`p-2 rounded-lg ${i === 0 ? 'bg-indigo-500' : 'bg-white/10'}`}>
                        {res.icon}
                      </div>
                      <div className="flex flex-col items-start flex-1">
                        <span className="font-medium text-sm">{res.name}</span>
                        <span className="text-xs opacity-50">{res.type}</span>
                      </div>
                      {i === 0 && (
                        <span className="text-xs opacity-40 px-2 py-0.5 border border-white/10 rounded-md">
                          ↵ Enter
                        </span>
                      )}
                    </button>
                  ))
                )}
              </div>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
