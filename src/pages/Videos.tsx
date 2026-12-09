import { useMemo, useState } from 'react';
import { Play, ExternalLink, Youtube, Clapperboard } from 'lucide-react';
import { useContent } from '../context/ContentContext';
import { useReveal } from '../hooks/useReveal';

const categories = ['All', 'Official Video', 'Music Release', 'Live Rap Battle', 'Freestyle', 'Behind the Scenes', 'TikTok Viral'] as const;

export default function Videos() {
  const { content } = useContent();
  const p = content.profile;
  useReveal();
  const [active, setActive] = useState<(typeof categories)[number]>('All');
  const [featuredId, setFeaturedId] = useState(content.videos[0]?.id ?? '');

  const filtered = useMemo(() => {
    return active === 'All' ? content.videos : content.videos.filter((v) => v.category === active);
  }, [active, content.videos]);

  const featured = content.videos.find((v) => v.id === featuredId) || content.videos[0];

  return (
    <div className="pt-28 pb-16">
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex items-end justify-between gap-6 flex-wrap">
          <div className="max-w-3xl">
            <p className="font-mono-tech text-[11px] tracking-[0.35em] text-amber-300/85 uppercase mb-3 flex items-center gap-3">
              <span className="inline-block h-px w-8 bg-amber-400/70" /> Watch
            </p>
            <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-800 text-white leading-[0.95] tracking-tight">
              Videos & <span className="animate-gradient-text">Visuals</span>
            </h1>
            <p className="mt-5 text-white/65 text-lg leading-relaxed">
              Official music videos, freestyles, live moments and behind-the-scenes from {p.artistName}. Subscribe on YouTube and follow on TikTok.
            </p>
          </div>
          <div className="flex gap-3">
            <a href={content.socials.find(s => s.platform === 'youtube')?.url} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-full bg-[#FF0000] px-5 py-3 text-xs font-800 tracking-[0.1em] uppercase text-white hover:brightness-110">
              <Youtube size={16} /> YouTube
            </a>
            <a href={content.socials.find(s => s.platform === 'tiktok')?.url} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-5 py-3 text-xs font-bold tracking-[0.1em] uppercase text-white hover:bg-white/10">
              TikTok <ExternalLink size={14} />
            </a>
          </div>
        </div>

        {/* Featured player */}
        {featured && (
          <div className="mt-10 grid lg:grid-cols-12 gap-6" data-reveal>
            <div className="lg:col-span-8">
              <div className="glass glass-strong rounded-2xl overflow-hidden">
                <div className="relative aspect-video bg-black">
                  {featured.platform === 'youtube' && featured.youtubeId ? (
                    <iframe
                      className="absolute inset-0 h-full w-full"
                      src={`https://www.youtube.com/embed/${featured.youtubeId}?rel=0&modestbranding=1&color=white`}
                      title={featured.title}
                      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                      allowFullScreen
                    />
                  ) : (
                    <a href={featured.url} target="_blank" rel="noreferrer" className="absolute inset-0 group">
                      <img src={featured.thumbnailUrl} alt={featured.title} className="h-full w-full object-cover" />
                      <div className="absolute inset-0 bg-black/35 flex items-center justify-center">
                        <span className="inline-flex h-16 w-16 items-center justify-center rounded-full bg-amber-400 text-black shadow-xl group-hover:scale-110 transition-transform">
                          <Play size={24} className="ml-1 fill-black" />
                        </span>
                      </div>
                    </a>
                  )}
                </div>
                <div className="p-5 sm:p-6">
                  <div className="flex flex-wrap items-center gap-2 mb-2">
                    <span className="rounded-full bg-amber-400/10 border border-amber-400/25 px-2.5 py-1 text-[9px] font-bold tracking-[0.16em] uppercase text-amber-200">{featured.category}</span>
                    <span className="text-[11px] text-white/40 font-mono-tech uppercase tracking-[0.15em]">{featured.platform} • {featured.publishedAt}</span>
                  </div>
                  <h2 className="font-display text-2xl sm:text-3xl font-800 text-white">{featured.title}</h2>
                  {featured.description && <p className="mt-2 text-white/60 leading-relaxed">{featured.description}</p>}
                  <a href={featured.url} target="_blank" rel="noreferrer" className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-amber-300 hover:text-amber-200">
                    Open on {featured.platform === 'youtube' ? 'YouTube' : 'TikTok'} <ExternalLink size={14} />
                  </a>
                </div>
              </div>
            </div>
            <div className="lg:col-span-4">
              <div className="glass glass-strong rounded-2xl p-4 sm:p-5 h-full">
                <p className="font-mono-tech text-[10px] tracking-[0.3em] text-white/45 uppercase mb-4 flex items-center gap-2"><Clapperboard size={14} className="text-amber-400" /> More videos</p>
                <div className="space-y-2 max-h-[520px] overflow-auto pr-1">
                  {content.videos.slice(0, 8).map((v) => (
                    <button
                      key={v.id}
                      onClick={() => { setFeaturedId(v.id); window.scrollTo({ top: 0, behavior: 'smooth' }); }}
                      className={`w-full flex items-center gap-3 rounded-xl p-2 text-left transition-all ${featured.id === v.id ? 'bg-amber-400/10 border border-amber-400/20' : 'hover:bg-white/[0.04] border border-transparent'}`}
                    >
                      <img src={v.thumbnailUrl} alt={v.title} className="h-14 w-20 rounded-lg object-cover border border-white/10 flex-shrink-0" />
                      <div className="min-w-0">
                        <p className={`text-sm font-semibold line-clamp-2 ${featured.id === v.id ? 'text-amber-200' : 'text-white/85'}`}>{v.title}</p>
                        <p className="text-[10px] text-white/40 mt-1 uppercase tracking-[0.12em]">{v.category}</p>
                      </div>
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Filters */}
        <div className="mt-14 flex flex-wrap gap-2" data-reveal>
          {categories.map((c) => (
            <button
              key={c}
              onClick={() => setActive(c)}
              className={`rounded-full px-4 py-2 text-[11px] font-bold tracking-[0.12em] uppercase transition-all border ${active === c ? 'bg-amber-400 text-black border-amber-400' : 'bg-white/[0.03] text-white/70 border-white/10 hover:border-white/25 hover:text-white'}`}
            >
              {c}
            </button>
          ))}
        </div>

        {/* Grid */}
        <div className="mt-6 grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
          {filtered.map((v, i) => (
            <a
              key={v.id}
              href={v.platform === 'youtube' && v.youtubeId ? `https://www.youtube.com/watch?v=${v.youtubeId}` : v.url}
              target="_blank"
              rel="noreferrer"
              data-reveal
              className="group glass glass-strong rounded-2xl overflow-hidden"
              style={{ transitionDelay: `${i * 40}ms` }}
            >
              <div className="relative aspect-video overflow-hidden">
                <img src={v.thumbnailUrl} alt={v.title} className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105" />
                <div className="absolute inset-0 bg-black/25 group-hover:bg-black/10 transition-colors" />
                <div className="absolute inset-0 flex items-center justify-center">
                  <span className="inline-flex h-12 w-12 items-center justify-center rounded-full bg-amber-400 text-black shadow-lg transform transition-transform group-hover:scale-110">
                    <Play size={18} className="ml-0.5 fill-black" />
                  </span>
                </div>
                <span className="absolute top-3 left-3 rounded-full bg-black/55 backdrop-blur border border-white/10 px-2.5 py-1 text-[9px] font-bold tracking-[0.14em] uppercase text-white/85">{v.category}</span>
              </div>
              <div className="p-4">
                <p className="font-semibold text-white text-sm leading-snug line-clamp-2 group-hover:text-amber-200 transition-colors">{v.title}</p>
                <p className="mt-2 text-[11px] text-white/40 font-mono-tech uppercase tracking-[0.15em]">{v.platform} • {v.publishedAt}</p>
              </div>
            </a>
          ))}
        </div>
      </section>
    </div>
  );
}
