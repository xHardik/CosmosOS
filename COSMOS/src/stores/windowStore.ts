import { create } from 'zustand';

interface WindowState {
  id: string;
  app: string;
  position: { x: number; y: number };
  size: { width: number; height: number };
  zIndex: number;
  state: 'open' | 'minimized' | 'maximized';
}

interface WindowStore {
  windows: WindowState[];
  bringToFront: (id: string) => void;
  openApp: (appId: string) => void;
  closeWindow: (id: string) => void;
  minimizeWindow: (id: string) => void;
  maximizeWindow: (id: string) => void;
  restoreWindow: (id: string) => void;
  updatePosition: (id: string, pos: { x: number; y: number }) => void;
  updateSize: (id: string, size: { width: number; height: number }) => void;
}

// Default sizes per app
const APP_DEFAULTS: Record<string, { width: number; height: number }> = {
  files:      { width: 760, height: 500 },
  text:       { width: 680, height: 520 },
  calculator: { width: 340, height: 500 },
  music:      { width: 700, height: 520 },
  images:     { width: 700, height: 520 },
  settings:   { width: 760, height: 520 },
  terminal:   { width: 680, height: 440 },
  web:        { width: 860, height: 580 },
};

const DEFAULT_SIZE = { width: 680, height: 480 };

// Stagger offset so windows don't perfectly overlap
let spawnCounter = 0;
const getSpawnPosition = (width: number, height: number) => {
  const offset = (spawnCounter % 8) * 32;
  spawnCounter += 1;
  const screenW = typeof window !== 'undefined' ? window.innerWidth : 1024;
  const screenH = typeof window !== 'undefined' ? window.innerHeight : 768;
  
  // Center minus a slight offset for cascading
  const x = Math.max(0, (screenW - width) / 2) + offset - 60;
  const y = Math.max(0, (screenH - height) / 2) + offset - 60;
  return { x, y };
};

export const useWindowStore = create<WindowStore>((set) => ({
  windows: [],

  bringToFront: (id) =>
    set((state) => {
      const maxZ = Math.max(0, ...state.windows.map((w) => w.zIndex));
      return {
        windows: state.windows.map((w) =>
          w.id === id ? { ...w, zIndex: maxZ + 1 } : w
        ),
      };
    }),

  openApp: (appId) =>
    set((state) => {
      // If already open, bring to front (or restore if minimized)
      const existing = state.windows.find((w) => w.app === appId);
      if (existing) {
        const maxZ = Math.max(0, ...state.windows.map((w) => w.zIndex));
        return {
          windows: state.windows.map((w) =>
            w.id === existing.id
              ? { ...w, state: 'open', zIndex: maxZ + 1 }
              : w
          ),
        };
      }

      const size = APP_DEFAULTS[appId] ?? DEFAULT_SIZE;
      const position = getSpawnPosition(size.width, size.height);
      const maxZ = Math.max(0, ...state.windows.map((w) => w.zIndex));

      return {
        windows: [
          ...state.windows,
          {
            id: `${appId}-${Date.now()}`,
            app: appId,
            position,
            size,
            zIndex: maxZ + 1,
            state: 'open',
          },
        ],
      };
    }),

  closeWindow: (id) =>
    set((state) => ({
      windows: state.windows.filter((w) => w.id !== id),
    })),

  minimizeWindow: (id) =>
    set((state) => ({
      windows: state.windows.map((w) =>
        w.id === id ? { ...w, state: 'minimized' } : w
      ),
    })),

  maximizeWindow: (id) =>
    set((state) => ({
      windows: state.windows.map((w) =>
        w.id === id
          ? { ...w, state: w.state === 'maximized' ? 'open' : 'maximized' }
          : w
      ),
    })),

  restoreWindow: (id) =>
    set((state) => ({
      windows: state.windows.map((w) =>
        w.id === id ? { ...w, state: 'open' } : w
      ),
    })),

  updatePosition: (id, pos) =>
    set((state) => ({
      windows: state.windows.map((w) =>
        w.id === id ? { ...w, position: pos } : w
      ),
    })),

  updateSize: (id, size) =>
    set((state) => ({
      windows: state.windows.map((w) =>
        w.id === id ? { ...w, size } : w
      ),
    })),
}));
