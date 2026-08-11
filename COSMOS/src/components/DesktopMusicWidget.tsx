import React from 'react';
import { useMusicStore, TRACKS, fmtTime } from '../stores/musicStore';
import { motion } from 'framer-motion';

export const DesktopMusicWidget: React.FC<{ dragConstraints?: React.RefObject<HTMLElement> }> = ({ dragConstraints }) => {
  const trackIndex  = useMusicStore(s => s.trackIndex);
  const playing     = useMusicStore(s => s.playing);
  const progress    = useMusicStore(s => s.progress);
  const togglePlay  = useMusicStore(s => s.togglePlay);
  const nextTrack   = useMusicStore(s => s.nextTrack);
  const prevTrack   = useMusicStore(s => s.prevTrack);
  const seekTo      = useMusicStore(s => s.seekTo);
  const userTracks  = useMusicStore(s => s.userTracks);

  const allTracks = [...TRACKS, ...userTracks];
  const track = allTracks[trackIndex] ?? TRACKS[0];
  const trackColor = track.color || '#6366f1';

  return (
    <motion.div
      drag
      dragMomentum={false}
      dragConstraints={dragConstraints}
      className="w-56 rounded-2xl overflow-hidden bg-black/45 backdrop-blur-xl border border-white/10 shadow-2xl shadow-black/60 text-white select-none flex flex-col items-center gap-0 cursor-grab active:cursor-grabbing"
    >

      {/* ── Big CD Section ── */}
      <div className="relative w-full flex items-center justify-center py-6 bg-gradient-to-b from-indigo-950/60 to-transparent">
        {/* Glow under disc */}
        <div className={`absolute w-28 h-28 rounded-full blur-2xl transition-opacity duration-500 ${playing ? 'opacity-60' : 'opacity-20'}`} style={{ backgroundColor: trackColor }} />

        {/* The vinyl disc */}
        <div
          className={`w-32 h-32 rounded-full relative flex items-center justify-center shadow-2xl ${playing ? 'animate-spin' : ''}`}
          style={{
            animationDuration: '5s',
            background: `conic-gradient(from 0deg, #0f0c29 0%, #302b63 20%, ${trackColor} 40%, #302b63 60%, #24243e 80%, #0f0c29 100%)`,
          }}
        >
          {/* Groove rings */}
          <div className="absolute inset-4 rounded-full border border-white/5" />
          <div className="absolute inset-7 rounded-full border border-white/5" />
          <div className="absolute inset-10 rounded-full border border-white/5" />
          {/* Shine */}
          <div className="absolute inset-0 rounded-full bg-gradient-to-br from-white/15 via-transparent to-transparent pointer-events-none" />
          {/* Center label */}
          <div className="w-10 h-10 rounded-full bg-slate-950 border-2 border-white/10 z-10 flex items-center justify-center">
            <div className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: trackColor }} />
          </div>
        </div>
      </div>

      {/* Track info */}
      <div className="text-center w-full px-5 pb-2">
        <p className="font-bold text-sm text-white truncate">{track.title}</p>
        <p className="text-[11px] text-white/40 mt-0.5 truncate">{track.artist}</p>
      </div>

      {/* Progress bar */}
      <div className="w-full px-5 pb-1">
        <input
          type="range"
          min={0}
          max={track.duration}
          value={progress}
          onChange={e => seekTo(Number(e.target.value))}
          className="w-full h-1 appearance-none rounded-full cursor-pointer bg-white/15"
          style={{ accentColor: trackColor }}
        />
        <div className="flex justify-between text-[10px] text-white/30 mt-1">
          <span>{fmtTime(progress)}</span>
          <span>{fmtTime(track.duration)}</span>
        </div>
      </div>

      {/* ── Controls ── */}
      <div className="flex items-center justify-center gap-3 pb-4 pt-1">
        {/* Prev */}
        <button
          onClick={prevTrack}
          className="w-9 h-9 flex items-center justify-center rounded-full bg-white/5 hover:bg-white/15 text-white/50 hover:text-white transition-all active:scale-90 border border-white/10"
        >
          <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
            <polygon points="19 20 9 12 19 4 19 20"/>
            <line x1="5" y1="19" x2="5" y2="5" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" fill="none"/>
          </svg>
        </button>

        {/* ── UNIQUE Play/Pause button ── */}
        <button
          onClick={togglePlay}
          className={`relative w-14 h-14 rounded-2xl flex items-center justify-center transition-all active:scale-90 hover:scale-105 shadow-xl overflow-hidden`}
          style={{
            background: playing 
              ? `linear-gradient(135deg, ${trackColor}, #333)`
              : `linear-gradient(135deg, #444, #222)`,
            boxShadow: playing ? `0 10px 25px -5px ${trackColor}60` : 'none'
          }}
        >
          {/* Animated ring when playing */}
          {playing && (
            <div className="absolute inset-0 rounded-2xl border-2 border-white/30 animate-ping" style={{ animationDuration: '2s' }} />
          )}
          {playing
            ? (
              /* Pause: two rounded bars */
              <div className="flex gap-1.5 z-10">
                <div className="w-1.5 h-5 bg-white rounded-full" />
                <div className="w-1.5 h-5 bg-white rounded-full" />
              </div>
            ) : (
              /* Play: triangle */
              <svg width="20" height="20" viewBox="0 0 24 24" fill="white" className="z-10 ml-1">
                <polygon points="5 3 19 12 5 21 5 3"/>
              </svg>
            )
          }
        </button>

        {/* Next */}
        <button
          onClick={nextTrack}
          className="w-9 h-9 flex items-center justify-center rounded-full bg-white/5 hover:bg-white/15 text-white/50 hover:text-white transition-all active:scale-90 border border-white/10"
        >
          <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
            <polygon points="5 4 15 12 5 20 5 4"/>
            <line x1="19" y1="5" x2="19" y2="19" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" fill="none"/>
          </svg>
        </button>
      </div>

      {/* Track list */}
      <div className="w-full border-t border-white/10 flex flex-col max-h-[105px] overflow-y-auto">
        {TRACKS.map((t, i) => (
          <button
            key={i}
            onClick={() => useMusicStore.getState().goToTrack(i)}
            className={`flex items-center gap-2.5 px-4 py-2 text-left transition-colors ${
              i === trackIndex
                ? 'bg-indigo-500/20 text-white border-l-2 border-indigo-400'
                : 'text-white/35 hover:bg-white/8 hover:text-white border-l-2 border-transparent'
            }`}
          >
            <span className="text-[10px] w-3 flex-shrink-0 tabular-nums">
              {i === trackIndex && playing ? '♪' : i + 1}
            </span>
            <span className="text-xs truncate">{t.title}</span>
          </button>
        ))}
      </div>
    </motion.div>
  );
};
