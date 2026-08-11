import React from 'react';
import { useAppStore } from '../stores/appStore';
import { useWindowStore } from '../stores/windowStore';
import { useSettingsStore } from '../stores/settingsStore';
import { GlassPanel } from '../components/GlassPanel';
import { Folder, Globe, FileText, Music, Image as ImageIcon, Settings, Terminal, LayoutGrid, Calculator, Bot } from 'lucide-react';
import { motion } from 'framer-motion';

export const Dock: React.FC = () => {
  const apps = useAppStore(state => state.installedApps);
  const windows = useWindowStore(state => state.windows);
  const openApp = useWindowStore(state => state.openApp);
  const bringToFront = useWindowStore(state => state.bringToFront);
  const dockAutohide = useSettingsStore(s => s.dockAutohide);
  const reducedMotion = useSettingsStore(s => s.reducedMotion);
  const [isHovered, setIsHovered] = React.useState(false);

  const getIcon = (iconName: string) => {
    switch (iconName) {
      case 'bot':        return <Bot size={24} className="text-white" />;
      case 'folder':     return <Folder size={24} className="text-white" />;
      case 'globe':      return <Globe size={24} className="text-white" />;
      case 'file-text':  return <FileText size={24} className="text-white" />;
      case 'calculator': return <Calculator size={24} className="text-white" />;
      case 'music':      return <Music size={24} className="text-white" />;
      case 'image':      return <ImageIcon size={24} className="text-white" />;
      case 'settings':   return <Settings size={24} className="text-white" />;
      case 'terminal':   return <Terminal size={24} className="text-white" />;
      default:           return <LayoutGrid size={24} className="text-white" />;
    }
  };

  const handleAppClick = (appId: string) => {
    const existingWindow = windows.find(w => w.app === appId);
    if (existingWindow) {
      bringToFront(existingWindow.id);
    } else {
      openApp(appId);
    }
  };

  const isHidden = dockAutohide && !isHovered;

  return (
    <>
      {dockAutohide && (
        <div 
          className="absolute z-[4999] max-md:left-0 max-md:top-0 max-md:bottom-0 max-md:w-4 md:bottom-0 md:left-0 md:right-0 md:h-4"
          onMouseEnter={() => setIsHovered(true)}
        />
      )}
      <div 
        className={`absolute z-[5000] bottom-2 left-1/2 -translate-x-1/2 md:bottom-4 md:left-1/2 md:-translate-x-1/2 flex md:flex-row max-md:left-2 max-md:top-1/2 max-md:-translate-y-1/2 max-md:bottom-auto w-max transition-transform duration-500 ease-[cubic-bezier(0.2,0.8,0.2,1)] ${isHidden ? 'md:translate-y-[150%] max-md:-translate-x-[150%]' : 'md:translate-y-0 max-md:translate-x-0'}`}
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
      >
        <GlassPanel className="md:h-16 md:px-3 md:py-0 h-auto py-3 px-2 flex md:flex-row flex-col items-center justify-center gap-3 rounded-2xl border border-white/10 shadow-[0_8px_32px_rgba(0,0,0,0.5)] bg-slate-900/60 max-h-[80vh]">
        {apps.map(app => {
          const isOpen = windows.some(w => w.app === app.id);
          
          return (
            <div key={app.id} className="relative group flex flex-col items-center flex-shrink-0">
              <motion.button
                whileHover={reducedMotion ? {} : { scale: 1.15, y: -5 }}
                whileTap={reducedMotion ? {} : { scale: 0.95 }}
                onClick={() => handleAppClick(app.id)}
                className={`w-10 h-10 sm:w-12 sm:h-12 flex items-center justify-center rounded-xl shadow-lg transition-all hover:shadow-xl focus:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-slate-900 ${app.color}`}
              >
                {getIcon(app.icon)}
              </motion.button>
              
              {/* Running Indicator */}
              {isOpen && (
                <div className="absolute -bottom-2 w-1 h-1 bg-white/70 rounded-full" />
              )}
              
              {/* Tooltip */}
              <div className="absolute max-md:left-[3.25rem] max-md:top-1/2 max-md:-translate-y-1/2 md:-top-10 md:left-1/2 md:-translate-x-1/2 opacity-0 group-hover:opacity-100 transition-opacity bg-slate-800/90 backdrop-blur-md text-white text-xs px-2 py-1 rounded-md border border-white/10 whitespace-nowrap shadow-xl pointer-events-none z-50">
                {app.name}
              </div>
            </div>
          );
        })}
      </GlassPanel>
      </div>
    </>
  );
};
