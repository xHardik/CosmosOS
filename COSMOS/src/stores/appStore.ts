import { create } from 'zustand';

interface AppDefinition {
  id: string;
  name: string;
  icon: string;
  color: string;
}

interface AppStore {
  installedApps: AppDefinition[];
}

export const useAppStore = create<AppStore>(() => ({
  installedApps: [
    { id: 'chat',       name: 'Cosmos AI',  icon: 'bot',      color: 'bg-indigo-600' },
    { id: 'files',      name: 'Files',      icon: 'folder',   color: 'bg-yellow-500' },
    { id: 'web',        name: 'Browser',    icon: 'globe',    color: 'bg-blue-500' },
    { id: 'text',       name: 'Notes',      icon: 'file-text',color: 'bg-orange-400' },
    { id: 'calculator', name: 'Calculator', icon: 'calculator',color: 'bg-green-600' },
    { id: 'music',      name: 'Music',      icon: 'music',    color: 'bg-purple-500' },
    { id: 'images',     name: 'Gallery',    icon: 'image',    color: 'bg-emerald-500' },
    { id: 'settings',   name: 'Settings',   icon: 'settings', color: 'bg-slate-500' },
    { id: 'terminal',   name: 'Terminal',   icon: 'terminal', color: 'bg-zinc-800' },
  ],
}));
