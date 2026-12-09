import { useMemo, useState } from 'react';
import { X, ChevronLeft, ChevronRight, Camera } from 'lucide-react';
import { useContent } from '../context/ContentContext';
import { useReveal } from '../hooks/useReveal';
import { nfrStudioImages } from '../data/nfrMedia';

export default function Gallery() {
  const { content } = useContent();
  const p = content.profile;
  useReveal();
  const allPhotos = useMemo(
    () =>
      [
        ...content.photos,
        ...nfrStudioImages.map((img) => ({
          id: `nfr-${img.id}`,
          title: img.title,
          caption: img.caption,
          url: img.url,
          category: img.category,
          date: '2027',
        })),
      ] as unknown as typeof content.photos,
    [content.photos],
  );
  const categories = useMemo(() => ['All', ...Array.from(new Set(allPhotos.map((p) => p.category)))], [allPhotos]);
  const [active, setActive] = useState('All');
  const [lightbox, setLightbox] = useState<number | null>(null);
  const [limit, setLimit] = useState(30);

  const filtered = useMemo(
    () => (active === 'All' ? allPhotos : allPhotos.filter((ph) => ph.category === active)),
    [active, allPhotos],
  );
  const visible = filtered.slice(0, limit);

  const open = (idx: number) => setLightbox(idx);
  const close = () => setLightbox(null);
  const prev = () => setLightbox((i) => (i === null ? null : (i - 1 + filtered.length) % filtered.length));
  const next = () => setLightbox((i) => (i === null ? null : (i + 1) % filtered.length));

  const current = lightbox !== null ? filtered[lightbox] : null;

  return (
    <div className="pt-28 pb-16">
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl">
          <p className="font-mono-tech text-[11px] tracking-[0.35em] text-amber-300/85 uppercase mb-3 flex items-center gap-3">
            <span className="inline-block h-px w-8 bg-amber-400/70" /> Gallery
          </p>
          <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-800 text-white leading-[0.95] tracking-tight">
            The <span className="animate-gradient-text">Visuals</span>
          </h1>
          <p className="mt-5 text-white/65 text-lg leading-relaxed">
            Photos, cover art and moments from {p.artistName} and the {p.labelName} movement. Tap any image to view full size.
          </p>
        </div>

        <div className="mt-8 flex flex-wrap gap-2" data-reveal>
          {categories.map((c) => (
            <button
              key={c}
              onClick={() => { setActive(c); setLimit(30); }}
              className={`rounded-full px-4 py-2 text-[11px] font-bold tracking-[0.12em] uppercase transition-all border ${active === c ? 'bg-amber-400 text-black border-amber-400' : 'bg-white/[0.03] text-white/70 border-white/10 hover:border-white/25 hover:text-white'}`}
            >
              {c}
            </button>
          ))}
        </div>

        <div className="mt-8 columns-1 sm:columns-2 lg:columns-3 gap-5 [column-fill:_balance]">
          {visible.map((photo, i) => (
            <button
              key={photo.id}
              data-reveal
              onClick={() => open(i)}
              className="group mb-5 block w-full break-inside-avoid overflow-hidden rounded-2xl border border-white/10 bg-white/[0.02] text-left hover:border-amber-400/30 transition-all"
              style={{ transitionDelay: `${i * 40}ms` }}
            >
              <div className="relative overflow-hidden">
                <img src={photo.url} alt={photo.title} className="w-full h-auto object-cover transition-transform duration-700 group-hover:scale-[1.03]" loading="lazy" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent opacity-70 group-hover:opacity-100 transition-opacity" />
                <div className="absolute top-3 right-3 inline-flex h-9 w-9 items-center justify-center rounded-full bg-black/45 backdrop-blur border border-white/10 text-white/80 opacity-0 group-hover:opacity-100 transition-opacity">
                  <Camera size={16} />
                </div>
                <div className="absolute bottom-0 left-0 right-0 p-4">
                  <span className="inline-block rounded-full bg-black/50 backdrop-blur border border-white/10 px-2 py-0.5 text-[9px] font-bold tracking-[0.14em] uppercase text-amber-200 mb-2">{photo.category}</span>
                  <p className="font-semibold text-white text-sm">{photo.title}</p>
                  <p className="text-xs text-white/60 mt-0.5 line-clamp-2">{photo.caption}</p>
                </div>
              </div>
            </button>
          ))}
        </div>

        {filtered.length > visible.length && (
          <div className="mt-4 flex justify-center">
            <button onClick={() => setLimit((n) => n + 30)} className="glass-btn">
              Show more ({filtered.length - visible.length} left)
            </button>
          </div>
        )}

        <p className="mt-8 text-center text-xs text-white/35">
          {allPhotos.length} images — portraits, covers and the NFR Studio AI artwork archive. Tucci Wrld© 2027.
        </p>
      </section>

      {/* Lightbox */}
      {current && (
        <div className="fixed inset-0 z-[80] bg-black/90 backdrop-blur-sm flex items-center justify-center p-4" onClick={close} role="dialog" aria-modal="true">
          <button className="absolute top-4 right-4 inline-flex h-11 w-11 items-center justify-center rounded-full bg-white/10 text-white hover:bg-white/20" onClick={close} aria-label="Close">
            <X size={20} />
          </button>
          <button className="absolute left-3 sm:left-6 top-1/2 -translate-y-1/2 inline-flex h-11 w-11 items-center justify-center rounded-full bg-white/10 text-white hover:bg-white/20" onClick={(e) => { e.stopPropagation(); prev(); }} aria-label="Previous">
            <ChevronLeft size={22} />
          </button>
          <button className="absolute right-3 sm:right-6 top-1/2 -translate-y-1/2 inline-flex h-11 w-11 items-center justify-center rounded-full bg-white/10 text-white hover:bg-white/20" onClick={(e) => { e.stopPropagation(); next(); }} aria-label="Next">
            <ChevronRight size={22} />
          </button>
          <div className="max-w-5xl w-full" onClick={(e) => e.stopPropagation()}>
            <img src={current.url} alt={current.title} className="mx-auto max-h-[78vh] w-auto max-w-full rounded-xl object-contain border border-white/10" />
            <div className="mt-4 text-center">
              <p className="font-display text-xl font-700 text-white">{current.title}</p>
              <p className="text-sm text-white/60 mt-1">{current.caption}</p>
              <p className="font-mono-tech text-[10px] tracking-[0.2em] text-white/35 uppercase mt-2">{current.category}{current.date ? ` • ${current.date}` : ''}{current.credit ? ` • ${current.credit}` : ''}</p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
