import React, { useState, useRef, KeyboardEvent } from 'react';
import { ArrowLeft, ArrowRight, RotateCcw, Search, Globe } from 'lucide-react';

interface HistoryEntry {
  url: string;
  title: string;
}

// Removed global BUILTIN_PAGES

const toDisplayUrl = (input: string): string => {
  const trimmed = input.trim();
  if (!trimmed) return 'cosmos://home';
  if (trimmed === 'cosmos://home' || trimmed.startsWith('cosmos://')) return trimmed;
  if (trimmed.startsWith('http://') || trimmed.startsWith('https://')) return trimmed;
  // If it looks like a domain, add https
  if (/^[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}/.test(trimmed)) return `https://${trimmed}`;
  // Otherwise treat as search. (Using Bing because Google blocks iframes with X-Frame-Options)
  return `https://www.bing.com/search?q=${encodeURIComponent(trimmed)}`;
};

export const Browser: React.FC = () => {
  const [history, setHistory] = useState<HistoryEntry[]>([{ url: 'cosmos://home', title: 'New Tab' }]);
  const [historyIndex, setHistoryIndex] = useState(0);
  const [addressInput, setAddressInput] = useState('cosmos://home');
  const [loading, setLoading] = useState(false);
  const iframeRef = useRef<HTMLIFrameElement>(null);

  const current = history[historyIndex];

  const BUILTIN_PAGES: Record<string, { title: string; content: React.ReactNode }> = {
    'cosmos://home': {
      title: 'Cosmos — New Tab',
      content: (
        <div className="flex flex-col items-center justify-center h-full bg-gradient-to-br from-slate-900 to-indigo-950 text-white p-8">
          <Globe size={48} className="text-cyan-400 mb-4 opacity-70" />
          <h1 className="text-4xl font-light mb-2 tracking-wide">Cosmos</h1>
          <p className="text-slate-400 mb-8">Your gateway to the web</p>
          <form
            onSubmit={(e) => {
              e.preventDefault();
              const formData = new FormData(e.currentTarget);
              const q = formData.get('q') as string;
              if (q) navigate(q);
            }}
            className="w-full max-w-lg relative flex items-center"
          >
            <Search size={16} className="absolute left-4 text-white/50" />
            <input
              name="q"
              type="text"
              placeholder="Search the web or enter URL..."
              className="w-full bg-white/10 backdrop-blur rounded-full pl-11 pr-5 py-3 text-white text-sm border border-white/10 outline-none focus:bg-white/20 transition-colors placeholder-white/40"
              autoFocus
            />
          </form>
          <div className="mt-12 flex flex-wrap justify-center gap-4 text-center">
            {[
              { label: 'Wikipedia', url: 'https://en.wikipedia.org' },
              { label: 'GitHub', url: 'https://github.com' },
              { label: 'MDN Docs', url: 'https://developer.mozilla.org' },
            ].map((site) => (
              <button
                key={site.label}
                onClick={() => navigate(site.url)}
                className="w-32 py-4 bg-white/5 hover:bg-white/10 rounded-xl border border-white/10 text-sm text-slate-300 hover:text-white transition-all shadow-sm active:scale-95"
              >
                {site.label}
              </button>
            ))}
          </div>
        </div>
      ),
    },
  };

  const navigate = (rawInput: string) => {
    const url = toDisplayUrl(rawInput);
    const entry: HistoryEntry = { url, title: url };
    const trimmed = history.slice(0, historyIndex + 1);
    const newHistory = [...trimmed, entry];
    setHistory(newHistory);
    setHistoryIndex(newHistory.length - 1);
    setAddressInput(url);
    setLoading(true);
    setTimeout(() => setLoading(false), 800);
  };

  const goBack = () => {
    if (historyIndex > 0) {
      const prev = history[historyIndex - 1];
      setHistoryIndex(historyIndex - 1);
      setAddressInput(prev.url);
    }
  };

  const goForward = () => {
    if (historyIndex < history.length - 1) {
      const next = history[historyIndex + 1];
      setHistoryIndex(historyIndex + 1);
      setAddressInput(next.url);
    }
  };

  const handleKeyDown = (e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') navigate(addressInput);
    if (e.key === 'Escape') setAddressInput(current.url);
  };


  return (
    <div className="flex-1 flex flex-col bg-white overflow-hidden">
      {/* Toolbar */}
      <div className="h-11 bg-slate-100 border-b border-slate-200 flex items-center gap-2 px-3 flex-shrink-0">
        <button
          onClick={goBack}
          disabled={historyIndex === 0}
          className="p-1.5 rounded-md hover:bg-slate-200 disabled:opacity-30 disabled:cursor-not-allowed transition-colors"
        >
          <ArrowLeft size={15} className="text-slate-600" />
        </button>
        <button
          onClick={goForward}
          disabled={historyIndex >= history.length - 1}
          className="p-1.5 rounded-md hover:bg-slate-200 disabled:opacity-30 disabled:cursor-not-allowed transition-colors"
        >
          <ArrowRight size={15} className="text-slate-600" />
        </button>
        <button
          onClick={() => navigate(current.url)}
          className="p-1.5 rounded-md hover:bg-slate-200 transition-colors"
        >
          <RotateCcw size={15} className={`text-slate-600 ${loading ? 'animate-spin' : ''}`} />
        </button>

        {/* Address Bar */}
        <div className="flex-1 flex items-center bg-white border border-slate-300 rounded-full px-3 gap-2 h-7">
          <Search size={12} className="text-slate-400 flex-shrink-0" />
          <input
            value={addressInput}
            onChange={(e) => setAddressInput(e.target.value)}
            onKeyDown={handleKeyDown}
            onFocus={(e) => e.target.select()}
            className="flex-1 text-sm text-slate-700 outline-none bg-transparent"
            placeholder="Search or enter URL..."
          />
          {addressInput !== current.url && (
            <button onClick={() => navigate(addressInput)} className="text-blue-500 hover:text-blue-700">
              <ArrowRight size={13} />
            </button>
          )}
        </div>
      </div>

      {/* Content */}
      <div className="flex-1 overflow-hidden relative">
        {loading && (
          <div className="absolute top-0 left-0 right-0 h-1 bg-blue-500 animate-pulse z-10" />
        )}

        {current.url === 'cosmos://home' ? (
          BUILTIN_PAGES['cosmos://home'].content
        ) : (
          <iframe
            ref={iframeRef}
            key={current.url}
            src={current.url}
            className="w-full h-full border-none"
            sandbox="allow-scripts allow-same-origin allow-forms allow-popups"
            onLoad={() => setLoading(false)}
          />
        )}
      </div>
    </div>
  );
};
