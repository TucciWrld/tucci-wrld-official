import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from 'react';

export type PlayableTrack = {
  id: string;
  title: string;
  artist: string;
  cover?: string | null;
  audio: string;
  spotify?: string | null;
  mv?: string | null;
};

type VideoModal = {
  url: string;
  title: string;
  poster?: string | null;
  vertical?: boolean;
} | null;

type PlayerValue = {
  queue: PlayableTrack[];
  current: PlayableTrack | null;
  index: number;
  playing: boolean;
  loading: boolean;
  error: string | null;
  progress: number;
  duration: number;
  volume: number;
  play: (track: PlayableTrack, queue?: PlayableTrack[]) => void;
  toggle: () => void;
  next: () => void;
  prev: () => void;
  seek: (ratio: number) => void;
  setVolume: (v: number) => void;
  close: () => void;
  video: VideoModal;
  openVideo: (v: NonNullable<VideoModal>) => void;
  closeVideo: () => void;
};

const PlayerContext = createContext<PlayerValue | null>(null);

export function PlayerProvider({ children }: { children: React.ReactNode }) {
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const [queue, setQueue] = useState<PlayableTrack[]>([]);
  const [index, setIndex] = useState(-1);
  const [playing, setPlaying] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [progress, setProgress] = useState(0);
  const [duration, setDuration] = useState(0);
  const [volume, setVolumeState] = useState(0.85);
  const [video, setVideo] = useState<VideoModal>(null);

  const current = index >= 0 && index < queue.length ? queue[index] : null;

  useEffect(() => {
    const a = new Audio();
    a.preload = 'metadata';
    a.crossOrigin = 'anonymous';
    audioRef.current = a;

    const onTime = () => setProgress(a.currentTime || 0);
    const onMeta = () => setDuration(a.duration || 0);
    const onEnd = () => setPlaying(false);
    const onWaiting = () => setLoading(true);
    const onPlaying = () => { setLoading(false); setError(null); };
    const onError = () => {
      setLoading(false);
      setPlaying(false);
      setError('This track could not be streamed right now. Try another track or open it on the source platform.');
    };

    a.addEventListener('timeupdate', onTime);
    a.addEventListener('loadedmetadata', onMeta);
    a.addEventListener('ended', onEnd);
    a.addEventListener('waiting', onWaiting);
    a.addEventListener('playing', onPlaying);
    a.addEventListener('error', onError);
    return () => {
      a.pause();
      a.removeEventListener('timeupdate', onTime);
      a.removeEventListener('loadedmetadata', onMeta);
      a.removeEventListener('ended', onEnd);
      a.removeEventListener('waiting', onWaiting);
      a.removeEventListener('playing', onPlaying);
      a.removeEventListener('error', onError);
    };
  }, []);

  useEffect(() => {
    if (audioRef.current) audioRef.current.volume = volume;
  }, [volume]);

  const play = useCallback((track: PlayableTrack, list?: PlayableTrack[]) => {
    const a = audioRef.current;
    if (!a) return;
    const q = list && list.length ? list : [track];
    const i = Math.max(0, q.findIndex((t) => t.id === track.id));
    setQueue(q);
    setIndex(i);
    setError(null);
    setLoading(true);
    setProgress(0);
    setDuration(0);
    a.src = track.audio;
    const p = a.play();
    if (p && typeof p.catch === 'function') p.catch(() => { setPlaying(false); setLoading(false); });
    setPlaying(true);
  }, []);

  const toggle = useCallback(() => {
    const a = audioRef.current;
    if (!a || !current) return;
    if (a.paused) {
      const p = a.play();
      if (p && typeof p.catch === 'function') p.catch(() => setError('Playback blocked by the browser. Tap play again.'));
      setPlaying(true);
    } else {
      a.pause();
      setPlaying(false);
    }
  }, [current]);

  const go = useCallback((dir: number) => {
    if (!queue.length) return;
    const nextIndex = (index + dir + queue.length) % queue.length;
    const t = queue[nextIndex];
    const a = audioRef.current;
    if (!a || !t) return;
    setIndex(nextIndex);
    setError(null);
    setLoading(true);
    setProgress(0);
    a.src = t.audio;
    const p = a.play();
    if (p && typeof p.catch === 'function') p.catch(() => { setPlaying(false); setLoading(false); });
    setPlaying(true);
  }, [index, queue]);

  const next = useCallback(() => go(1), [go]);
  const prev = useCallback(() => go(-1), [go]);

  const seek = useCallback((ratio: number) => {
    const a = audioRef.current;
    if (!a || !a.duration) return;
    a.currentTime = Math.max(0, Math.min(1, ratio)) * a.duration;
    setProgress(a.currentTime);
  }, []);

  const close = useCallback(() => {
    const a = audioRef.current;
    if (a) { a.pause(); a.removeAttribute('src'); a.load(); }
    setPlaying(false);
    setQueue([]);
    setIndex(-1);
    setProgress(0);
    setDuration(0);
  }, []);

  const openVideo = useCallback((v: NonNullable<VideoModal>) => setVideo(v), []);
  const closeVideo = useCallback(() => setVideo(null), []);

  const value = useMemo<PlayerValue>(() => ({
    queue, current, index, playing, loading, error, progress, duration, volume,
    play, toggle, next, prev, seek, setVolume: setVolumeState, close, video, openVideo, closeVideo,
  }), [queue, current, index, playing, loading, error, progress, duration, volume, play, toggle, next, prev, seek, close, video, openVideo, closeVideo]);

  return <PlayerContext.Provider value={value}>{children}</PlayerContext.Provider>;
}

export function usePlayer() {
  const ctx = useContext(PlayerContext);
  if (!ctx) throw new Error('usePlayer must be used within PlayerProvider');
  return ctx;
}

export function formatTime(s: number) {
  if (!Number.isFinite(s) || s <= 0) return '0:00';
  const m = Math.floor(s / 60);
  const sec = Math.floor(s % 60);
  return `${m}:${String(sec).padStart(2, '0')}`;
}
