import { useState } from 'react';
import { Newspaper, X, ExternalLink, ArrowUpRight, Radio } from 'lucide-react';
import { useOnlineNews } from './useNfrFeed';
import { useContent } from '../context/ContentContext';
import { PageHeader } from '../components/PageHeader';
import { useReveal } from '../hooks/useReveal';
import type { NfrNews } from '../lib/nfrApi';

export default function OnlineNews() {
  useReveal();
  const { data, loading, error, live } = useOnlineNews();
  const { content } = useContent();
  const [open, setOpen] = useState<NfrNews | null>(null);

  return (
    <div className="pt-28 pb-24">
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <PageHeader
          eyebrow="NFR Online • News"
          title="The NFR"
          accent="Wire"
          sub="Artist spotlights, releases and stories, pulled live from the music_news table in Supabase."
        >
          <span className={`glass-btn text-[10px] ${live ? 'text-emerald-200' : 'text-amber-200'}`}>
            <Radio size={13} /> {live ? 'Live feed' : loading ? 'Connecting…' : 'Unavailable'}
          </span>
        </PageHeader>

        {loading && (
          <div className="mt-8 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
            {Array.from({ length: 3 }).map((_, i) => (
              <div key={i} className="glass rounded-2xl p-4 animate-pulse">
                <div className="aspect-[16/10] rounded-xl bg-white/10" />
                <div className="mt-3 h-3 w-3/4 bg-white/10 rounded" />
                <div className="mt-2 h-2 w-1/2 bg-white/5 rounded" />
              </div>
            ))}
          </div>
        )}

        {!loading && error && (
          <div className="mt-8 glass rounded-2xl p-5 text-sm text-amber-200/90">{error}</div>
        )}

        {!loading && !error && (
          <div className="mt-8 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
            {data.map((n, i) => (
              <button
                key={n.id}
                data-reveal
                onClick={() => setOpen(n)}
                className="glass glass-strong rounded-2xl overflow-hidden text-left group flex flex-col"
                style={{ transitionDelay: `${i * 60}ms` }}
              >
                {n.image ? (
                  <div className="relative aspect-[16/10] overflow-hidden">
                    <img src={n.image} alt={n.title} className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105" loading="lazy" />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#0a0b12] via-transparent to-transparent" />
                    <span className="absolute top-3 left-3 rounded-full bg-black/55 backdrop-blur border border-white/10 px-2.5 py-1 text-[9px] font-bold tracking-[0.16em] uppercase text-cyan-200">{n.category}</span>
                  </div>
                ) : (
                  <div className="aspect-[16/10] bg-gradient-to-br from-amber-500/10 to-cyan-500/10 flex items-center justify-center"><Newspaper size={36} className="text-white/20" /></div>
                )}
                <div className="p-4 flex flex-col flex-1">
                  <p className="font-mono-tech text-[9px] tracking-[0.18em] uppercase text-white/40">{n.source} • {new Date(n.createdAt).toLocaleDateString()}</p>
                  <h3 className="mt-1.5 font-display text-xl font-700 text-white leading-snug group-hover:text-amber-200 transition-colors">{n.title}</h3>
                  <p className="mt-2 text-sm text-white/60 leading-relaxed line-clamp-3 flex-1">{n.body}</p>
                  <span className="mt-3 inline-flex items-center gap-1 text-[11px] font-bold uppercase tracking-[0.12em] text-amber-300">Read <ArrowUpRight size={13} /></span>
                </div>
              </button>
            ))}
          </div>
        )}

        {!loading && !error && !data.length && (
          <p className="mt-8 text-sm text-white/50">No news yet. Add rows to <span className="font-mono-tech text-white/70">music_news</span>.</p>
        )}

        <div className="mt-14">
          <h2 className="font-display text-2xl font-800 text-white mb-4">Also on Tucci Wrld</h2>
          <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
            {content.latestUpdates.map((u) => (
              <a key={u.id} href={u.linkUrl || '#'} target="_blank" rel="noreferrer" className="glass rounded-2xl p-4 flex gap-3 hover:border-amber-400/30 transition-colors">
                {u.imageUrl && <img src={u.imageUrl} alt="" className="h-16 w-16 rounded-xl object-cover border border-white/10 flex-shrink-0" loading="lazy" />}
                <div className="min-w-0">
                  <p className="font-mono-tech text-[9px] uppercase tracking-[0.16em] text-amber-300/80">{u.tag}</p>
                  <p className="text-sm font-semibold text-white/90 truncate">{u.title}</p>
                  <p className="text-[11px] text-white/45 line-clamp-2">{u.summary}</p>
                </div>
              </a>
            ))}
          </div>
        </div>
      </section>

      {open && (
        <div className="fixed inset-0 z-[90] flex items-center justify-center bg-black/85 backdrop-blur-md p-3" onClick={() => setOpen(null)} role="dialog" aria-modal="true">
          <article className="glass glass-strong rounded-3xl max-w-3xl w-full max-h-[88vh] overflow-auto" onClick={(e) => e.stopPropagation()}>
            {open.image && <img src={open.image} alt={open.title} className="w-full max-h-72 object-cover" />}
            <div className="p-6 sm:p-8">
              <div className="flex items-start justify-between gap-4">
                <p className="font-mono-tech text-[10px] tracking-[0.2em] uppercase text-cyan-300/80">{open.category} • {open.source}</p>
                <button onClick={() => setOpen(null)} className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-white/10 text-white hover:bg-white/20"><X size={16} /></button>
              </div>
              <h2 className="mt-2 font-display text-2xl sm:text-3xl font-800 text-white leading-tight">{open.title}</h2>
              <p className="mt-1 text-xs text-white/35">{new Date(open.createdAt).toLocaleString()}</p>
              <p className="mt-5 whitespace-pre-line text-white/70 leading-relaxed">{open.body}</p>
              {open.link && (
                <a href={open.link} target="_blank" rel="noreferrer" className="glass-btn glass-btn-amber mt-6">
                  Open link <ExternalLink size={14} />
                </a>
              )}
            </div>
          </article>
        </div>
      )}
    </div>
  );
}
