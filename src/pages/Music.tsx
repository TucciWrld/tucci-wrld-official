import { ExternalLink, Play, Disc3, Music2, Clock } from 'lucide-react';
import { useContent } from '../context/ContentContext';
import { useReveal } from '../hooks/useReveal';

export default function Music() {
  const { content } = useContent();
  const p = content.profile;
  useReveal();
  const streaming = content.socials.filter((s) => s.category === 'streaming');

  return (
    <div className="pt-28 pb-16">
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl">
          <p className="font-mono-tech text-[11px] tracking-[0.35em] text-amber-300/85 uppercase mb-3 flex items-center gap-3">
            <span className="inline-block h-px w-8 bg-amber-400/70" /> Discography
          </p>
          <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-800 text-white leading-[0.95] tracking-tight">
            The <span className="animate-gradient-text">Sound</span>
          </h1>
          <p className="mt-5 text-white/65 text-lg leading-relaxed">
            Every release from {p.artistName} — underground hip-hop, trap and melodic energy from Buloba, Kampala. Stream on your favorite platform.
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            {streaming.map((s) => (
              <a key={s.id} href={s.url} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.03] px-4 py-2.5 text-xs font-semibold text-white/85 hover:border-white/25 hover:bg-white/[0.07] transition-all">
                <span className="h-2 w-2 rounded-full" style={{ backgroundColor: s.accentColor }} />
                {s.label}
                <ExternalLink size={12} className="text-white/40" />
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* Featured release */}
      {content.albums[0] && (
        <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 mt-12">
          <div data-reveal className="glass glass-strong rounded-3xl overflow-hidden">
            <div className="grid lg:grid-cols-2">
              <div className="relative min-h-[320px] bg-black/30">
                <img src={content.albums[0].coverUrl} alt={content.albums[0].title} className="absolute inset-0 h-full w-full object-cover" />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0d0e14] via-transparent to-transparent lg:bg-gradient-to-r" />
              </div>
              <div className="p-7 sm:p-10 flex flex-col justify-center">
                <p className="font-mono-tech text-[10px] tracking-[0.3em] text-amber-300/90 uppercase mb-2">Featured Release</p>
                <h2 className="font-display text-4xl sm:text-5xl font-800 text-white">{content.albums[0].title}</h2>
                <p className="mt-2 text-white/55 text-sm">{p.artistName} • {content.albums[0].type} • {content.albums[0].releaseDate} • {content.albums[0].label}</p>
                <p className="mt-5 text-white/70 leading-relaxed">{content.albums[0].description}</p>
                <div className="mt-4 flex flex-wrap gap-2">
                  {content.albums[0].tracks.map((t) => (
                    <span key={t} className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.03] px-3 py-1.5 text-[11px] text-white/70">
                      <Music2 size={12} className="text-amber-400" /> {t}
                    </span>
                  ))}
                </div>
                <div className="mt-7 flex flex-wrap gap-3">
                  {content.albums[0].spotifyUrl && <a href={content.albums[0].spotifyUrl} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-full bg-[#1DB954] px-5 py-3 text-xs font-800 tracking-[0.1em] uppercase text-black hover:brightness-110"><Play size={14} className="fill-black" /> Spotify</a>}
                  {content.albums[0].appleMusicUrl && <a href={content.albums[0].appleMusicUrl} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-5 py-3 text-xs font-bold tracking-[0.1em] uppercase text-white hover:bg-white/10">Apple Music</a>}
                  {content.albums[0].tidalUrl && <a href={content.albums[0].tidalUrl} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-5 py-3 text-xs font-bold tracking-[0.1em] uppercase text-white hover:bg-white/10">TIDAL</a>}
                  {content.albums[0].audiomackUrl && <a href={content.albums[0].audiomackUrl} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-full border border-amber-400/30 bg-amber-400/10 px-5 py-3 text-xs font-bold tracking-[0.1em] uppercase text-amber-200 hover:bg-amber-400/15">Audiomack</a>}
                </div>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* Albums grid */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 mt-14">
        <div className="flex items-center gap-3 mb-6">
          <Disc3 className="text-amber-400" size={20} />
          <h2 className="font-display text-2xl sm:text-3xl font-800 text-white">Albums & Singles</h2>
        </div>
        <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-4">
          {content.albums.map((a, i) => (
            <div key={a.id} data-reveal className="group glass glass-strong rounded-2xl overflow-hidden" style={{ transitionDelay: `${i * 70}ms` }}>
              <div className="relative aspect-square overflow-hidden">
                <img src={a.coverUrl} alt={a.title} className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105" />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0d0e14] via-[#0d0e14]/10 to-transparent" />
                <div className="absolute top-3 left-3">
                  <span className="rounded-full bg-black/55 backdrop-blur border border-white/10 px-2.5 py-1 text-[9px] font-bold tracking-[0.16em] uppercase text-amber-200">{a.type}</span>
                </div>
              </div>
              <div className="p-5">
                <p className="font-display text-xl font-800 text-white">{a.title}</p>
                <p className="text-xs text-white/45 mt-1 font-mono-tech uppercase tracking-[0.15em]">{a.releaseDate} • {a.label}</p>
                <p className="mt-3 text-sm text-white/60 leading-relaxed line-clamp-3">{a.description}</p>
                <div className="mt-4 flex flex-wrap gap-2">
                  {a.spotifyUrl && <a href={a.spotifyUrl} target="_blank" rel="noreferrer" className="text-[10px] font-bold tracking-wider uppercase text-[#1DB954] hover:underline">Spotify</a>}
                  {a.appleMusicUrl && <a href={a.appleMusicUrl} target="_blank" rel="noreferrer" className="text-[10px] font-bold tracking-wider uppercase text-[#FA2D48] hover:underline">Apple</a>}
                  {a.tidalUrl && <a href={a.tidalUrl} target="_blank" rel="noreferrer" className="text-[10px] font-bold tracking-wider uppercase text-cyan-300 hover:underline">TIDAL</a>}
                  {a.audiomackUrl && <a href={a.audiomackUrl} target="_blank" rel="noreferrer" className="text-[10px] font-bold tracking-wider uppercase text-amber-300 hover:underline">Audiomack</a>}
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Tracklist */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 mt-14">
        <div className="flex items-center gap-3 mb-6">
          <Music2 className="text-amber-400" size={20} />
          <h2 className="font-display text-2xl sm:text-3xl font-800 text-white">Tracklist</h2>
        </div>
        <div className="glass glass-strong rounded-2xl overflow-hidden" data-reveal>
          <div className="divide-y divide-white/5">
            {content.tracks.map((t, i) => (
              <div key={t.id} className="group flex items-center gap-4 px-4 sm:px-6 py-4 hover:bg-white/[0.03] transition-colors">
                <span className="w-6 text-center font-mono-tech text-xs text-white/30">{String(i + 1).padStart(2, '0')}</span>
                <img src={t.coverUrl} alt={t.title} className="h-12 w-12 rounded-lg object-cover border border-white/10 flex-shrink-0" />
                <div className="min-w-0 flex-1">
                  <p className="font-semibold text-white truncate group-hover:text-amber-200 transition-colors">{t.title}</p>
                  <p className="text-xs text-white/45 truncate">
                    {t.featuring ? `feat. ${t.featuring}` : p.artistName}{t.producer ? ` • Prod. ${t.producer}` : ''}
                  </p>
                </div>
                <span className="hidden md:block text-xs text-white/40">{t.genre}</span>
                <span className="hidden sm:inline-flex items-center gap-1 text-xs text-white/35 font-mono-tech"><Clock size={12} /> {t.year}</span>
                <div className="flex items-center gap-2">
                  {t.spotifyUrl && <a href={t.spotifyUrl} target="_blank" rel="noreferrer" className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/10 bg-white/5 text-white/60 hover:text-[#1DB954] hover:border-[#1DB954]/40 transition-all" aria-label="Play on Spotify"><Play size={14} className="ml-0.5" /></a>}
                  {t.youtubeUrl && <a href={t.youtubeUrl} target="_blank" rel="noreferrer" className="hidden sm:inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/10 bg-white/5 text-white/60 hover:text-red-400 hover:border-red-400/40 transition-all" aria-label="Watch on YouTube"><ExternalLink size={14} /></a>}
                </div>
              </div>
            ))}
          </div>
        </div>
        <p className="mt-4 text-xs text-white/35 font-mono-tech">* For new releases, add them easily in <a href="#/admin" className="text-amber-300 hover:underline">Admin / Edit</a> (or edit <span className="text-white/50">public/data/content.json</span> after publishing).</p>
      </section>
    </div>
  );
}
