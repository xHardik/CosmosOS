import { create } from 'zustand';

const WALLPAPERS = [
  {
    id: 'galaxy',
    label: 'Galaxy',
    url: 'https://images.unsplash.com/photo-1538370965046-79c0d6907d47?q=80&w=2069&auto=format&fit=crop',
  },
  {
    id: 'aurora',
    label: 'Aurora',
    url: 'https://images.unsplash.com/photo-1531366936337-7c912a4589a7?q=80&w=2070&auto=format&fit=crop',
  },
  {
    id: 'ocean',
    label: 'Deep Ocean',
    url: 'https://images.unsplash.com/photo-1518020382113-a7e8fc38eac9?q=80&w=2017&auto=format&fit=crop',
  },
  {
    id: 'mountain',
    label: 'Twilight Peak',
    url: 'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?q=80&w=2070&auto=format&fit=crop',
  },
  {
    id: 'neon',
    label: 'Neon City',
    url: 'https://images.unsplash.com/photo-1477959858617-67f85cf4f1df?q=80&w=2144&auto=format&fit=crop',
  },
  {
    id: 'abstract',
    label: 'Abstract Flow',
    url: 'https://images.unsplash.com/photo-1550684848-fac1c5b4e853?q=80&w=2070&auto=format&fit=crop',
  },
  {
    id: 'forest',
    label: 'Misty Forest',
    url: 'https://images.unsplash.com/photo-1448375240586-882707db888b?q=80&w=2070&auto=format&fit=crop',
  },
  {
    id: 'desert',
    label: 'Dune Shadows',
    url: 'https://images.unsplash.com/photo-1509316785289-025f5b846b35?q=80&w=2076&auto=format&fit=crop',
  },
  {
    id: 'space',
    label: 'Deep Space',
    url: 'https://images.unsplash.com/photo-1462331940025-496dfbfc7564?q=80&w=2022&auto=format&fit=crop',
  },
];

export { WALLPAPERS };

interface SettingsStore {
  wallpaper: string;
  accentColor: string;
  dockSize: number;
  dockAutohide: boolean;
  theme: 'dark' | 'light';
  reducedMotion: boolean;
  showWidgets: boolean;
  userProfile: { name: string, avatar: string | null, isLoggedIn: boolean };
  setWallpaper: (url: string) => void;
  setAccentColor: (color: string) => void;
  setDockAutohide: (v: boolean) => void;
  setTheme: (v: 'dark' | 'light') => void;
  setReducedMotion: (v: boolean) => void;
  setShowWidgets: (v: boolean) => void;
  login: (name: string) => void;
  logout: () => void;
}

export const useSettingsStore = create<SettingsStore>((set) => ({
  wallpaper: WALLPAPERS[0].url,
  accentColor: '#3b82f6',
  dockSize: 64,
  dockAutohide: false,
  theme: 'dark',
  reducedMotion: false,
  showWidgets: true,
  userProfile: { name: 'Guest User', avatar: null, isLoggedIn: false },
  setWallpaper: (url) => set({ wallpaper: url }),
  setAccentColor: (color) => set({ accentColor: color }),
  setDockAutohide: (v) => set({ dockAutohide: v }),
  setTheme: (v) => set({ theme: v }),
  setReducedMotion: (v) => set({ reducedMotion: v }),
  setShowWidgets: (v) => set({ showWidgets: v }),
  login: (name) => set({ userProfile: { name, avatar: null, isLoggedIn: true } }),
  logout: () => set({ userProfile: { name: 'Guest User', avatar: null, isLoggedIn: false } }),
}));
