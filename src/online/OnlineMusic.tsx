import { useMemo, useState } from 'react';
import { Play, Search, Disc3, RefreshCw, ExternalLink, Pause, Radio, Music2 } from 'lucide-react';
import { useOnlineMusic } from './useNfrFeed';
import { usePlayer } from '../context/PlayerContext';
import { useContent } from '../context/ContentContext';
import { PageHeader } from '../components/PageHeader';
import { useReveal } from '../hooks/useReveal';

export default function OnlineMusic() {
  useReveal();
  const { data, loading, error, live } = useOnlineMusic();
  const player = usePlayer();
  const { content } = useContent();
  const [q, setQ] = useState('');

  const filtered = useMemo(() => {
    const s = q.trim().toLowerCase();
    if (!s) return data;
    return data.filter((t) => `${t.title} ${t.artist}`.toLowerCase().includes(s));
  }, [data, q]);

  const playable = useMemo(
    () => filtered.filter((t) => t.audio).map((t) => ({ id: t.id, title: t.title, artist: t.artist, cover: t.cover, audio: t.audio!, spotify: t.spotify, mv: t.mv })),
    [filtered],
  );

  return (
    <div className="pt-28 pb-24">
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <PageHeader
          eyebrow="NFR Online • Music"
          title="Online"
          accent="Catalogue"
          sub="Streamed live from the same online_music table that powers NFR Player. Tap any track to play it right here."
        >
          <span className={`glass-btn text-[10px] ${live ? 'text-emerald-200' : 'text-amber-200'}`}>
            <Radio size={13} /> {live ? 'Live feed' : loading ? 'Connecting…' : 'Unavailable'}
          </span>
        </PageHeader>

        <div className="mt-8 flex flex-col sm:flex-row gap-3 sm:items-center">
          <div className="relative flex-1 max-w-xl">
            <Search size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-white/35" />
            <input
              value={q}
              onChange={(e) => setQ(e.target.value)}
              placeholder="Search tracks or artists…"
              className="glass-input pl-10"
            />
          </div>
          <div className="flex items-center gap-2 text-xs text-white/40 font-mono-tech">
            <Disc3 size={14} className="text-amber-400" /> {filtered.length} / {data.length} tracks
          </div>
        </div>

        {loading && (
          <div className="mt-8 space-y-2">
            {Array.from({ length: 8 }).map((_, i) => (
              <div key={i} className="glass rounded-xl p-3 flex items-center gap-3 animate-pulse">
                <div className="h-12 w-12 rounded-lg bg-white/10" />
                <div className="flex-1 space-y-2"><div className="h-3 w-1/3 bg-white/10 rounded" /><div className="h-2 w-1/5 bg-white/5 rounded" /></div>
              </div>
            ))}
          </div>
        )}

        {!loading && error && (
          <div className="mt-8 glass rounded-2xl p-5">
            <p className="text-sm text-amber-200/90">{error}</p>
            <p className="mt-1 text-xs text-white/45">Showing the local Tucci Wrld releases instead.</p>
          </div>
        )}

        {!loading && !error && (
          <div className="mt-6 glass glass-strong rounded-2xl overflow-hidden">
            <div className="divide-y divide-white/5">
              {filtered.map((t, i) => {
                const active = player.current?.id === t.id;
                return (
                  <div key={t.id} data-reveal className={`group flex items-center gap-3 sm:gap-4 px-3 sm:px-5 py-3 transition-colors ${active ? 'bg-amber-400/8' : 'hover:bg-white/[0.035]'}`}>
                    <span className="hidden sm:block w-6 text-center font-mono-tech text-[11px] text-white/30">{String(i + 1).padStart(2, '0')}</span>
                    <div className="relative h-12 w-12 flex-shrink-0 overflow-hidden rounded-lg border border-white/10">
                      {t.cover ? (
                        <img src={t.cover} alt={t.title} className="h-full w-full object-cover" loading="lazy" />
                      ) : (
                        <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-amber-500/20 via-black/40 to-cyan-500/20 text-amber-300/70">
                          <Music2 size={16} />
                        </div>
                      )}
                    </div>
                    <div className="min-w-0 flex-1">
                      <p className={`truncate text-sm font-semibold ${active ? 'text-amber-200' : 'text-white'}`}>{t.title}</p>
                      <p className="truncate text-[11px] text-white/45">{t.artist}</p>
                    </div>
                    <span className="hidden md:block font-mono-tech text-[10px] uppercase tracking-[0.15em] text-white/30">{new Date(t.createdAt).toLocaleDateString()}</span>
                    {t.spotify && (
                      <a href={t.spotify} target="_blank" rel="noreferrer" className="hidden sm:inline-flex h-9 w-9 items-center justify-center rounded-full text-white/40 hover:text-amber-300 hover:bg-white/10" aria-label="Open source">
                        <ExternalLink size={14} />
                      </a>
                    )}
                    <button
                      disabled={!t.audio}
                      onClick={() => {
                        if (active) player.toggle();
                        else if (t.audio) player.play({ id: t.id, title: t.title, artist: t.artist, cover: t.cover, audio: t.audio, spotify: t.spotify, mv: t.mv }, playable);
                      }}
                      className={`inline-flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-full transition-all ${t.audio ? 'bg-white text-black hover:scale-105' : 'bg-white/5 text-white/25 cursor-not-allowed'}`}
                      aria-label={active && player.playing ? 'Pause' : 'Play'}
                    >
                      {active && player.playing ? <Pause size={15} className="fill-black" /> : <Play size={15} className="ml-0.5 fill-black" />}
                    </button>
                  </div>
                );
              })}
            </div>
            {!filtered.length && <p className="p-8 text-center text-sm text-white/50">No tracks match “{q}”.</p>}
          </div>
        )}

        {/* Local releases fallback / link out */}
        <div className="mt-12">
          <h2 className="font-display text-2xl font-800 text-white flex items-center gap-3 mb-4"><Music2 size={19} className="text-amber-400" /> Tucci Wrld releases</h2>
          <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
            {content.albums.map((a) => (
              <a key={a.id} href={a.spotifyUrl || a.audiomackUrl || '#'} target="_blank" rel="noreferrer" className="glass glass-strong rounded-2xl overflow-hidden group">
                <div className="aspect-square overflow-hidden">
                  <img src={a.coverUrl} alt={a.title} className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105" loading="lazy" />
                </div>
                <div className="p-4">
                  <p className="font-display text-lg font-700 text-white">{a.title}</p>
                  <p className="text-[11px] text-white/45 mt-0.5">{a.type} • {a.releaseDate}</p>
                </div>
              </a>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
