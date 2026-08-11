import React from 'react';
import { motion } from 'framer-motion';
import { Folder, Globe, Calculator, Music, Terminal, Settings, Image } from 'lucide-react';
import { useWindowStore } from '../../stores/windowStore';

const ACTIONS = [
  { id: 'files',      label: 'Files',       icon: Folder,     color: 'bg-yellow-500' },
  { id: 'web',        label: 'Browser',     icon: Globe,      color: 'bg-blue-500' },
  { id: 'calculator', label: 'Calc',        icon: Calculator, color: 'bg-green-500' },
  { id: 'music',      label: 'Music',       icon: Music,      color: 'bg-purple-500' },
  { id: 'terminal',   label: 'Terminal',    icon: Terminal,   color: 'bg-zinc-700' },
  { id: 'settings',   label: 'Settings',   icon: Settings,   color: 'bg-slate-500' },
  { id: 'images',     label: 'Gallery',    icon: Image,      color: 'bg-emerald-500' },
];

export const QuickActionsWidget: React.FC<{ dragConstraints?: React.RefObject<HTMLElement> }> = ({ dragConstraints }) => {
  const openApp = useWindowStore(s => s.openApp);

  return (
    <motion.div
      drag
      dragMomentum={false}
      dragConstraints={dragConstraints}
      className="rounded-2xl bg-black/45 backdrop-blur-xl border border-white/10 shadow-2xl select-none p-2.5 cursor-grab active:cursor-grabbing"
    >
      <p className="text-[9px] text-white/30 uppercase tracking-widest font-bold px-1 mb-2">Quick Launch</p>
      <div className="flex gap-2 flex-wrap">
        {ACTIONS.map(a => {
          const Icon = a.icon;
          return (
            <button
              key={a.id}
              onClick={() => openApp(a.id)}
              className="flex flex-col items-center gap-1 group"
            >
              <div className={`w-10 h-10 rounded-xl ${a.color} flex items-center justify-center shadow-lg group-hover:scale-110 group-active:scale-95 transition-transform`}>
                <Icon size={18} className="text-white" />
              </div>
              <span className="text-[9px] text-white/50 group-hover:text-white/80 transition-colors">{a.label}</span>
            </button>
          );
        })}
      </div>
    </motion.div>
  );
};
