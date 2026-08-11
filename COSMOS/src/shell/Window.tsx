import { useState, useEffect, Suspense, lazy } from 'react';
import { useWindowStore } from '../stores/windowStore';
import { useAppStore } from '../stores/appStore';
import { useSettingsStore, WALLPAPERS } from '../stores/settingsStore';
import { GlassPanel } from '../components/GlassPanel';
import { Monitor, Palette, Wifi, Info, User, Settings } from 'lucide-react';

// ── Lazy App imports ──────────────────────────────────────────────────────────
const FileExplorer = lazy(() => import('../apps/FileExplorer').then(m => ({ default: m.FileExplorer })));
const Notes        = lazy(() => import('../apps/Notes').then(m => ({ default: m.Notes })));
const Calculator   = lazy(() => import('../apps/Calculator').then(m => ({ default: m.Calculator })));
const Browser      = lazy(() => import('../apps/Browser').then(m => ({ default: m.Browser })));
const Terminal     = lazy(() => import('../apps/Terminal').then(m => ({ default: m.Terminal })));
const MusicApp     = lazy(() => import('../apps/MusicApp').then(m => ({ default: m.MusicApp })));
const Gallery      = lazy(() => import('../apps/Gallery').then(m => ({ default: m.Gallery })));
const AIChat       = lazy(() => import('../apps/AIChat').then(m => ({ default: m.AIChat })));

// ── Window Shell ───────────────────────────────────────────────────────────────
interface WindowProps { id: string; }

export const Window: React.FC<WindowProps> = ({ id }) => {
  const windowState = useWindowStore(state => state.windows.find(w => w.id === id));
  const { bringToFront, closeWindow, minimizeWindow, maximizeWindow, updatePosition } = useWindowStore();
  const apps = useAppStore(state => state.installedApps);
  const reducedMotion = useSettingsStore(state => state.reducedMotion);

  const [isMobile, setIsMobile] = useState(false);
  
  useEffect(() => {
    const checkMobile = () => setIsMobile(window.innerWidth < 640);
    checkMobile();
    window.addEventListener('resize', checkMobile);
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  if (!windowState) return null;
  if (windowState.state === 'minimized') return null;

  const app = apps.find(a => a.id === windowState.app);
  const isMaximized = windowState.state === 'maximized';

  // On mobile, keep it floating but constrain size to screen bounds
  const actualWidth = isMaximized ? '100%' : (isMobile ? Math.min(windowState.size.width, window.innerWidth * 0.85) : windowState.size.width);
  const actualHeight = isMaximized ? 'calc(100dvh - 44px)' : (isMobile ? Math.min(windowState.size.height, window.innerHeight * 0.65) : windowState.size.height);

  return (
    <GlassPanel
      drag={!isMaximized}
      dragMomentum={false}
      dragElastic={0}
      onDragEnd={(_e: unknown, info: { offset: { x: number; y: number } }) => {
        if (!isMaximized) {
          updatePosition(id, {
            x: windowState.position.x + info.offset.x,
            y: windowState.position.y + info.offset.y,
          });
        }
      }}
      initial={{ opacity: 0, scale: 0.94 }}
      animate={{
        opacity: 1,
        scale: 1,
        x: isMaximized ? 0 : windowState.position.x,
        y: isMaximized ? 44 : windowState.position.y,
        width: actualWidth,
        height: actualHeight,
      }}
      transition={{ type: 'spring', bounce: 0, duration: reducedMotion ? 0.01 : 0.28 }}
      onMouseDown={(e: React.MouseEvent) => { e.stopPropagation(); bringToFront(id); }}
      style={{ zIndex: windowState.zIndex }}
      className={`absolute overflow-hidden flex flex-col shadow-2xl bg-black/60 border-white/20 ${
        isMaximized ? 'rounded-none border-0' : 'rounded-xl border'
      }`}
    >
      {/* ── Title Bar ── */}
      <div
        className="h-10 flex items-center justify-between px-4 select-none border-b border-white/10 bg-white/5 flex-shrink-0 touch-none"
        style={{ cursor: isMaximized ? 'default' : 'grab' }}
        onPointerDownCapture={() => bringToFront(id)}
      >
        <span className="text-white/80 font-medium text-sm">{app?.name ?? windowState.app}</span>
        <div className="flex items-center gap-1.5">
          {/* macOS-style traffic lights */}
          <button
            onPointerUp={e => { e.stopPropagation(); minimizeWindow(id); }}
            onPointerDown={e => e.stopPropagation()}
            className="w-3 h-3 rounded-full bg-yellow-400 hover:bg-yellow-300 transition-colors"
            title="Minimize"
          />
          <button
            onPointerUp={e => { e.stopPropagation(); maximizeWindow(id); }}
            onPointerDown={e => e.stopPropagation()}
            className="w-3 h-3 rounded-full bg-green-400 hover:bg-green-300 transition-colors"
            title="Maximize"
          />
          <button
            onPointerUp={e => { e.stopPropagation(); closeWindow(id); }}
            onPointerDown={e => e.stopPropagation()}
            className="w-3 h-3 rounded-full bg-red-500 hover:bg-red-400 transition-colors"
            title="Close"
          />
        </div>
      </div>

      {/* ── Content Area ── */}
      <div className="flex-1 flex flex-col overflow-hidden min-h-0 relative">
        <Suspense fallback={
          <div className="absolute inset-0 flex items-center justify-center bg-black/50">
            <div className="w-8 h-8 rounded-full border-2 border-white/20 border-t-indigo-500 animate-spin" />
          </div>
        }>
          <AppContent appId={windowState.app} />
        </Suspense>
      </div>
    </GlassPanel>
  );
};

// ── App Content Router ─────────────────────────────────────────────────────────
const AppContent: React.FC<{ appId: string }> = ({ appId }) => {
  switch (appId) {
    case 'files':      return <FileExplorer />;
    case 'text':       return <Notes />;
    case 'calculator': return <Calculator />;
    case 'web':        return <Browser />;
    case 'chat':       return <AIChat />;
    case 'terminal':   return <Terminal />;
    case 'music':      return <MusicApp />;
    case 'images':     return <Gallery />;
    case 'settings':   return <SettingsPanel />;
    default:           return <FallbackApp name={appId} />;
  }
};

// ── Settings Panel ─────────────────────────────────────────────────────────────
const SettingsPanel: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'account' | 'wallpaper' | 'accent' | 'system' | 'preferences' | 'about'>('account');
  const wallpaper    = useSettingsStore(s => s.wallpaper);
  const setWallpaper = useSettingsStore(s => s.setWallpaper);
  const accentColor    = useSettingsStore(s => s.accentColor);
  const setAccentColor = useSettingsStore(s => s.setAccentColor);
  const theme = useSettingsStore(s => s.theme);
  const dockAutohide = useSettingsStore(s => s.dockAutohide);
  const reducedMotion = useSettingsStore(s => s.reducedMotion);
  const showWidgets = useSettingsStore(s => s.showWidgets);
  const userProfile = useSettingsStore(s => s.userProfile);
  const login = useSettingsStore(s => s.login);
  const logout = useSettingsStore(s => s.logout);
  const setTheme = useSettingsStore(s => s.setTheme);
  const setDockAutohide = useSettingsStore(s => s.setDockAutohide);
  const setReducedMotion = useSettingsStore(s => s.setReducedMotion);
  const setShowWidgets = useSettingsStore(s => s.setShowWidgets);

  const sidebarItems = [
    { id: 'account'     as const, icon: User,    label: 'Account' },
    { id: 'wallpaper'   as const, icon: Monitor, label: 'Wallpaper' },
    { id: 'accent'      as const, icon: Palette, label: 'Accent Color' },
    { id: 'system'      as const, icon: Wifi,    label: 'System' },
    { id: 'preferences' as const, icon: Settings, label: 'Preferences' },
    { id: 'about'       as const, icon: Info,    label: 'About' },
  ];

  const accentColors = [
    { label: 'Red',    value: '#ef4444' },
    { label: 'Orange', value: '#f97316' },
    { label: 'Yellow', value: '#eab308' },
    { label: 'Green',  value: '#22c55e' },
    { label: 'Emerald',value: '#10b981' },
    { label: 'Cyan',   value: '#06b6d4' },
    { label: 'Blue',   value: '#3b82f6' },
    { label: 'Indigo', value: '#6366f1' },
    { label: 'Purple', value: '#a855f7' },
    { label: 'Pink',   value: '#ec4899' },
    { label: 'Rose',   value: '#f43f5e' },
  ];

  const isLight = theme === 'light';

  return (
    <div className={`flex-1 flex overflow-hidden transition-colors duration-300 ${isLight ? 'bg-slate-50 text-slate-800' : 'bg-slate-950 text-slate-200'}`}>
      <div className={`w-44 sm:w-52 border-r p-3 flex flex-col gap-1 flex-shrink-0 transition-colors duration-300 ${isLight ? 'bg-slate-100 border-black/10' : 'bg-slate-900 border-white/10'}`}>
        <p className={`text-[10px] uppercase tracking-widest font-bold px-3 mb-2 ${isLight ? 'text-slate-500' : 'text-slate-500'}`}>Settings</p>
        {sidebarItems.map(({ id, icon: Icon, label }) => (
          <button
            key={id}
            onClick={() => setActiveTab(id)}
            className={`flex items-center gap-3 px-3 py-2 rounded-lg cursor-pointer text-sm font-medium transition-colors ${
              activeTab === id 
                ? (isLight ? 'bg-blue-500 text-white shadow' : 'bg-blue-600 text-white') 
                : (isLight ? 'hover:bg-black/5 text-slate-600' : 'hover:bg-white/10 text-slate-300')
            }`}
          >
            <Icon size={15} />{label}
          </button>
        ))}
      </div>

      <div className="flex-1 p-4 sm:p-8 overflow-y-auto">
        {activeTab === 'account' && (
          <div className="flex flex-col items-center justify-center pt-8">
            <div className={`w-24 h-24 rounded-full flex items-center justify-center shadow-lg text-white mb-4 ${userProfile.isLoggedIn ? 'bg-gradient-to-br from-indigo-500 to-purple-600' : 'bg-blue-500'}`}>
              <User size={40} />
            </div>
            <h2 className={`text-2xl font-bold mb-1 ${isLight ? 'text-slate-900' : 'text-white'}`}>{userProfile.name}</h2>
            <p className="text-slate-400 text-sm mb-6">{userProfile.isLoggedIn ? 'Cosmos Cloud Account' : 'Local Account'}</p>
            {userProfile.isLoggedIn ? (
              <button onClick={logout} className="px-6 py-2 bg-red-500/10 hover:bg-red-500/20 text-red-500 border border-red-500/20 rounded-lg shadow-sm transition-colors text-sm font-medium">
                Sign Out
              </button>
            ) : (
              <button onClick={() => {
                const name = window.prompt("Enter your name to sign in:", "Cosmonaut");
                if (name) login(name);
              }} className="px-6 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg shadow-md transition-colors text-sm font-medium">
                Sign In to Cosmos Cloud
              </button>
            )}
          </div>
        )}

        {activeTab === 'wallpaper' && (
          <div>
            <h2 className={`text-xl font-bold mb-1 ${isLight ? 'text-slate-900' : 'text-white'}`}>Wallpaper</h2>
            <p className="text-slate-400 text-sm mb-4">Choose a wallpaper for your desktop.</p>
            <div className="w-full h-28 sm:h-36 rounded-xl mb-5 bg-cover bg-center border-2 border-white/10 shadow-xl transition-all duration-500" style={{ backgroundImage: `url(${wallpaper})` }} />
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
              {WALLPAPERS.map(wp => {
                const isActive = wallpaper === wp.url;
                return (
                  <button
                    key={wp.id}
                    onClick={() => setWallpaper(wp.url)}
                    className={`relative group rounded-xl overflow-hidden aspect-video border-2 transition-all ${
                      isActive ? 'border-blue-500 shadow-lg shadow-blue-500/30 scale-[1.02]' : 'border-white/10 hover:border-white/30'
                    }`}
                  >
                    <img src={wp.url} alt={wp.label} className="w-full h-full object-cover" />
                    <div className={`absolute inset-0 flex items-end p-2 bg-gradient-to-t from-black/70 to-transparent transition-opacity ${isActive ? 'opacity-100' : 'opacity-0 group-hover:opacity-100'}`}>
                      <span className="text-white text-xs font-medium">{wp.label}</span>
                    </div>
                    {isActive && (
                      <div className="absolute top-2 right-2 w-5 h-5 bg-blue-500 rounded-full flex items-center justify-center text-white text-xs font-bold shadow">✓</div>
                    )}
                  </button>
                );
              })}
            </div>
          </div>
        )}

        {activeTab === 'accent' && (
          <div>
            <h2 className={`text-xl font-bold mb-1 ${isLight ? 'text-slate-900' : 'text-white'}`}>Accent Color</h2>
            <p className="text-slate-400 text-sm mb-6">Customize the system highlight color.</p>
            <div className="flex flex-wrap gap-5">
              {accentColors.map(c => (
                <div key={c.value} className="flex flex-col items-center gap-2">
                  <button
                    onClick={() => setAccentColor(c.value)}
                    className={`w-12 h-12 rounded-full transition-all ${accentColor === c.value ? 'ring-4 ring-white ring-offset-2 ring-offset-slate-950 scale-110' : 'hover:scale-110'}`}
                    style={{ backgroundColor: c.value }}
                  />
                  <span className="text-xs text-slate-400">{c.label}</span>
                </div>
              ))}
            </div>
          </div>
        )}

        {activeTab === 'system' && (
          <div>
            <h2 className={`text-xl font-bold mb-1 ${isLight ? 'text-slate-900' : 'text-white'}`}>System</h2>
            <p className="text-slate-400 text-sm mb-6">System information and advanced preferences.</p>
            
            <div className="space-y-3 text-sm mb-8">
              {[
                ['OS Version', 'CosmosOS v1.0'],
                ['Build', '2026.08'],
                ['Engine', 'React 18 + Vite 5'],
                ['Styling', 'Tailwind CSS v3'],
                ['Created with ❤️ by', 'Hardik'],
              ].map(([k, v]) => (
                <div key={k} className={`flex justify-between py-2 border-b ${isLight ? 'border-black/5' : 'border-white/10'}`}>
                  <span className="text-slate-400">{k}</span>
                  <span className={`font-medium ${isLight ? 'text-slate-800' : 'text-white'}`}>{v}</span>
                </div>
              ))}
            </div>
          </div>
        )}

        {activeTab === 'preferences' && (
          <div>
            <h2 className={`text-xl font-bold mb-1 ${isLight ? 'text-slate-900' : 'text-white'}`}>Preferences</h2>
            <p className="text-slate-400 text-sm mb-6">Customize OS behavior.</p>
            <div className="space-y-4">
              <label className={`flex items-center justify-between cursor-pointer p-3 rounded-xl border transition-colors ${isLight ? 'bg-white border-black/10 hover:bg-slate-50 shadow-sm' : 'bg-white/5 border-white/10 hover:bg-white/10'}`} onClick={(e) => { e.preventDefault(); setShowWidgets(!showWidgets); }}>
                <div>
                  <div className={`font-medium ${isLight ? 'text-slate-900' : 'text-white'}`}>Desktop Widgets</div>
                  <div className="text-xs text-slate-400">Show widgets like Clock, Weather, and Music on the desktop.</div>
                </div>
                <div className={`w-10 h-6 rounded-full relative shadow-inner transition-colors ${showWidgets ? 'bg-blue-500' : (isLight ? 'bg-slate-300' : 'bg-slate-700')}`}>
                  <div className={`w-4 h-4 bg-white rounded-full absolute top-1 transition-all ${showWidgets ? 'left-5' : 'left-1'}`} />
                </div>
              </label>

              <label className={`flex items-center justify-between cursor-pointer p-3 rounded-xl border transition-colors ${isLight ? 'bg-white border-black/10 hover:bg-slate-50 shadow-sm' : 'bg-white/5 border-white/10 hover:bg-white/10'}`} onClick={(e) => { e.preventDefault(); setDockAutohide(!dockAutohide); }}>
                <div>
                  <div className={`font-medium ${isLight ? 'text-slate-900' : 'text-white'}`}>Dock Autohide</div>
                  <div className="text-xs text-slate-400">Automatically hide the dock when not in use.</div>
                </div>
                <div className={`w-10 h-6 rounded-full relative shadow-inner transition-colors ${dockAutohide ? 'bg-blue-500' : (isLight ? 'bg-slate-300' : 'bg-slate-700')}`}>
                  <div className={`w-4 h-4 bg-white rounded-full absolute top-1 transition-all ${dockAutohide ? 'left-5' : 'left-1'}`} />
                </div>
              </label>

              <label className={`flex items-center justify-between cursor-pointer p-3 rounded-xl border transition-colors ${isLight ? 'bg-white border-black/10 hover:bg-slate-50 shadow-sm' : 'bg-white/5 border-white/10 hover:bg-white/10'}`} onClick={(e) => { e.preventDefault(); setReducedMotion(!reducedMotion); }}>
                <div>
                  <div className={`font-medium ${isLight ? 'text-slate-900' : 'text-white'}`}>Reduced Motion</div>
                  <div className="text-xs text-slate-400">Disable system animations for better performance.</div>
                </div>
                <div className={`w-10 h-6 rounded-full relative shadow-inner transition-colors ${reducedMotion ? 'bg-blue-500' : (isLight ? 'bg-slate-300' : 'bg-slate-700')}`}>
                  <div className={`w-4 h-4 bg-white rounded-full absolute top-1 transition-all ${reducedMotion ? 'left-5' : 'left-1'}`} />
                </div>
              </label>

              <label className={`flex items-center justify-between cursor-pointer p-3 rounded-xl border transition-colors ${isLight ? 'bg-white border-black/10 hover:bg-slate-50 shadow-sm' : 'bg-white/5 border-white/10 hover:bg-white/10'}`} onClick={(e) => { e.preventDefault(); setTheme(theme === 'dark' ? 'light' : 'dark'); }}>
                <div>
                  <div className={`font-medium ${isLight ? 'text-slate-900' : 'text-white'}`}>Dark Theme</div>
                  <div className="text-xs text-slate-400">Use a dark color scheme across the OS.</div>
                </div>
                <div className={`w-10 h-6 rounded-full relative shadow-inner transition-colors ${theme === 'dark' ? 'bg-blue-500' : (isLight ? 'bg-slate-300' : 'bg-slate-700')}`}>
                  <div className={`w-4 h-4 bg-white rounded-full absolute top-1 transition-all ${theme === 'dark' ? 'left-5' : 'left-1'}`} />
                </div>
              </label>
            </div>
          </div>
        )}

        {activeTab === 'about' && (
          <div className="flex flex-col items-center text-center pt-8">
            <div className="w-20 h-20 rounded-3xl overflow-hidden mb-4 shadow-xl shadow-blue-500/30 bg-slate-900">
              <img src="/logo.png" alt="CosmosOS" className="w-full h-full object-cover" />
            </div>
            <h2 className={`text-2xl font-bold ${isLight ? 'text-slate-900' : 'text-white'}`}>CosmosOS</h2>
            <p className="text-slate-400 mt-1">Version 1.0 · Build 2026.08</p>
            <p className="text-slate-500 mt-6 text-sm max-w-xs leading-relaxed">A modern, web-based desktop OS built with React, TypeScript, and Tailwind CSS.<br/><br/>Created with ❤️ by Hardik.</p>
          </div>
        )}
      </div>
    </div>
  );
};

// ── Fallback ───────────────────────────────────────────────────────────────────
const FallbackApp: React.FC<{ name: string }> = ({ name }) => (
  <div className="flex-1 p-6 text-white/70 flex items-center justify-center bg-white/5">
    <div className="text-center">
      <div className="w-16 h-16 bg-white/10 rounded-2xl mx-auto mb-4 flex items-center justify-center text-2xl">
        {name[0]?.toUpperCase() ?? '?'}
      </div>
      <h2 className="text-xl font-semibold text-white capitalize">{name}</h2>
      <p className="mt-2 text-sm">Coming soon...</p>
    </div>
  </div>
);
