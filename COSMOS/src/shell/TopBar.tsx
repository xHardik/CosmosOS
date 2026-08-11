import React, { useState, useEffect } from 'react';
import { Battery, Wifi, Search, HelpCircle, Bell } from 'lucide-react';
import { useShellStore } from '../stores/shellStore';
import { useNotificationStore } from '../stores/notificationStore';

export const TopBar: React.FC = () => {
  const [time, setTime] = useState(new Date());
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
    <div className="absolute top-0 left-0 w-full h-11 bg-slate-950/95 backdrop-blur-lg flex items-center justify-between z-[5000] select-none text-slate-300 border-b border-white/5">

      {/* ── LEFT: COSMOS OS Branding ── */}
      <div className="flex items-center gap-3 pl-4 h-full">
        {/* Logo mark */}
        <div className="w-7 h-7 rounded-lg bg-gradient-to-br from-cyan-500 to-indigo-600 flex items-center justify-center shadow-lg shadow-indigo-500/30 flex-shrink-0">
          <span className="text-white font-black text-sm leading-none">✦</span>
        </div>
        {/* Name */}
        <div className="flex flex-col leading-none">
          <span className="text-white font-bold tracking-widest text-sm">COSMOS</span>
          <span className="text-cyan-400 text-[9px] font-semibold tracking-[0.2em] uppercase hidden sm:inline-block">Operating System</span>
        </div>

        {/* Divider */}
        <div className="w-px h-5 bg-white/10 mx-2 hidden sm:block" />

        {/* Date — hidden on small screens */}
        <span className="text-slate-500 text-[11px] hidden sm:block">{formatDate(time)}</span>
      </div>

      {/* ── RIGHT: System Tray ── */}
      <div className="flex items-center gap-0.5 h-full pr-3">
        <button
          onClick={toggleHelp}
          title="Help & Shortcuts"
          className="hidden sm:flex items-center justify-center w-8 h-8 rounded-md hover:bg-white/8 text-slate-500 hover:text-white transition-colors text-xs"
        >
          <HelpCircle size={14} />
        </button>

        <button
          onClick={toggleNotif}
          title="Notifications"
          className="hidden sm:flex items-center justify-center w-8 h-8 rounded-md hover:bg-white/8 text-slate-500 hover:text-white transition-colors text-xs relative"
        >
          <Bell size={14} />
          {unreadCount > 0 && (
            <span className="absolute top-2 right-2 w-1.5 h-1.5 bg-red-500 rounded-full animate-pulse" />
          )}
        </button>

        <button
          onClick={() => window.dispatchEvent(new KeyboardEvent('keydown', { key: 'k', ctrlKey: true }))}
          title="Global Search (Ctrl+K)"
          className="hidden sm:flex items-center justify-center w-8 h-8 rounded-md hover:bg-white/8 text-slate-500 hover:text-white transition-colors text-xs"
        >
          <Search size={14} />
        </button>

        <button
          onClick={handleFullscreen}
          title="Toggle Fullscreen"
          className="hidden sm:flex items-center justify-center w-8 h-8 rounded-md hover:bg-white/8 text-slate-500 hover:text-white transition-colors text-xs"
        >
          ⛶
        </button>

        <div className="flex items-center gap-1.5 px-3 h-full hover:bg-white/5 cursor-pointer rounded-sm transition-colors">
          <Battery size={13} className="text-green-400" />
          <span className="hidden sm:inline text-xs">100%</span>
        </div>

        <div className="px-3 h-full flex items-center hover:bg-white/5 cursor-pointer rounded-sm transition-colors">
          <Wifi size={13} className="text-blue-400" />
        </div>

        <div className="px-4 h-full flex items-center gap-2 hover:bg-white/5 cursor-pointer rounded-sm transition-colors">
          <span className="text-xs font-semibold text-white">{formatTime(time)}</span>
        </div>
      </div>
    </div>
  );
};
