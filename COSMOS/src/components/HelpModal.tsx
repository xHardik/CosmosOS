import React, { useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useShellStore } from '../stores/shellStore';
import { Terminal, Command, MousePointerClick, AppWindow, Bot, X } from 'lucide-react';

export const HelpModal: React.FC = () => {
  const isHelpOpen = useShellStore(state => state.isHelpOpen);
  const closeHelp = useShellStore(state => state.closeHelp);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') closeHelp();
    };
    if (isHelpOpen) {
      window.addEventListener('keydown', handleKeyDown);
    }
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isHelpOpen, closeHelp]);

  const features = [
    { icon: <Command size={18} className="text-blue-400" />, title: 'Global Search', desc: 'Press Ctrl + K to search for apps and files instantly.' },
    { icon: <MousePointerClick size={18} className="text-emerald-400" />, title: 'Context Menu', desc: 'Right-click anywhere on the desktop to change wallpaper or open apps.' },
    { icon: <AppWindow size={18} className="text-purple-400" />, title: 'Window Management', desc: 'Drag windows by their title bar. Double-click to maximize or minimize.' },
    { icon: <Bot size={18} className="text-indigo-400" />, title: 'Cosmos AI', desc: 'Click the Bot icon in the dock to chat with the built-in AI assistant.' },
    { icon: <Terminal size={18} className="text-zinc-400" />, title: 'Terminal', desc: 'Use the terminal app for a simulated command line experience.' },
  ];

  return (
    <AnimatePresence>
      {isHelpOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[99999] flex items-center justify-center p-4 bg-black/40 backdrop-blur-sm"
          onClick={closeHelp}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: -20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: -20 }}
            transition={{ type: 'spring', bounce: 0, duration: 0.2 }}
            className="w-full max-w-lg bg-slate-900/90 backdrop-blur-xl border border-white/10 shadow-2xl rounded-2xl overflow-hidden flex flex-col"
            onClick={e => e.stopPropagation()}
          >
            {/* Header */}
            <div className="flex items-center justify-between px-6 py-4 border-b border-white/10 bg-slate-800/50">
              <h2 className="text-xl font-semibold text-white">Welcome to Cosmos OS</h2>
              <button 
                onClick={closeHelp}
                className="w-8 h-8 flex items-center justify-center rounded-full bg-white/5 hover:bg-white/10 transition-colors text-slate-300 hover:text-white"
              >
                <X size={16} />
              </button>
            </div>

            {/* Content */}
            <div className="p-6 space-y-6">
              <p className="text-slate-400 text-sm leading-relaxed">
                Cosmos OS is a modern web-based desktop environment. Here are a few tips and shortcuts to help you get started:
              </p>
              
              <div className="space-y-4">
                {features.map((feat, i) => (
                  <div key={i} className="flex gap-4 items-start">
                    <div className="flex-shrink-0 w-10 h-10 rounded-xl bg-slate-800 border border-white/5 flex items-center justify-center shadow-inner">
                      {feat.icon}
                    </div>
                    <div>
                      <h3 className="text-white font-medium text-sm">{feat.title}</h3>
                      <p className="text-slate-400 text-sm mt-0.5">{feat.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            
            {/* Footer */}
            <div className="px-6 py-4 bg-slate-800/30 border-t border-white/10 text-center">
              <p className="text-xs text-slate-500 font-medium">Created with ❤️ by QuestIT</p>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
