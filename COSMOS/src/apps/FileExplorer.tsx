import React, { useState, useCallback } from 'react';
import { ChevronRight, ChevronLeft, Folder, FileText, Image, Music, Home } from 'lucide-react';
import { useWindowStore } from '../stores/windowStore';

// ── Mock filesystem ────────────────────────────────────────────────────────────
type FSItem = {
  name: string;
  type: 'folder' | 'file';
  icon?: string;
  children?: FSItem[];
  modified?: string;
  size?: string;
};

const FILESYSTEM: Record<string, FSItem[]> = {
  '/': [
    { name: 'Desktop', type: 'folder', children: [] },
    {
      name: 'Documents',
      type: 'folder',
      children: [
        { name: 'Projects', type: 'folder', children: [
          { name: 'CosmosOS', type: 'folder', children: [] },
          { name: 'Portfolio', type: 'folder', children: [] },
        ]},
        { name: 'Resume.pdf',  type: 'file', size: '128 KB', modified: 'Today' },
        { name: 'Notes.txt',   type: 'file', size: '4 KB',   modified: 'Yesterday' },
      ],
    },
    {
      name: 'Downloads',
      type: 'folder',
      children: [
        { name: 'setup.exe',       type: 'file', size: '54 MB', modified: '3 days ago' },
        { name: 'wallpaper.jpg',   type: 'file', size: '2.1 MB', modified: '1 week ago' },
      ],
    },
    {
      name: 'Pictures',
      type: 'folder',
      children: [
        { name: 'Screenshots',  type: 'folder', children: [] },
        { name: 'Wallpapers',   type: 'folder', children: [] },
        { name: 'photo-1.jpg',  type: 'file', size: '3.4 MB', modified: 'Aug 10' },
      ],
    },
    {
      name: 'Music',
      type: 'folder',
      children: [
        { name: 'Lofi Beats',    type: 'folder', children: [] },
        { name: 'playlist.m3u',  type: 'file', size: '2 KB', modified: 'Aug 9' },
      ],
    },
  ],
};

// Resolve a path like ['Documents', 'Projects'] → FSItem[]
const resolvePath = (segments: string[]): FSItem[] => {
  let items: FSItem[] = FILESYSTEM['/'];
  for (const seg of segments) {
    const folder = items.find((i) => i.name === seg && i.type === 'folder');
    if (!folder || !folder.children) return [];
    items = folder.children;
  }
  return items;
};

const getFileIcon = (item: FSItem) => {
  if (item.type === 'folder') return <Folder size={32} className="text-yellow-400" />;
  const name = item.name.toLowerCase();
  if (name.endsWith('.jpg') || name.endsWith('.png') || name.endsWith('.jpeg'))
    return <Image size={32} className="text-blue-400" />;
  if (name.endsWith('.mp3') || name.endsWith('.m3u'))
    return <Music size={32} className="text-purple-400" />;
  return <FileText size={32} className="text-slate-400" />;
};

// ── Component ──────────────────────────────────────────────────────────────────
export const FileExplorer: React.FC = () => {
  const [pathSegments, setPathSegments] = useState<string[]>([]);
  const [history, setHistory] = useState<string[][]>([[]]);
  const [historyIndex, setHistoryIndex] = useState(0);
  const openApp = useWindowStore(state => state.openApp);

  const currentItems = resolvePath(pathSegments);

  const navigate = useCallback(
    (newPath: string[]) => {
      const trimmed = history.slice(0, historyIndex + 1);
      const newHistory = [...trimmed, newPath];
      setHistory(newHistory);
      setHistoryIndex(newHistory.length - 1);
      setPathSegments(newPath);
    },
    [history, historyIndex]
  );

  const goBack = () => {
    if (historyIndex > 0) {
      const prev = history[historyIndex - 1];
      setHistoryIndex(historyIndex - 1);
      setPathSegments(prev);
    }
  };

  const goForward = () => {
    if (historyIndex < history.length - 1) {
      const next = history[historyIndex + 1];
      setHistoryIndex(historyIndex + 1);
      setPathSegments(next);
    }
  };

  const handleItemDoubleClick = (item: FSItem) => {
    if (item.type === 'folder') {
      navigate([...pathSegments, item.name]);
    } else {
      if (item.name === 'Notes.txt') openApp('text');
      else if (item.name.endsWith('.pdf')) openApp('web');
      else if (item.name.endsWith('.jpg') || item.name.endsWith('.png')) openApp('images');
      else if (item.name.endsWith('.mp3') || item.name.endsWith('.m3u')) openApp('music');
      else openApp('text');
    }
  };

  const handleBreadcrumb = (index: number) => {
    navigate(pathSegments.slice(0, index));
  };

  const sidebarLocations = [
    { label: 'Home', path: [], icon: Home },
    { label: 'Documents', path: ['Documents'], icon: Folder },
    { label: 'Downloads', path: ['Downloads'], icon: Folder },
    { label: 'Pictures', path: ['Pictures'], icon: Image },
    { label: 'Music', path: ['Music'], icon: Music },
  ];

  return (
    <div className="flex-1 flex flex-col bg-[#1e1e2e] text-slate-200 overflow-hidden">
      {/* Toolbar */}
      <div className="h-10 bg-[#16161e] border-b border-white/10 flex items-center px-3 gap-2 flex-shrink-0">
        <button
          onClick={goBack}
          disabled={historyIndex === 0}
          className="p-1.5 rounded hover:bg-white/10 disabled:opacity-30 disabled:cursor-not-allowed transition-colors"
        >
          <ChevronLeft size={16} />
        </button>
        <button
          onClick={goForward}
          disabled={historyIndex >= history.length - 1}
          className="p-1.5 rounded hover:bg-white/10 disabled:opacity-30 disabled:cursor-not-allowed transition-colors"
        >
          <ChevronRight size={16} />
        </button>

        {/* Breadcrumb */}
        <div className="flex items-center gap-1 text-sm ml-2 flex-1 overflow-x-auto">
          <button
            onClick={() => handleBreadcrumb(0)}
            className="text-slate-400 hover:text-white transition-colors whitespace-nowrap"
          >
            Home
          </button>
          {pathSegments.map((seg, i) => (
            <React.Fragment key={i}>
              <ChevronRight size={14} className="text-slate-600 flex-shrink-0" />
              <button
                onClick={() => handleBreadcrumb(i + 1)}
                className={`hover:text-white transition-colors whitespace-nowrap ${
                  i === pathSegments.length - 1 ? 'text-white font-medium' : 'text-slate-400'
                }`}
              >
                {seg}
              </button>
            </React.Fragment>
          ))}
        </div>
      </div>

      <div className="flex flex-1 overflow-hidden">
        {/* Sidebar */}
        <div className="w-44 bg-[#16161e] border-r border-white/10 p-3 flex flex-col gap-1 overflow-y-auto flex-shrink-0">
          <p className="text-[10px] text-slate-500 uppercase font-bold tracking-widest px-2 mb-1">Locations</p>
          {sidebarLocations.map((loc) => {
            const Icon = loc.icon;
            const isActive = JSON.stringify(pathSegments) === JSON.stringify(loc.path);
            return (
              <button
                key={loc.label}
                onClick={() => navigate(loc.path)}
                className={`flex items-center gap-2.5 px-2 py-1.5 rounded-lg text-sm cursor-pointer transition-colors w-full text-left ${
                  isActive ? 'bg-blue-600 text-white' : 'hover:bg-white/10 text-slate-300'
                }`}
              >
                <Icon size={15} />
                {loc.label}
              </button>
            );
          })}
        </div>

        {/* Content Grid */}
        <div className="flex-1 p-5 overflow-y-auto">
          {currentItems.length === 0 ? (
            <div className="h-full flex items-center justify-center text-slate-500 flex-col gap-3">
              <Folder size={48} className="opacity-30" />
              <p className="text-sm">This folder is empty</p>
            </div>
          ) : (
            <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-5 gap-4">
              {currentItems.map((item) => (
                <button
                  key={item.name}
                  onDoubleClick={() => handleItemDoubleClick(item)}
                  className="flex flex-col items-center gap-2 p-3 rounded-xl hover:bg-white/10 transition-all group cursor-pointer text-center"
                >
                  {getFileIcon(item)}
                  <span className="text-xs text-slate-300 group-hover:text-white break-all leading-tight">
                    {item.name}
                  </span>
                  {item.size && (
                    <span className="text-[10px] text-slate-500">{item.size}</span>
                  )}
                </button>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
