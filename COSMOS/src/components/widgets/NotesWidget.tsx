import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { FileText, Plus } from 'lucide-react';

const STORAGE_KEY = 'cosmos-notes';

interface Note { id: string; title: string; body: string; updatedAt: number; }

const loadNotes = (): Note[] => {
  try { return JSON.parse(localStorage.getItem(STORAGE_KEY) ?? '[]'); }
  catch { return []; }
};

export const NotesWidget: React.FC<{ dragConstraints?: React.RefObject<HTMLElement> }> = ({ dragConstraints }) => {
  const [notes] = useState<Note[]>(() => loadNotes());
  const latest = notes[0];

  return (
    <motion.div
      drag
      dragMomentum={false}
      dragConstraints={dragConstraints}
      className="w-48 rounded-2xl overflow-hidden bg-yellow-400/90 backdrop-blur-xl shadow-2xl shadow-yellow-900/30 select-none cursor-grab active:cursor-grabbing"
    >
      {/* Header */}
      <div className="bg-yellow-500/50 px-3 py-2 flex items-center justify-between">
        <div className="flex items-center gap-1.5">
          <FileText size={13} className="text-yellow-900/70" />
          <span className="text-yellow-900 font-bold text-xs">Quick Notes</span>
        </div>
        <span className="text-yellow-700 text-[10px]">{notes.length} note{notes.length !== 1 ? 's' : ''}</span>
      </div>

      {/* Content */}
      <div className="p-3">
        {latest ? (
          <>
            <p className="text-yellow-900 font-semibold text-sm truncate">{latest.title || 'Untitled'}</p>
            <p className="text-yellow-800/70 text-xs mt-1 line-clamp-3 leading-relaxed">
              {latest.body || 'No content'}
            </p>
          </>
        ) : (
          <div className="flex flex-col items-center py-4 gap-2 text-yellow-800/50">
            <Plus size={20} />
            <p className="text-xs text-center">Open Notes app to create your first note</p>
          </div>
        )}
      </div>
    </motion.div>
  );
};
