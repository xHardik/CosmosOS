import React, { useState, useEffect } from 'react';
import { Battery, Wifi, Search, HelpCircle, Bell } from 'lucide-react';
import { useShellStore } from '../stores/shellStore';
import { useNotificationStore } from '../stores/notificationStore';
import { useSettingsStore } from '../stores/settingsStore';

export const TopBar: React.FC = () => {
  const [time, setTime] = useState(new Date());
  const accentColor = useSettingsStore(state => state.accentColor);
  const toggleHelp = useShellStore(state => state.toggleHelp);
  const toggleNotif = useShellStore(state => state.toggleNotif);
  const unreadCount = useNotificationStore(state => state.notifications.length);

  useEffect(() => {
    const t = setInterval(() => setTime(new Date()), 1000);
    return () => clearInterval(t);
  }, []);

  const formatTime = (date: Date) =>
    date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });

  const formatDate = (date: Date) =>
    date.toLocaleDateString([], { weekday: 'short', month: 'short', day: 'numeric' });

  const handleFullscreen = () => {
    if (!document.fullscreenElement) {
      document.documentElement.requestFullscreen().catch(console.log);
    } else {
      document.exitFullscreen().catch(console.log);
    }
  };

  return (
    <div 
      className="absolute top-0 left-0 w-full h-8 sm:h-10 backdrop-blur-3xl flex items-center justify-between z-[5000] select-none text-slate-100 border-b border-white/20 shadow-lg shadow-black/30"
      style={{ backgroundColor: `${accentColor}90` }}
    >

      {/* ── LEFT: COSMOS OS Branding ── */}
      <div className="flex items-center gap-3 pl-3 sm:pl-5 h-full">
        {/* Logo mark */}
        <div className="w-5 h-5 sm:w-6 sm:h-6 rounded-md bg-gradient-to-br from-cyan-400 to-indigo-500 flex items-center justify-center shadow-md flex-shrink-0">
          <span className="text-white font-black text-[10px] sm:text-xs leading-none">✦</span>
        </div>
        {/* Name */}
        <div className="flex items-baseline gap-2 leading-none cursor-default">
          <span className="text-white font-extrabold tracking-widest text-xs sm:text-sm drop-shadow-md">COSMOS</span>
          <span className="text-cyan-300/80 text-[9px] font-bold tracking-[0.2em] uppercase hidden md:inline-block">Operating System</span>
        </div>

        {/* Divider */}
        <div className="w-px h-3.5 bg-white/20 mx-1.5 sm:mx-3 hidden sm:block" />

        {/* Date — hidden on small screens */}
        <span className="text-white/70 text-[10px] sm:text-[11px] font-medium hidden sm:block cursor-default tracking-wide">{formatDate(time)}</span>
      </div>

      {/* ── RIGHT: System Tray ── */}
      <div className="flex items-center gap-0.5 sm:gap-1 h-full pr-2 sm:pr-4">
        
        <div className="relative group flex items-center h-full">
          <button
            onClick={toggleHelp}
            className="flex items-center justify-center w-6 h-6 sm:w-7 sm:h-7 rounded hover:bg-white/10 text-white/70 hover:text-white transition-colors"
          >
            <HelpCircle size={13} />
          </button>
          <div className="absolute top-10 right-0 opacity-0 group-hover:opacity-100 transition-opacity bg-slate-800/90 backdrop-blur-md text-white text-[10px] px-2 py-1 rounded border border-white/10 whitespace-nowrap shadow-xl pointer-events-none">
            Help & Shortcuts
          </div>
        </div>

        <div className="relative group flex items-center h-full">
          <button
            onClick={toggleNotif}
            className="flex items-center justify-center w-6 h-6 sm:w-7 sm:h-7 rounded hover:bg-white/10 text-white/70 hover:text-white transition-colors relative mr-0.5"
          >
            <Bell size={13} />
            {unreadCount > 0 && (
              <span className="absolute top-1 right-1 w-1.5 h-1.5 bg-red-500 rounded-full shadow-[0_0_4px_rgba(239,68,68,0.8)]" />
            )}
          </button>
          <div className="absolute top-10 right-0 opacity-0 group-hover:opacity-100 transition-opacity bg-slate-800/90 backdrop-blur-md text-white text-[10px] px-2 py-1 rounded border border-white/10 whitespace-nowrap shadow-xl pointer-events-none">
            Notifications
          </div>
        </div>

        <div className="relative group flex items-center h-full">
          <button
            onClick={() => window.dispatchEvent(new KeyboardEvent('keydown', { key: 'k', ctrlKey: true }))}
            className="flex items-center justify-center w-6 h-6 sm:w-7 sm:h-7 rounded hover:bg-white/10 text-white/70 hover:text-white transition-colors"
          >
            <Search size={13} />
          </button>
          <div className="absolute top-10 right-0 opacity-0 group-hover:opacity-100 transition-opacity bg-slate-800/90 backdrop-blur-md text-white text-[10px] px-2 py-1 rounded border border-white/10 whitespace-nowrap shadow-xl pointer-events-none">
            Global Search (Ctrl+K)
          </div>
        </div>

        <div className="relative group flex items-center h-full">
          <button
            onClick={handleFullscreen}
            className="flex items-center justify-center w-6 h-6 sm:w-7 sm:h-7 rounded hover:bg-white/10 text-white/70 hover:text-white transition-colors text-xs"
          >
            ⛶
          </button>
          <div className="absolute top-10 right-0 opacity-0 group-hover:opacity-100 transition-opacity bg-slate-800/90 backdrop-blur-md text-white text-[10px] px-2 py-1 rounded border border-white/10 whitespace-nowrap shadow-xl pointer-events-none">
            Toggle Fullscreen
          </div>
        </div>

        <div className="flex items-center gap-1.5 px-2 h-full hover:bg-white/10 cursor-pointer rounded transition-colors ml-1">
          <Battery size={13} className="text-emerald-400 drop-shadow-[0_0_2px_rgba(52,211,153,0.5)]" />
          <span className="hidden sm:inline text-[10px] font-semibold text-white/90">100%</span>
        </div>

        <div className="px-2 h-full flex items-center hover:bg-white/10 cursor-pointer rounded transition-colors">
          <Wifi size={13} className="text-white drop-shadow-[0_0_2px_rgba(255,255,255,0.5)]" />
        </div>

        <div className="px-3 h-full flex items-center gap-2 hover:bg-white/10 cursor-pointer rounded transition-colors">
          <span className="text-[11px] font-bold text-white tracking-wide">{formatTime(time)}</span>
        </div>
      </div>
    </div>
  );
};
