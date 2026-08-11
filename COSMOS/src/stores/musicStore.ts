import { create } from 'zustand';

export interface Track {
  title: string;
  artist: string;
  duration: number;
  url: string;
  isUser?: boolean;
  color?: string;
}

// Free royalty-free audio from SoundHelix (no CORS issues)
export const TRACKS: Track[] = [
  {
    title: 'Lofi Beats to Relax To',
    artist: 'Cosmos Radio',
    duration: 372,
    url: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3',
    color: '#f43f5e', // rose
  },
  {
    title: 'Midnight Jazz',
    artist: 'Chill Vibes',
    duration: 290,
    url: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3',
    color: '#8b5cf6', // violet
  },
  {
    title: 'Synthwave Dreams',
    artist: 'Neon Nights',
    duration: 384,
    url: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-3.mp3',
    color: '#10b981', // emerald
  },
  {
    title: 'Cyberpunk Drive',
    artist: 'Future Core',
    duration: 302,
    url: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-4.mp3',
    color: '#f59e0b', // amber
  },
  {
    title: 'Deep House Flow',
    artist: 'DJ Cosmos',
    duration: 353,
    url: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-5.mp3',
    color: '#06b6d4', // cyan
  },
  {
    title: 'Acoustic Sunrise',
    artist: 'Morning Calm',
    duration: 279,
    url: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-6.mp3',
    color: '#3b82f6', // blue
  },
  {
    title: 'Electric Groove',
    artist: 'Vibe Synth',
    duration: 412,
    url: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-7.mp3',
    color: '#ec4899', // pink
  },
  {
    title: 'Ambient Space',
    artist: 'Void Walker',
    duration: 341,
    url: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-8.mp3',
    color: '#84cc16', // lime
  },
  {
    title: 'Rock Anthem',
    artist: 'The Developers',
    duration: 312,
    url: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-9.mp3',
    color: '#ef4444', // red
  }
];

export const fmtTime = (s: number) =>
  `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, '0')}`;

interface MusicStore {
  trackIndex: number;
  playing: boolean;
  progress: number;
  volume: number;
  shuffle: boolean;
  repeat: boolean;
  userTracks: Track[];
  seekSignal: number;
  seekTarget: number;
  setPlaying: (v: boolean) => void;
  togglePlay: () => void;
  setProgress: (v: number) => void;
  setVolume: (v: number) => void;
  setShuffle: (v: boolean) => void;
  setRepeat: (v: boolean) => void;
  nextTrack: () => void;
  prevTrack: () => void;
  goToTrack: (i: number) => void;
  seekTo: (time: number) => void;
  addUserTrack: (track: Track) => void;
  removeUserTrack: (i: number) => void;
}

export const useMusicStore = create<MusicStore>((set) => ({
  trackIndex: 0,
  playing: false,
  progress: 0,
  volume: 70,
  shuffle: false,
  repeat: false,
  userTracks: [],
  seekSignal: 0,
  seekTarget: 0,

  setPlaying: (v) => set({ playing: v }),
  togglePlay: () => set(s => ({ playing: !s.playing })),
  setProgress: (v) => set({ progress: v }),
  setVolume:   (v) => set({ volume: v }),
  setShuffle:  (v) => set({ shuffle: v }),
  setRepeat:   (v) => set({ repeat: v }),

  addUserTrack: (track) => set(s => ({ userTracks: [...s.userTracks, track] })),
  removeUserTrack: (i) => set(s => ({ userTracks: s.userTracks.filter((_, idx) => idx !== i) })),

  nextTrack: () => set(s => {
    const next = s.shuffle
      ? Math.floor(Math.random() * TRACKS.length)
      : (s.trackIndex + 1) % TRACKS.length;
    return { trackIndex: next, progress: 0 };
  }),

  prevTrack: () => set(s => ({
    trackIndex: (s.trackIndex - 1 + TRACKS.length) % TRACKS.length,
    progress: 0,
  })),

  goToTrack: (i) => set({ trackIndex: i, progress: 0, playing: true }),

  seekTo: (time) => set(s => ({ progress: time, seekTarget: time, seekSignal: s.seekSignal + 1 })),
}));
