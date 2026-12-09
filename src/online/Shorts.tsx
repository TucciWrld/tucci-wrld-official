import { useMemo, useState } from 'react';
import { Play, Heart, MessageCircle, Clapperboard, Radio, ExternalLink } from 'lucide-react';
import { useOnlineShorts, useOnlineVideos } from './useNfrFeed';
import { usePlayer } from '../context/PlayerContext';
import { PageHeader } from '../components/PageHeader';
import { useReveal } from '../hooks/useReveal';

type Item = {
  id: string;
  title: string;
  description?: string;
  videoUrl: string | null;
  thumbnail: string | null;
  likes?: number;
  comments?: number;
  author?: string;
};

export default function Shorts() {
  useReveal();
  const shorts = useOnlineShorts();
  const videos = useOnlineVideos();
  const player = usePlayer();
  const [tab, setTab] = useState<'shorts' | 'videos'>('shorts');

  const items: Item[] = useMemo(() => {
    if (tab === 'shorts') return shorts.data as Item[];
    return videos.data as Item[];
  }, [tab, shorts.data, videos.data]);

  const live = shorts.live || videos.live;
  const loading = shorts.loading || videos.loading;

  return (
    <div className="pt-28 pb-24">
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <PageHeader
          eyebrow="NFR Online • Video"
          title="Shorts &"
          accent="Clips"
          sub="Vertical reels and video posts from the NFR Player feed. Tap any card to play it in a liquid-glass player."
        >
          <span className={`glass-btn text-[10px] ${live ? 'text-emerald-200' : 'text-amber-200'}`}>
            <Radio size={13} /> {live ? 'Live feed' : loading ? 'Connecting…' : 'Unavailable'}
          </span>
        </PageHeader>

        <div className="mt-7 inline-flex rounded-full glass p-1">
          {(['shorts', 'videos'] as const).map((t) => (
            <button
              key={t}
              onClick={() => setTab(t)}
              className={`rounded-full px-5 py-2 text-[11px] font-bold uppercase tracking-[0.14em] transition-all ${tab === t ? 'bg-amber-400 text-black' : 'text-white/60 hover:text-white'}`}
            >
              {t === 'shorts' ? `Shorts ${shorts.data.length ? `(${shorts.data.length})` : ''}` : `Videos ${videos.data.length ? `(${videos.data.length})` : ''}`}
            </button>
          ))}
        </div>

        {loading && (
          <div className="mt-8 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
            {Array.from({ length: 8 }).map((_, i) => <div key={i} className="aspect-[9/16] rounded-2xl bg-white/5 animate-pulse" />)}
          </div>
        )}

        {!loading && (
          <div className={`mt-8 grid gap-4 ${tab === 'shorts' ? 'grid-cols-2 sm:grid-cols-3 lg:grid-cols-4' : 'sm:grid-cols-2 lg:grid-cols-3'}`}>
            {items.map((v, i) => (
              <button
                key={v.id}
                data-reveal
                onClick={() => v.videoUrl && player.openVideo({ url: v.videoUrl, title: v.title, poster: v.thumbnail, vertical: tab === 'shorts' })}
                className={`group relative overflow-hidden rounded-2xl glass glass-strong text-left ${tab === 'shorts' ? 'aspect-[9/16]' : 'aspect-video'}`}
                style={{ transitionDelay: `${i * 40}ms` }}
              >
                {v.thumbnail ? (
                  <img src={v.thumbnail} alt={v.title} className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-105" loading="lazy" />
                ) : (
                  <div className="absolute inset-0 bg-gradient-to-br from-fuchsia-500/15 via-transparent to-cyan-500/15" />
                )}
                <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/10 to-transparent" />
                <span className="absolute inset-0 flex items-center justify-center">
                  <span className="inline-flex h-12 w-12 items-center justify-center rounded-full bg-white/90 text-black shadow-xl opacity-0 group-hover:opacity-100 scale-90 group-hover:scale-100 transition-all">
                    <Play size={18} className="ml-0.5 fill-black" />
                  </span>
                </span>
                <div className="absolute bottom-0 left-0 right-0 p-3">
                  <p className="text-xs font-semibold text-white line-clamp-2 leading-snug">{v.title}</p>
                  <div className="mt-2 flex items-center gap-3 text-[10px] text-white/65">
                    {typeof v.likes === 'number' && <span className="inline-flex items-center gap-1"><Heart size={11} /> {v.likes}</span>}
                    {typeof v.comments === 'number' && <span className="inline-flex items-center gap-1"><MessageCircle size={11} /> {v.comments}</span>}
                    {v.author && <span className="truncate text-white/45">{v.author}</span>}
                  </div>
                </div>
              </button>
            ))}
          </div>
        )}

        {!loading && !items.length && (
          <div className="mt-8 glass rounded-2xl p-8 text-center">
            <Clapperboard size={28} className="mx-auto text-white/25" />
            <p className="mt-3 text-sm text-white/55">Nothing in this feed yet. Add rows in Supabase to see them here.</p>
          </div>
        )}

        <div className="mt-12 glass rounded-2xl p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <p className="font-display text-lg font-700 text-white">More from Tucci Wrld</p>
            <p className="text-xs text-white/50 mt-1">Official YouTube visuals and the full video catalogue.</p>
          </div>
          <div className="flex flex-wrap gap-3">
            <a href="https://www.youtube.com/@TucciWrld" target="_blank" rel="noreferrer" className="glass-btn">YouTube <ExternalLink size={13} /></a>
            <a href="#/videos" className="glass-btn">Site videos</a>
          </div>
        </div>
      </section>
    </div>
  );
}
