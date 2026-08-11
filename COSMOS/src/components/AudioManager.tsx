/**
 * AudioManager — mounts once at the App level.
 * Owns a single <audio> element and keeps it in sync with useMusicStore.
 * No UI — purely a side-effect component.
 */
import React, { useEffect, useRef } from 'react';
import { useMusicStore, TRACKS } from '../stores/musicStore';

export const AudioManager: React.FC = () => {
  const audioRef    = useRef<HTMLAudioElement | null>(null);

  const trackIndex  = useMusicStore(s => s.trackIndex);
  const playing     = useMusicStore(s => s.playing);
  const volume      = useMusicStore(s => s.volume);
  const setProgress = useMusicStore(s => s.setProgress);
  const setPlaying  = useMusicStore(s => s.setPlaying);
  const nextTrack   = useMusicStore(s => s.nextTrack);
  const seekSignal  = useMusicStore(s => s.seekSignal);
  const seekTarget  = useMusicStore(s => s.seekTarget);

  // Create the audio element once on mount
  useEffect(() => {
    const audio = new Audio();
    audio.preload = 'auto';
    audioRef.current = audio;

    const onTimeUpdate = () => {
      setProgress(Math.floor(audio.currentTime));
    };
    const onEnded = () => {
      nextTrack();
    };

    audio.addEventListener('timeupdate', onTimeUpdate);
    audio.addEventListener('ended', onEnded);

    return () => {
      audio.removeEventListener('timeupdate', onTimeUpdate);
      audio.removeEventListener('ended', onEnded);
      audio.pause();
    };
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Change src when track switches
  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;
    const userTracks = useMusicStore.getState().userTracks;
    const allTracks = [...TRACKS, ...userTracks];
    const track = allTracks[trackIndex];
    if (!track) return;
    audio.src = track.url;
    audio.load();
    if (playing) {
      audio.play().catch(console.warn);
    }
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [trackIndex]);

  // Play / Pause
  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;
    if (playing) {
      audio.play().catch(err => {
        console.warn('Audio autoplay blocked by browser:', err);
        setPlaying(false);
      });
    } else {
      audio.pause();
    }
  }, [playing, setPlaying]);

  // Handle seeking
  useEffect(() => {
    if (seekSignal > 0 && audioRef.current) {
      audioRef.current.currentTime = seekTarget;
    }
  }, [seekSignal, seekTarget]);

  // Volume (store 0-100 → audio 0-1)
  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.volume = volume / 100;
    }
  }, [volume]);

  return null;
};
