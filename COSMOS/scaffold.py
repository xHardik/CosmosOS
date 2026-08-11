import os

files = {
    'package.json': '''{
  "name": "cosmos-os",
  "private": true,
  "version": "0.0.0",
  "type": "module",
  "scripts": {
    "dev": "vite",
    "build": "tsc && vite build",
    "lint": "eslint . --ext ts,tsx --report-unused-disable-directives --max-warnings 0",
    "preview": "vite preview"
  },
  "dependencies": {
    "framer-motion": "^11.0.0",
    "lucide-react": "^0.300.0",
    "react": "^18.2.0",
    "react-dom": "^18.2.0",
    "zustand": "^4.5.0"
  },
  "devDependencies": {
    "@types/react": "^18.2.43",
    "@types/react-dom": "^18.2.17",
    "@typescript-eslint/eslint-plugin": "^6.14.0",
    "@typescript-eslint/parser": "^6.14.0",
    "@vitejs/plugin-react": "^4.2.1",
    "autoprefixer": "^10.4.17",
    "eslint": "^8.55.0",
    "eslint-plugin-react-hooks": "^4.6.0",
    "eslint-plugin-react-refresh": "^0.4.5",
    "postcss": "^8.4.33",
    "tailwindcss": "^3.4.1",
    "typescript": "^5.2.2",
    "vite": "^5.0.8"
  }
}''',
    'vite.config.ts': '''import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
});
''',
    'tsconfig.json': '''{
  "compilerOptions": {
    "target": "ES2020",
    "useDefineForClassFields": true,
    "lib": ["ES2020", "DOM", "DOM.Iterable"],
    "module": "ESNext",
    "skipLibCheck": true,
    "moduleResolution": "bundler",
    "allowImportingTsExtensions": true,
    "resolveJsonModule": true,
    "isolatedModules": true,
    "noEmit": true,
    "jsx": "react-jsx",
    "strict": true,
    "noUnusedLocals": true,
    "noUnusedParameters": true,
    "noFallthroughCasesInSwitch": true
  },
  "include": ["src"],
  "references": [{ "path": "./tsconfig.node.json" }]
}
''',
    'tsconfig.node.json': '''{
  "compilerOptions": {
    "composite": true,
    "skipLibCheck": true,
    "module": "ESNext",
    "moduleResolution": "bundler",
    "allowSyntheticDefaultImports": true,
    "strict": true
  },
  "include": ["vite.config.ts"]
}
''',
    'tailwind.config.js': '''/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        background: 'var(--background)',
        glass: 'var(--glass)',
        'glass-border': 'var(--glass-border)',
      }
    },
  },
  plugins: [],
}
''',
    'postcss.config.js': '''export default {
  plugins: {
    tailwindcss: {},
    autoprefixer: {},
  },
}
''',
    'index.html': '''<!doctype html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>Cosmos OS</title>
  </head>
  <body>
    <div id="root"></div>
    <script type="module" src="/src/main.tsx"></script>
  </body>
</html>
''',
    'src/index.css': '''@tailwind base;
@tailwind components;
@tailwind utilities;

:root {
  --background: #000000;
  --glass: rgba(255, 255, 255, 0.05);
  --glass-border: rgba(255, 255, 255, 0.1);
}

body {
  margin: 0;
  padding: 0;
  overflow: hidden;
  background-color: var(--background);
  color: white;
  font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Helvetica, Arial, sans-serif;
}
''',
    'src/tokens.ts': '''export const tokens = {
  colors: {
    glass: 'rgba(255, 255, 255, 0.05)',
    glassBorder: 'rgba(255, 255, 255, 0.1)',
  },
  spacing: {
    padding: '16px',
    gap: '8px',
  },
  borderRadius: {
    window: '12px',
    dock: '16px',
  },
  zIndex: {
    desktop: 0,
    window: 10,
    dock: 1000,
    overlay: 2000,
  }
};
''',
    'src/main.tsx': '''import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App.tsx'
import './index.css'

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
)
''',
    'src/components/GlassPanel.tsx': '''import React from 'react';
import { motion, HTMLMotionProps } from 'framer-motion';

export interface GlassPanelProps extends HTMLMotionProps<"div"> {
  children: React.ReactNode;
  className?: string;
}

export const GlassPanel: React.FC<GlassPanelProps> = ({ children, className = '', ...props }) => {
  return (
    <motion.div
      className={ackdrop-blur-xl bg-white/5 border border-white/10 rounded-xl }
      {...props}
    >
      {children}
    </motion.div>
  );
};
''',
    'src/stores/windowStore.ts': '''import { create } from 'zustand';

interface WindowState {
  id: string;
  app: string;
  position: { x: number, y: number };
  size: { width: number, height: number };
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
  updatePosition: (id: string, pos: { x: number, y: number }) => void;
  updateSize: (id: string, size: { width: number, height: number }) => void;
}

export const useWindowStore = create<WindowStore>((set) => ({
  windows: [],
  bringToFront: (id) => set((state) => {
    const maxZ = Math.max(0, ...state.windows.map(w => w.zIndex));
    return {
      windows: state.windows.map(w => w.id === id ? { ...w, zIndex: maxZ + 1 } : w)
    };
  }),
  openApp: (appId) => set((state) => ({
    // Mock implementation for Milestone 1
    windows: [...state.windows, {
      id: ${appId}-,
      app: appId,
      position: { x: 100, y: 100 },
      size: { width: 600, height: 400 },
      zIndex: Math.max(0, ...state.windows.map(w => w.zIndex)) + 1,
      state: 'open'
    }]
  })),
  closeWindow: (id) => set((state) => ({
    windows: state.windows.filter(w => w.id !== id)
  })),
  minimizeWindow: (id) => set((state) => ({
    windows: state.windows.map(w => w.id === id ? { ...w, state: 'minimized' } : w)
  })),
  maximizeWindow: (id) => set((state) => ({
    windows: state.windows.map(w => w.id === id ? { ...w, state: 'maximized' } : w)
  })),
  updatePosition: (id, pos) => set((state) => ({
    windows: state.windows.map(w => w.id === id ? { ...w, position: pos } : w)
  })),
  updateSize: (id, size) => set((state) => ({
    windows: state.windows.map(w => w.id === id ? { ...w, size: size } : w)
  })),
}));
''',
    'src/stores/settingsStore.ts': '''import { create } from 'zustand';

interface SettingsStore {
  wallpaper: string;
  accentColor: string;
  dockSize: number;
  dockAutohide: boolean;
  theme: 'dark' | 'light';
  reducedMotion: boolean;
}

export const useSettingsStore = create<SettingsStore>(() => ({
  wallpaper: 'default.jpg',
  accentColor: '#3b82f6',
  dockSize: 64,
  dockAutohide: false,
  theme: 'dark',
  reducedMotion: false,
}));
''',
    'src/stores/appStore.ts': '''import { create } from 'zustand';

interface AppDefinition {
  id: string;
  name: string;
  icon: string;
}

interface AppStore {
  installedApps: AppDefinition[];
}

export const useAppStore = create<AppStore>(() => ({
  installedApps: [
    { id: 'settings', name: 'Settings', icon: 'settings' },
    { id: 'files', name: 'File Explorer', icon: 'folder' }
  ],
}));
''',
    'src/stores/notificationStore.ts': '''import { create } from 'zustand';

interface Notification {
  id: string;
  type: 'info' | 'success' | 'warning' | 'error';
  message: string;
}

interface NotificationStore {
  notifications: Notification[];
  push: (n: Notification) => void;
  dismiss: (id: string) => void;
}

export const useNotificationStore = create<NotificationStore>((set) => ({
  notifications: [],
  push: (n) => set((state) => ({ notifications: [...state.notifications, n] })),
  dismiss: (id) => set((state) => ({ notifications: state.notifications.filter(n => n.id !== id) }))
}));
''',
    'src/stores/widgetStore.ts': '''import { create } from 'zustand';

interface WidgetState {
  id: string;
  type: string;
  position: { x: number, y: number };
}

interface WidgetStore {
  widgets: WidgetState[];
  updatePosition: (id: string, pos: { x: number, y: number }) => void;
}

export const useWidgetStore = create<WidgetStore>((set) => ({
  widgets: [],
  updatePosition: (id, pos) => set((state) => ({
    widgets: state.widgets.map(w => w.id === id ? { ...w, position: pos } : w)
  })),
}));
''',
    'src/shell/Desktop.tsx': '''import React, { useState } from 'react';
import { useSettingsStore } from '../stores/settingsStore';

export const Desktop: React.FC = () => {
  const wallpaper = useSettingsStore(state => state.wallpaper);
  const [selectedIcon, setSelectedIcon] = useState<string | null>(null);

  const mockIcons = [
    { id: 'my-computer', name: 'My Computer' },
    { id: 'recycle-bin', name: 'Recycle Bin' }
  ];

  const handleDesktopClick = (e: React.MouseEvent) => {
    if (e.target === e.currentTarget) {
      setSelectedIcon(null);
    }
  };

  return (
    <div 
      className="relative w-screen h-screen overflow-hidden bg-cover bg-center"
      style={{ backgroundImage: url(), backgroundColor: '#1a1a2e' }}
      onClick={handleDesktopClick}
    >
      <div className="absolute inset-0 p-4 flex flex-col gap-4">
        {mockIcons.map(icon => (
          <div 
            key={icon.id}
            onClick={(e) => {
              e.stopPropagation();
              setSelectedIcon(icon.id);
            }}
            className={w-20 p-2 flex flex-col items-center justify-center gap-2 rounded-lg cursor-pointer transition-colors }
          >
            <div className="w-12 h-12 bg-white/30 rounded-md" />
            <span className="text-white text-xs text-center drop-shadow-md">{icon.name}</span>
          </div>
        ))}
      </div>
    </div>
  );
};
''',
    'src/App.tsx': '''import React from 'react';
import { Desktop } from './shell/Desktop';

function App() {
  return (
    <Desktop />
  );
}

export default App;
'''
}

import os
for path, content in files.items():
    full_path = os.path.join('.', path)
    os.makedirs(os.path.dirname(full_path), exist_ok=True)
    with open(full_path, 'w', encoding='utf-8') as f:
        f.write(content)

print("Scaffold complete.")
