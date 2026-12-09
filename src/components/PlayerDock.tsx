import { useState } from 'react';
import { Play, Pause, SkipBack, SkipForward, Volume2, VolumeX, X, Music2, ListMusic, ExternalLink, Loader2, AlertTriangle } from 'lucide-react';
import { usePlayer, formatTime } from '../context/PlayerContext';

export function PlayerDock() {
  const p = usePlayer();
  const [queueOpen, setQueueOpen] = useState(false);

  if (!p.current) return null;
  const pct = p.duration ? Math.min(100, (p.progress / p.duration) * 100) : 0;

  return (
    <div className="fixed inset-x-0 bottom-0 z-[70] px-2 sm:px-4 pb-2 sm:pb-4 pointer-events-none">
      <div className="pointer-events-auto mx-auto max-w-5xl glass glass-strong liquid-border rounded-2xl sm:rounded-3xl p-3 sm:p-4">
        <div className="flex items-center gap-3 sm:gap-4">
          <div className="relative h-12 w-12 sm:h-14 sm:w-14 flex-shrink-0 overflow-hidden rounded-xl border border-white/20 bg-black/40">
            {p.current.cover ? (
              <img src={p.current.cover} alt={p.current.title} className="h-full w-full object-cover" />
            ) : (
              <div className="flex h-full w-full items-center justify-center text-amber-300"><Music2 size={20} /></div>
            )}
            <span className="absolute inset-0 rounded-xl ring-1 ring-inset ring-white/20" />
          </div>

          <div className="min-w-0 flex-1">
            <div className="flex items-center gap-2">
              <p className="truncate text-sm font-semibold text-white">{p.current.title}</p>
              {p.error && <span title={p.error}><AlertTriangle size={13} className="text-amber-400" /></span>}
            </div>
            <p className="truncate text-[11px] text-white/50">{p.current.artist}</p>
            <div className="mt-2 flex items-center gap-2">
              <span className="hidden sm:block text-[10px] font-mono-tech text-white/40 tabular-nums">{formatTime(p.progress)}</span>
              <button
                className="group relative h-1.5 flex-1 rounded-full bg-white/15"
                onClick={(e) => {
                  const r = e.currentTarget.getBoundingClientRect();
                  p.seek((e.clientX - r.left) / r.width);
                }}
                aria-label="Seek"
              >
                <span className="absolute inset-y-0 left-0 rounded-full bg-gradient-to-r from-amber-400 to-cyan-400" style={{ width: `${pct}%` }} />
                <span className="absolute top-1/2 h-3 w-3 -translate-y-1/2 rounded-full bg-white shadow" style={{ left: `calc(${pct}% - 6px)` }} />
              </button>
              <span className="hidden sm:block text-[10px] font-mono-tech text-white/40 tabular-nums">{formatTime(p.duration)}</span>
            </div>
          </div>

          <div className="flex items-center gap-1 sm:gap-2">
            <button onClick={p.prev} className="hidden sm:inline-flex h-9 w-9 items-center justify-center rounded-full text-white/70 hover:bg-white/10 hover:text-white" aria-label="Previous"><SkipBack size={17} /></button>
            <button onClick={p.toggle} className="inline-flex h-11 w-11 sm:h-12 sm:w-12 items-center justify-center rounded-full bg-white text-black shadow-lg hover:scale-105 transition-transform" aria-label={p.playing ? 'Pause' : 'Play'}>
              {p.loading ? <Loader2 size={18} className="animate-spin" /> : p.playing ? <Pause size={18} className="fill-black" /> : <Play size={18} className="ml-0.5 fill-black" />}
            </button>
            <button onClick={p.next} className="inline-flex h-9 w-9 items-center justify-center rounded-full text-white/70 hover:bg-white/10 hover:text-white" aria-label="Next"><SkipForward size={17} /></button>
            <div className="hidden md:flex items-center gap-1.5 pl-2 border-l border-white/10">
              <button onClick={() => p.setVolume(p.volume > 0 ? 0 : 0.85)} className="text-white/60 hover:text-white" aria-label="Mute">
                {p.volume > 0 ? <Volume2 size={16} /> : <VolumeX size={16} />}
              </button>
              <input
                type="range" min={0} max={1} step={0.01} value={p.volume}
                onChange={(e) => p.setVolume(Number(e.target.value))}
                className="w-20 accent-amber-400"
                aria-label="Volume"
              />
            </div>
            <button onClick={() => setQueueOpen((v) => !v)} className="hidden sm:inline-flex h-9 w-9 items-center justify-center rounded-full text-white/60 hover:bg-white/10 hover:text-white" aria-label="Queue"><ListMusic size={17} /></button>
            <button onClick={p.close} className="inline-flex h-9 w-9 items-center justify-center rounded-full text-white/50 hover:bg-white/10 hover:text-white" aria-label="Close player"><X size={17} /></button>
          </div>
        </div>

        {p.error && <p className="mt-2 text-[11px] text-amber-300/90">{p.error}</p>}

        {queueOpen && p.queue.length > 0 && (
          <div className="mt-3 max-h-56 overflow-auto rounded-xl border border-white/10 bg-black/30 p-2">
            {p.queue.map((t, i) => (
              <button
                key={t.id + i}
                onClick={() => p.play(t, p.queue)}
                className={`flex w-full items-center gap-3 rounded-lg px-2 py-2 text-left hover:bg-white/10 ${i === p.index ? 'bg-white/10' : ''}`}
              >
                <span className="w-4 text-center font-mono-tech text-[10px] text-white/35">{i + 1}</span>
                {t.cover ? <img src={t.cover} alt="" className="h-8 w-8 rounded object-cover" /> : <span className="h-8 w-8 rounded bg-white/10" />}
                <span className="min-w-0 flex-1">
                  <span className="block truncate text-xs font-medium text-white/90">{t.title}</span>
                  <span className="block truncate text-[10px] text-white/45">{t.artist}</span>
                </span>
                {t.spotify && <a href={t.spotify} target="_blank" rel="noreferrer" onClick={(e) => e.stopPropagation()} className="text-white/40 hover:text-amber-300"><ExternalLink size={13} /></a>}
              </button>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

export function VideoModal() {
  const { video, closeVideo } = usePlayer();
  if (!video) return null;
  return (
    <div className="fixed inset-0 z-[95] flex items-center justify-center bg-black/85 p-3 backdrop-blur-md" onClick={closeVideo} role="dialog" aria-modal="true">
      <div className={`w-full ${video.vertical ? 'max-w-sm' : 'max-w-4xl'}`} onClick={(e) => e.stopPropagation()}>
        <div className="glass glass-strong rounded-2xl p-2">
          <div className={`relative overflow-hidden rounded-xl bg-black ${video.vertical ? 'aspect-[9/16] max-h-[80vh]' : 'aspect-video'}`}>
            <video
              key={video.url}
              src={video.url}
              poster={video.poster || undefined}
              controls
              autoPlay
              playsInline
              className="h-full w-full object-contain"
            />
          </div>
          <div className="flex items-start justify-between gap-3 px-2 py-2">
            <p className="text-sm font-semibold text-white/90">{video.title}</p>
            <button onClick={closeVideo} className="inline-flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-full bg-white/10 text-white hover:bg-white/20" aria-label="Close"><X size={16} /></button>
          </div>
        </div>
      </div>
    </div>
  );
}
