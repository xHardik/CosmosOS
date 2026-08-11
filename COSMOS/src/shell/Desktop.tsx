import React, { useRef } from 'react';
import { useSettingsStore } from '../stores/settingsStore';
import { useContextMenuStore } from '../stores/contextMenuStore';
import { useWindowStore } from '../stores/windowStore';
import { TopBar } from './TopBar';
import { Dock } from './Dock';
import { WindowManager } from './WindowManager';
import { CalendarWidget } from '../components/CalendarWidget';
import { DesktopMusicWidget } from '../components/DesktopMusicWidget';
import { WeatherWidget } from '../components/widgets/WeatherWidget';
import { ClockWidget } from '../components/widgets/ClockWidget';
import { NotesWidget } from '../components/widgets/NotesWidget';
import { useMusicStore, TRACKS } from '../stores/musicStore';

export const Desktop: React.FC = () => {
  const wallpaper = useSettingsStore(state => state.wallpaper);
  const accentColor = useSettingsStore(state => state.accentColor);
  const desktopRef = useRef<HTMLDivElement>(null);
  const openMenu = useContextMenuStore(state => state.openMenu);
  const openApp = useWindowStore(state => state.openApp);
  const playing = useMusicStore(state => state.playing);
  const trackIndex = useMusicStore(state => state.trackIndex);
  const userTracks = useMusicStore(state => state.userTracks);
  const showWidgets = useSettingsStore(state => state.showWidgets);
  const reducedMotion = useSettingsStore(state => state.reducedMotion);

  const currentTrack = [...TRACKS, ...userTracks][trackIndex];
  const ambientColor = playing ? (currentTrack?.color || accentColor) : accentColor;

  const handleContextMenu = (e: React.MouseEvent) => {
    e.preventDefault();
    openMenu(e.clientX, e.clientY, [
      { id: '1', label: 'Change Wallpaper', icon: 'Image', action: () => openApp('settings') },
      { id: '2', label: 'Terminal', icon: 'Terminal', action: () => openApp('terminal') },
      { id: '3', label: 'File Explorer', icon: 'Folder', action: () => openApp('files') },
      { id: 'div1', label: '-', divider: true },
      { id: '4', label: 'About Cosmos OS', icon: 'Info', action: () => openApp('settings') },
    ]);
  };

  return (
    <div
      ref={desktopRef}
      onContextMenu={handleContextMenu}
      className="relative w-full h-[100dvh] overflow-hidden bg-cover bg-center transition-all duration-700"
      style={{ backgroundImage: `url(${wallpaper})`, backgroundColor: '#0a0a1a' }}
    >
      {/* Dynamic Music Visualizer Background */}
      <div 
        className={`absolute inset-0 pointer-events-none transition-opacity duration-1000 mix-blend-color-dodge ${playing ? `opacity-40 ${reducedMotion ? '' : 'animate-pulse'}` : 'opacity-0'}`}
        style={{
          background: `radial-gradient(circle at 30% 50%, ${ambientColor} 0%, transparent 60%)`,
        }}
      />

      <TopBar />

      {/* Widget Layer */}
      {showWidgets && (
        <div className="absolute inset-0 z-[10] pointer-events-none">
          
          {/* MOBILE WIDGETS (All 5 on Right) */}
          <div className="absolute inset-0 pointer-events-none md:hidden overflow-visible z-[5]">
            <div className="absolute right-2 top-8 flex flex-col gap-4 items-end pointer-events-none max-md:scale-[0.75] max-md:origin-top-right">
              <div className="pointer-events-auto"><DesktopMusicWidget dragConstraints={desktopRef} /></div>
              <div className="pointer-events-auto"><ClockWidget dragConstraints={desktopRef} /></div>
              <div className="pointer-events-auto"><CalendarWidget dragConstraints={desktopRef} /></div>
              <div className="pointer-events-auto"><WeatherWidget dragConstraints={desktopRef} /></div>
              <div className="pointer-events-auto"><NotesWidget dragConstraints={desktopRef} /></div>
            </div>
          </div>

          {/* DESKTOP LEFT WIDGETS */}
          <div className="absolute left-4 top-14 pointer-events-auto hidden md:flex flex-col gap-4 z-[5]">
            <DesktopMusicWidget dragConstraints={desktopRef} />
            <ClockWidget dragConstraints={desktopRef} />
          </div>

          {/* DESKTOP RIGHT WIDGETS */}
          <div className="absolute right-4 top-14 pointer-events-auto hidden md:flex flex-col gap-4 items-end z-[5]">
            <CalendarWidget dragConstraints={desktopRef} />
            <WeatherWidget dragConstraints={desktopRef} />
            <NotesWidget dragConstraints={desktopRef} />
          </div>
        </div>
      )}

      {/* Window Manager & Dock */}
      <WindowManager />
      <Dock />
    </div>
  );
};
