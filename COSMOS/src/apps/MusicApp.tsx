import React, { useRef } from 'react';
import { Upload, Music, Trash2 } from 'lucide-react';
import { useMusicStore, TRACKS, fmtTime } from '../stores/musicStore';
import { useSettingsStore } from '../stores/settingsStore';

export const MusicApp: React.FC = () => {
  const trackIndex  = useMusicStore(s => s.trackIndex);
  const playing     = useMusicStore(s => s.playing);
  const progress    = useMusicStore(s => s.progress);
  const volume      = useMusicStore(s => s.volume);
  const shuffle     = useMusicStore(s => s.shuffle);
  const repeat      = useMusicStore(s => s.repeat);
  const userTracks  = useMusicStore(s => s.userTracks);
  const togglePlay  = useMusicStore(s => s.togglePlay);
  const seekTo      = useMusicStore(s => s.seekTo);
  const setVolume   = useMusicStore(s => s.setVolume);
  const setShuffle  = useMusicStore(s => s.setShuffle);
  const setRepeat   = useMusicStore(s => s.setRepeat);
  const nextTrack   = useMusicStore(s => s.nextTrack);
  const prevTrack   = useMusicStore(s => s.prevTrack);
  const goToTrack   = useMusicStore(s => s.goToTrack);
  const addUserTrack = useMusicStore(s => s.addUserTrack);
  const removeUserTrack = useMusicStore(s => s.removeUserTrack);
  const reducedMotion = useSettingsStore(s => s.reducedMotion);

  const allTracks   = [...TRACKS, ...userTracks];
  const track       = allTracks[trackIndex] ?? TRACKS[0];
  const fileInputRef = useRef<HTMLInputElement>(null);

  const [isDragging, setIsDragging] = React.useState(false);
  const [localProgress, setLocalProgress] = React.useState(0);

  React.useEffect(() => {
    if (!isDragging) {
      setLocalProgress(progress);
    }
  }, [progress, isDragging]);

  const handleFileUpload = (files: FileList | null) => {
    if (!files) return;
    Array.from(files).forEach(file => {
      if (!file.type.startsWith('audio/') && !file.type.startsWith('video/')) return;
      const url = URL.createObjectURL(file);
      const name = file.name.replace(/\.[^/.]+$/, '');
      addUserTrack({ title: name, artist: 'My Library', duration: 0, url, isUser: true });
    });
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    handleFileUpload(e.dataTransfer.files);
  };

  return (
    <div className="flex-1 flex bg-gradient-to-br from-indigo-950 via-slate-900 to-purple-950 overflow-hidden">
      {/* Left: Player */}
      <div className="flex-1 flex flex-col items-center justify-start pt-8 px-6 gap-5 overflow-y-auto">
        {/* Vinyl */}
        <div
          className={`w-36 h-36 rounded-full flex-shrink-0 relative flex items-center justify-center shadow-2xl ${(playing && !reducedMotion) ? 'animate-spin' : ''}`}
          style={{ animationDuration: '5s', background: 'conic-gradient(from 0deg, #0f0c29 0%, #302b63 20%, #6366f1 40%, #302b63 60%, #24243e 80%, #0f0c29 100%)' }}
        >
          <div className="absolute inset-4 rounded-full border border-white/5" />
          <div className="absolute inset-7 rounded-full border border-white/5" />
          <div className="absolute inset-0 rounded-full bg-gradient-to-br from-white/10 via-transparent to-transparent" />
          <div className="w-10 h-10 rounded-full bg-slate-950 border-2 border-white/10 z-10 flex items-center justify-center">
            <div className="w-2.5 h-2.5 rounded-full bg-indigo-400/60" />
          </div>
        </div>

        {/* Info */}
        <div className="text-center">
          <h3 className="text-white font-bold text-lg truncate max-w-xs">{track.title}</h3>
          <p className="text-white/50 text-sm mt-0.5">{track.artist}</p>
        </div>

        {/* Visualizer & Controls Row */}
        <div className="relative flex flex-col items-center gap-6 w-full max-w-xs mt-2 pt-2">
          
          {/* Visualizer Background */}
          <div className="absolute inset-0 flex items-end justify-center gap-1 opacity-20 pointer-events-none z-0">
            {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15].map((i) => {
              const randomDuration = 0.4 + (Math.random() * 0.5);
              const randomDelay = Math.random() * 0.5;
              return (
                <div
                  key={i}
                  className="flex-1 rounded-t-sm origin-bottom transition-all duration-300"
                  style={{
                    backgroundColor: track.color || '#22d3ee',
                    height: '100%',
                    transform: playing ? 'scaleY(0.8)' : 'scaleY(0.1)',
                    animation: (playing && !reducedMotion) ? `pulse-bar ${randomDuration}s ease-in-out infinite alternate ${randomDelay}s` : 'none',
                  }}
                />
              );
            })}
          </div>

          {/* Main Controls */}
          <div className="flex items-center gap-4 relative z-10">
            <button onClick={() => setShuffle(!shuffle)} className={`p-2 rounded-full transition-colors ${shuffle ? 'text-indigo-400' : 'text-white/30 hover:text-white'}`}>
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><polyline points="16 3 21 3 21 8"/><line x1="4" y1="20" x2="21" y2="3"/><polyline points="21 16 21 21 16 21"/><line x1="15" y1="15" x2="21" y2="21"/></svg>
            </button>
            <button onClick={prevTrack} className="p-2 text-white/60 hover:text-white transition-colors">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><polygon points="19 20 9 12 19 4 19 20"/><line x1="5" y1="19" x2="5" y2="5" stroke="currentColor" strokeWidth="2" fill="none"/></svg>
            </button>
            <button onClick={togglePlay}
              className={`w-14 h-14 rounded-2xl flex items-center justify-center shadow-xl hover:scale-105 active:scale-95 transition-all relative overflow-hidden ${playing ? 'shadow-cyan-500/40' : 'bg-slate-800 shadow-black/40'}`}
              style={playing ? { background: `linear-gradient(to bottom right, ${track.color || '#22d3ee'}, #1e3a8a)` } : undefined}
            >
              {(playing && !reducedMotion) && <div className="absolute inset-0 rounded-2xl border-2 border-white/30 animate-ping" style={{ animationDuration: '2s' }} />}
              {playing
                ? <div className="flex gap-1.5 z-10"><div className="w-1.5 h-5 bg-white rounded-full" /><div className="w-1.5 h-5 bg-white rounded-full" /></div>
                : <svg width="20" height="20" viewBox="0 0 24 24" fill="white" className="z-10 ml-1"><polygon points="5 3 19 12 5 21 5 3"/></svg>
              }
            </button>
            <button onClick={nextTrack} className="p-2 text-white/60 hover:text-white transition-colors">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><polygon points="5 4 15 12 5 20 5 4"/><line x1="19" y1="5" x2="19" y2="19" stroke="currentColor" strokeWidth="2" fill="none"/></svg>
            </button>
            <button onClick={() => setRepeat(!repeat)} className={`p-2 rounded-full transition-colors ${repeat ? 'text-indigo-400' : 'text-white/30 hover:text-white'}`}>
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><polyline points="17 1 21 5 17 9"/><path d="M3 11V9a4 4 0 0 1 4-4h14"/><polyline points="7 23 3 19 7 15"/><path d="M21 13v2a4 4 0 0 1-4 4H3"/></svg>
            </button>
          </div>

          {/* Progress */}
          <div className="w-full relative z-10">
            <input type="range" min={0} max={track.duration || 1} 
              value={isDragging ? localProgress : progress}
              onPointerDown={() => setIsDragging(true)}
              onPointerUp={() => { setIsDragging(false); seekTo(localProgress); }}
              onChange={e => setLocalProgress(Number(e.target.value))}
              className="w-full h-1.5 appearance-none rounded-full cursor-pointer bg-white/20 hover:h-2 transition-all"
              style={{ accentColor: track.color || '#22d3ee' }}
            />
            <div className="flex justify-between text-[10px] font-medium text-white/50 mt-1.5">
              <span>{fmtTime(isDragging ? localProgress : progress)}</span>
              <span>{track.duration ? fmtTime(track.duration) : '—'}</span>
            </div>
          </div>
        </div>



        {/* Volume */}
        <div className="flex items-center gap-3 w-full max-w-xs">
          <svg width="13" height="13" viewBox="0 0 24 24" fill="white" opacity="0.35"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/></svg>
          <input type="range" min={0} max={100} value={volume} onChange={e => setVolume(Number(e.target.value))}
            className="flex-1 h-1 appearance-none rounded-full cursor-pointer bg-white/20 accent-cyan-400"
          />
          <svg width="15" height="15" viewBox="0 0 24 24" fill="white" opacity="0.6">
            <polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/>
            <path d="M15.54 8.46a5 5 0 0 1 0 7.07" stroke="white" strokeWidth="2" fill="none"/>
          </svg>
        </div>
      </div>

      {/* Right: Playlist */}
      <div className="w-56 border-l border-white/10 flex flex-col bg-black/20 flex-shrink-0">
        {/* Upload area */}
        <div
          className="m-3 border-2 border-dashed border-white/20 rounded-xl p-3 flex flex-col items-center gap-2 cursor-pointer hover:border-indigo-400/60 hover:bg-indigo-500/5 transition-all"
          onClick={() => fileInputRef.current?.click()}
          onDragOver={e => e.preventDefault()}
          onDrop={handleDrop}
        >
          <Upload size={18} className="text-white/30" />
          <p className="text-[11px] text-white/40 text-center leading-tight">Click or drag MP3/MP4 to upload</p>
          <input ref={fileInputRef} type="file" accept="audio/*,video/*" multiple className="hidden"
            onChange={e => handleFileUpload(e.target.files)}
          />
        </div>

        {/* Playlist header */}
        <div className="px-3 pb-1">
          <p className="text-[10px] text-white/30 uppercase tracking-widest font-bold">Playlist ({allTracks.length})</p>
        </div>

        {/* Track list */}
        <div className="flex-1 overflow-y-auto flex flex-col">
          {/* Built-in */}
          <p className="text-[9px] text-white/20 uppercase px-3 pt-1 pb-0.5 tracking-widest">Built-in</p>
          {TRACKS.map((t, i) => (
            <button key={i} onClick={() => goToTrack(i)}
              className={`flex items-center gap-2 px-3 py-2 text-left transition-colors border-l-2 ${i === trackIndex ? 'bg-indigo-500/20 text-white border-indigo-400' : 'text-white/40 hover:bg-white/5 hover:text-white border-transparent'}`}
            >
              <Music size={11} className="flex-shrink-0" />
              <span className="text-xs truncate">{t.title}</span>
            </button>
          ))}

          {/* User uploads */}
          {userTracks.length > 0 && (
            <>
              <p className="text-[9px] text-white/20 uppercase px-3 pt-3 pb-0.5 tracking-widest">Your Music</p>
              {userTracks.map((t, i) => {
                const globalIdx = TRACKS.length + i;
                return (
                  <div key={i} className={`group flex items-center gap-2 px-3 py-2 transition-colors border-l-2 ${globalIdx === trackIndex ? 'bg-indigo-500/20 text-white border-indigo-400' : 'text-white/40 hover:bg-white/5 hover:text-white border-transparent'}`}>
                    <button onClick={() => goToTrack(globalIdx)} className="flex items-center gap-2 flex-1 min-w-0 text-left">
                      <Music size={11} className="flex-shrink-0" />
                      <span className="text-xs truncate">{t.title}</span>
                    </button>
                    <button onClick={() => removeUserTrack(i)} className="opacity-0 group-hover:opacity-100 text-red-400 hover:text-red-300 flex-shrink-0 transition-all">
                      <Trash2 size={11} />
                    </button>
                  </div>
                );
              })}
            </>
          )}
        </div>
      </div>
    </div>
  );
};
