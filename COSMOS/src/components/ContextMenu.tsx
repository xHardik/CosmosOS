import React, { useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useContextMenuStore } from '../stores/contextMenuStore';
import * as Icons from 'lucide-react';

export const ContextMenu: React.FC = () => {
  const { isOpen, x, y, items, closeMenu } = useContextMenuStore();
  const menuRef = useRef<HTMLDivElement>(null);

  // Close when clicking outside or pressing Escape
  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(e.target as Node)) {
        closeMenu();
      }
    };
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') closeMenu();
    };

    if (isOpen) {
      document.addEventListener('mousedown', handleClickOutside);
      document.addEventListener('keydown', handleKeyDown);
    }
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, closeMenu]);

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          ref={menuRef}
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.95 }}
          transition={{ duration: 0.1 }}
          className="fixed z-[9999] w-56 bg-slate-800/90 backdrop-blur-xl border border-white/10 shadow-2xl rounded-xl py-1 overflow-hidden select-none"
          style={{ top: y, left: x }}
          onContextMenu={(e) => { e.preventDefault(); e.stopPropagation(); }}
        >
          {items.map((item, idx) => {
            if (item.divider) {
              return <div key={`div-${idx}`} className="h-px bg-white/10 my-1 mx-2" />;
            }
            
            // @ts-ignore - dynamic icon loading
            const IconComponent = item.icon ? Icons[item.icon] : null;

            return (
              <button
                key={item.id}
                onClick={() => {
                  item.action?.();
                  closeMenu();
                }}
                className="w-full text-left flex items-center gap-2 px-3 py-1.5 text-sm text-slate-200 hover:bg-indigo-500 hover:text-white transition-colors"
              >
                {IconComponent && <IconComponent size={14} className="opacity-70" />}
                <span className="flex-1">{item.label}</span>
              </button>
            );
          })}
        </motion.div>
      )}
    </AnimatePresence>
  );
};
