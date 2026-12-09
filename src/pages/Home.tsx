import { Link } from 'react-router-dom';
import { ArrowRight, Play, ExternalLink, Music2, Film, Code2, Mic2, MapPin, Sparkles, Disc3, Newspaper, Clapperboard, UserRound } from 'lucide-react';
import { useContent } from '../context/ContentContext';
import { useReveal } from '../hooks/useReveal';
import { AnimatedText } from '../components/AnimatedText';
import { Vinyl3D } from '../components/Scene3D';
import { useOnlineMusic, useOnlineNews, useOnlineShorts } from '../online/useNfrFeed';

function SectionHeading({ eyebrow, title, sub, align = 'left' }: { eyebrow: string; title: string; sub?: string; align?: 'left' | 'center' }) {
  return (
    <div className={align === 'center' ? 'text-center mx-auto max-w-3xl' : 'max-w-3xl'}>
      <p className="font-mono-tech text-[11px] tracking-[0.35em] text-amber-300/85 uppercase mb-3 flex items-center gap-3 justify-start" style={{ justifyContent: align === 'center' ? 'center' : 'flex-start' }}>
        <span className="inline-block h-px w-8 bg-amber-400/70" />
        {eyebrow}
        {align === 'center' && <span className="inline-block h-px w-8 bg-amber-400/70" />}
      </p>
      <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-800 tracking-tight text-white leading-[1.02]">
        {title}
      </h2>
      {sub && <p className="mt-4 text-base sm:text-lg text-white/65 leading-relaxed">{sub}</p>}
    </div>
  );
}

export default function Home() {
  const { content } = useContent();
  const p = content.profile;
  useReveal();

  const featuredRelease = content.albums[0];
  const latestVideos = content.videos.slice(0, 4);
  const topTracks = content.tracks.slice(0, 5);
  const onlineMusic = useOnlineMusic();
  const onlineNews = useOnlineNews();
  const onlineShorts = useOnlineShorts();
  const streamingLinks = content.socials.filter((s) => s.category === 'streaming');
  const socialLinks = content.socials.filter((s) => s.category === 'social');

  return (
    <div className="overflow-hidden">
      {/* HERO */}
      <section className="relative min-h-[100svh] flex items-end pt-28 pb-10 sm:pb-14">
        <div className="absolute inset-0 z-0">
          <img
            src={p.heroImage}
            alt={p.artistName}
            className="absolute inset-0 h-full w-full object-cover object-[center_20%] scale-[1.02]"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#060609] via-[#060609]/78 to-[#060609]/25" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#060609] via-[#060609]/30 to-[#060609]/10" />
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_20%_30%,rgba(245,158,11,0.18),transparent_50%)]" />
        </div>

        <div className="relative z-10 mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-12 gap-8 items-end">
            <div className="lg:col-span-8">
              <p data-reveal className="font-mono-tech text-[11px] sm:text-xs tracking-[0.4em] text-amber-300/90 uppercase mb-5 flex items-center gap-3">
                <span className="inline-block h-px w-10 bg-amber-400" />
                {p.location} • {p.labelName}
              </p>

              <div className="mb-4">
                <p className="font-display text-[clamp(3.2rem,10vw,8.5rem)] font-800 leading-[0.86] tracking-[-0.03em] text-white">
                  <span className="block">TUCCI</span>
                  <span className="block animate-gradient-text">WRLD</span>
                </p>
              </div>

              <AnimatedText
                text={p.subheadline}
                as="p"
                className="max-w-2xl text-base sm:text-lg lg:text-xl text-white/75 leading-relaxed mt-6"
                delayStep={0.02}
              />

              <div data-reveal className="mt-8 flex flex-wrap items-center gap-3">
                <a
                  href={content.socials.find((s) => s.platform === 'spotify')?.url}
                  target="_blank"
                  rel="noreferrer"
                  className="group inline-flex items-center gap-3 rounded-full bg-amber-400 px-6 py-3.5 text-sm font-800 tracking-[0.12em] uppercase text-black hover:bg-amber-300 transition-all shadow-[0_0_30px_rgba(245,158,11,0.28)]"
                >
                  <Play size={16} className="fill-black" />
                  Stream Now
                  <ArrowRight size={16} className="transition-transform group-hover:translate-x-1" />
                </a>
                <Link
                  to="/music"
                  className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/5 px-6 py-3.5 text-sm font-bold tracking-[0.1em] uppercase text-white hover:bg-white/10 hover:border-white/35 transition-all backdrop-blur-sm"
                >
                  Explore Music
                </Link>
                <Link
                  to="/connect"
                  className="inline-flex items-center gap-2 rounded-full border border-cyan-400/30 bg-cyan-400/5 px-6 py-3.5 text-sm font-bold tracking-[0.1em] uppercase text-cyan-100 hover:bg-cyan-400/10 transition-all backdrop-blur-sm"
                >
                  Book / Contact
                </Link>
              </div>

              <div data-reveal className="mt-10 flex flex-wrap gap-2">
                {p.roles.map((role) => (
                  <span key={role} className="rounded-full border border-white/10 bg-black/25 backdrop-blur-sm px-3 py-1.5 text-[10px] sm:text-[11px] font-semibold tracking-[0.12em] uppercase text-white/70">
                    {role}
                  </span>
                ))}
              </div>
            </div>

            <div className="lg:col-span-4" data-reveal>
              <div className="glass glass-strong rounded-3xl p-5 sm:p-6 max-w-md ml-auto">
                <div className="flex items-center justify-between gap-4 mb-4">
                  <p className="font-mono-tech text-[10px] tracking-[0.3em] text-amber-300/90 uppercase">Latest Release</p>
                  <span className="inline-flex items-center gap-2 rounded-full bg-red-500/15 border border-red-400/30 px-2.5 py-1 text-[9px] font-bold tracking-[0.15em] text-red-200 uppercase">
                    <span className="h-1.5 w-1.5 rounded-full bg-red-400 animate-pulse" /> Out Now
                  </span>
                </div>
                <div className="flex gap-4">
                  <img src={featuredRelease.coverUrl} alt={featuredRelease.title} className="h-28 w-28 sm:h-32 sm:w-32 rounded-2xl object-cover border border-white/10 shadow-lg" />
                  <div className="min-w-0 flex-1">
                    <p className="font-display text-2xl font-800 text-white leading-tight">{featuredRelease.title}</p>
                    <p className="text-sm text-white/55 mt-1">{p.artistName} {featuredRelease.tracks[0]?.includes('feat.') ? '• ' + featuredRelease.tracks[0].split('(')[1]?.replace(')', '') : ''}</p>
                    <p className="font-mono-tech text-[10px] tracking-[0.2em] text-white/35 uppercase mt-3">{featuredRelease.type} • {featuredRelease.releaseDate} • {p.labelName}</p>
                    <div className="mt-4 flex items-center gap-2">
                      {featuredRelease.spotifyUrl && (
                        <a href={featuredRelease.spotifyUrl} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-full bg-[#1DB954] px-3 py-2 text-[10px] font-800 tracking-wider uppercase text-black hover:brightness-110 transition">
                          <Play size={12} className="fill-black" /> Spotify
                        </a>
                      )}
                      {featuredRelease.audiomackUrl && (
                        <a href={featuredRelease.audiomackUrl} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-3 py-2 text-[10px] font-bold tracking-wider uppercase text-white/80 hover:bg-white/10 transition">
                          More <ExternalLink size={11} />
                        </a>
                      )}
                    </div>
                  </div>
                </div>
                <div className="mt-5 pt-4 border-t border-white/10 flex items-end gap-1 h-10">
                  {[0.2,0.5,0.9,0.4,1,0.6,0.8,0.35,0.7,0.95,0.5,0.75,0.3,0.6,0.85,0.45].map((h, i) => (
                    <span
                      key={i}
                      className="eq-bar flex-1 rounded-full bg-gradient-to-t from-amber-500 to-cyan-300"
                      style={{ height: '100%', animationDelay: `${i * 0.06}s`, transform: `scaleY(${h})` }}
                    />
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="absolute bottom-4 left-1/2 -translate-x-1/2 z-10 hidden sm:flex flex-col items-center gap-2 text-white/35">
          <span className="font-mono-tech text-[9px] tracking-[0.35em] uppercase">Scroll</span>
          <span className="h-10 w-px bg-gradient-to-b from-amber-400/70 to-transparent" />
        </div>
      </section>

      {/* MARQUEE */}
      <div className="relative border-y border-white/10 bg-black/30 backdrop-blur-sm py-4 overflow-hidden">
        <div className="animate-marquee-left">
          {[...p.roles, ...p.aliases, p.labelName, 'Tucci Cyber Nation', 'Buloba Kampala Uganda', ...p.roles, ...p.aliases, p.labelName, 'Tucci Cyber Nation', 'Buloba Kampala Uganda'].map((item, i) => (
            <span key={i} className="mx-5 inline-flex items-center gap-5 text-[11px] sm:text-xs font-bold tracking-[0.28em] uppercase text-white/55">
              <span className="text-amber-400/80">★</span>
              {item}
            </span>
          ))}
        </div>
      </div>

      {/* STATS */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-14 sm:py-16">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {p.stats.map((s, i) => (
            <div key={i} data-reveal className="glass glass-strong rounded-2xl p-5 sm:p-6" style={{ transitionDelay: `${i * 80}ms` }}>
              <p className="font-display text-3xl sm:text-4xl font-800 text-white">{s.value}</p>
              <p className="mt-1 text-sm font-semibold text-amber-300/90">{s.label}</p>
              <p className="mt-2 text-xs text-white/45 leading-relaxed">{s.subtext}</p>
            </div>
          ))}
        </div>
      </section>


      {/* NFR ONLINE */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-10 sm:py-16">
        <div className="glass glass-strong liquid-border rounded-3xl p-7 sm:p-10 relative overflow-hidden">
          <div className="absolute -right-10 -top-16 h-64 w-64 rounded-full bg-cyan-400/10 blur-3xl" />
          <div className="grid lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-7">
              <p className="font-mono-tech text-[10px] tracking-[0.35em] text-cyan-300/85 uppercase inline-flex items-center gap-2">
                <Sparkles size={13} /> NFR Online • Live
              </p>
              <h2 className="mt-3 font-display text-3xl sm:text-4xl lg:text-5xl font-800 text-white leading-[1.02]">
                The NFR Player,<br /><span className="liquid-text">now on the web.</span>
              </h2>
              <p className="mt-4 max-w-xl text-white/60 leading-relaxed">
                Stream the online catalogue, read the NFR Wire, watch shorts and sign in with the same
                account you use in the app — all powered by NFR Troup's Supabase project.
              </p>
              <div className="mt-5 flex flex-wrap gap-2">
                {[
                  { icon: <Disc3 size={13} />, label: `${onlineMusic.data.length} tracks` },
                  { icon: <Newspaper size={13} />, label: `${onlineNews.data.length} stories` },
                  { icon: <Clapperboard size={13} />, label: `${onlineShorts.data.length} shorts` },
                ].map((s) => (
                  <span key={s.label} className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-black/25 px-3 py-1.5 text-[10px] font-bold uppercase tracking-[0.14em] text-white/65">
                    <span className="text-amber-300">{s.icon}</span> {s.label}
                  </span>
                ))}
              </div>
              <div className="mt-6 flex flex-wrap gap-3">
                <Link to="/online" className="glass-btn glass-btn-amber"><Play size={14} className="fill-current" /> Open NFR Online</Link>
                <Link to="/account" className="glass-btn"><UserRound size={14} /> {`Sign in / up`}</Link>
              </div>
            </div>
            <div className="lg:col-span-5 flex items-center justify-center min-h-[260px]">
              <Vinyl3D size={240} className="animate-float-slow" />
            </div>
          </div>
        </div>
      </section>

      {/* LATEST UPDATES */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-10 sm:py-14">
        <div className="flex items-end justify-between gap-6 flex-wrap mb-8">
          <SectionHeading eyebrow="What's New" title="Latest from the Wrld" sub="Fresh drops, moves and moments — music, socials and everything Tucci Wrld." />
          <Link to="/connect" className="inline-flex items-center gap-2 text-sm font-semibold text-amber-300 hover:text-amber-200">
            All links <ArrowRight size={16} />
          </Link>
        </div>
        <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
          {content.latestUpdates.slice(0, 3).map((u, i) => (
            <a key={u.id} href={u.linkUrl || '#'} target="_blank" rel="noreferrer" data-reveal className="group glass glass-strong rounded-2xl overflow-hidden flex flex-col" style={{ transitionDelay: `${i * 90}ms` }}>
              {u.imageUrl && (
                <div className="relative aspect-[16/10] overflow-hidden">
                  <img src={u.imageUrl} alt={u.title} className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105" />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0d0e14] via-transparent to-transparent" />
                  <span className="absolute top-3 left-3 rounded-full bg-black/55 backdrop-blur border border-white/10 px-2.5 py-1 text-[9px] font-bold tracking-[0.16em] uppercase text-amber-200">{u.tag}</span>
                </div>
              )}
              <div className="p-5 flex-1 flex flex-col">
                <div className="flex items-center gap-2 text-[10px] font-mono-tech tracking-[0.18em] text-white/40 uppercase">
                  <span className="text-cyan-300/80">{u.platform}</span>
                  <span>•</span>
                  <span>{u.date}</span>
                </div>
                <h3 className="mt-2 font-display text-xl font-700 text-white leading-tight group-hover:text-amber-200 transition-colors">{u.title}</h3>
                <p className="mt-2 text-sm text-white/60 leading-relaxed flex-1">{u.summary}</p>
                {u.linkLabel && (
                  <span className="mt-4 inline-flex items-center gap-2 text-xs font-bold tracking-[0.12em] uppercase text-amber-300">
                    {u.linkLabel} <ArrowRight size={14} className="transition-transform group-hover:translate-x-1" />
                  </span>
                )}
              </div>
            </a>
          ))}
        </div>
      </section>

      {/* MUSIC PREVIEW */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-10 sm:py-16">
        <div className="grid lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-5" data-reveal>
            <SectionHeading eyebrow="The Music" title="Real sound. Real story." sub="From the debut 'Freeman' to 'Self love' — Tucci Wrld blends underground hip-hop, trap and melodic Afro energy straight out of Buloba, Kampala." />
            <div className="mt-8 flex flex-wrap gap-3">
              {streamingLinks.map((s) => (
                <a key={s.id} href={s.url} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.03] px-4 py-2.5 text-xs font-semibold text-white/80 hover:border-white/25 hover:bg-white/[0.07] transition-all">
                  <span className="h-2 w-2 rounded-full" style={{ backgroundColor: s.accentColor }} />
                  {s.label}
                </a>
              ))}
            </div>
            <Link to="/music" className="mt-8 inline-flex items-center gap-2 rounded-full bg-white text-black px-5 py-3 text-sm font-800 tracking-[0.08em] uppercase hover:bg-amber-300 transition-colors">
              Open Full Discography <ArrowRight size={16} />
            </Link>
          </div>
          <div className="lg:col-span-7">
            <div className="glass glass-strong rounded-3xl p-4 sm:p-6" data-reveal>
              <div className="flex items-center justify-between mb-4">
                <p className="font-mono-tech text-[10px] tracking-[0.3em] text-white/45 uppercase">Top Tracks</p>
                <Music2 size={16} className="text-amber-400" />
              </div>
              <div className="space-y-2">
                {topTracks.map((t, i) => (
                  <a
                    key={t.id}
                    href={t.spotifyUrl || t.audiomackUrl || t.youtubeUrl || '#'}
                    target="_blank"
                    rel="noreferrer"
                    className="group flex items-center gap-4 rounded-xl border border-transparent hover:border-white/10 hover:bg-white/[0.03] px-3 py-3 transition-all"
                  >
                    <span className="w-6 text-center font-mono-tech text-xs text-white/30">{String(i + 1).padStart(2, '0')}</span>
                    <img src={t.coverUrl} alt={t.title} className="h-12 w-12 rounded-lg object-cover border border-white/10" />
                    <div className="min-w-0 flex-1">
                      <p className="font-semibold text-white truncate group-hover:text-amber-200 transition-colors">{t.title}</p>
                      <p className="text-xs text-white/45 truncate">{t.featuring ? `feat. ${t.featuring}` : t.genre || t.album}</p>
                    </div>
                    <span className="hidden sm:block text-xs text-white/35 font-mono-tech">{t.year}</span>
                    <span className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/10 bg-white/5 text-white/60 group-hover:text-amber-300 group-hover:border-amber-400/30 transition-all">
                      <Play size={14} className="ml-0.5" />
                    </span>
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* VIDEOS PREVIEW */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-10 sm:py-16">
        <div className="flex items-end justify-between gap-6 flex-wrap mb-8">
          <SectionHeading eyebrow="Watch" title="Videos & Visuals" sub="Music videos, freestyles, sessions and behind-the-scenes from the Tucci Wrld channel." />
          <Link to="/videos" className="inline-flex items-center gap-2 text-sm font-semibold text-amber-300 hover:text-amber-200">
            All videos <ArrowRight size={16} />
          </Link>
        </div>
        <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
          {latestVideos.map((v, i) => (
            <a key={v.id} href={v.url} target="_blank" rel="noreferrer" data-reveal className="group glass glass-strong rounded-2xl overflow-hidden" style={{ transitionDelay: `${i * 70}ms` }}>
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

      {/* BIO TEASER */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-10 sm:py-16">
        <div className="glass glass-strong rounded-3xl overflow-hidden" data-reveal>
          <div className="grid lg:grid-cols-2">
            <div className="relative min-h-[340px]">
              <img src={p.bannerImage} alt={p.artistName} className="absolute inset-0 h-full w-full object-cover" />
              <div className="absolute inset-0 bg-gradient-to-r from-transparent to-[#0d0e14]/40 lg:bg-gradient-to-t lg:from-[#0d0e14]/30 lg:to-transparent" />
              <div className="absolute bottom-4 left-4">
                <span className="inline-flex items-center gap-2 rounded-full bg-black/55 backdrop-blur border border-white/10 px-3 py-1.5 text-[10px] font-bold tracking-[0.16em] uppercase text-amber-200">
                  <MapPin size={12} /> {p.location}
                </span>
              </div>
            </div>
            <div className="p-7 sm:p-10 flex flex-col justify-center">
              <p className="font-mono-tech text-[11px] tracking-[0.35em] text-amber-300/85 uppercase mb-3">The Story</p>
              <h2 className="font-display text-3xl sm:text-4xl font-800 text-white leading-tight">
                More than an artist.
                <span className="block text-white/45">A whole Wrld.</span>
              </h2>
              <p className="mt-5 text-white/68 leading-relaxed">
                {p.fullBio[0]}
              </p>
              <div className="mt-6 flex flex-wrap gap-3">
                <div className="inline-flex items-center gap-2 rounded-xl border border-white/10 bg-white/[0.03] px-3 py-2 text-xs text-white/70"><Mic2 size={14} className="text-amber-400" /> Rapper / Singer</div>
                <div className="inline-flex items-center gap-2 rounded-xl border border-white/10 bg-white/[0.03] px-3 py-2 text-xs text-white/70"><Film size={14} className="text-cyan-400" /> Movie Actor</div>
                <div className="inline-flex items-center gap-2 rounded-xl border border-white/10 bg-white/[0.03] px-3 py-2 text-xs text-white/70"><Code2 size={14} className="text-green-400" /> Software Engineer</div>
              </div>
              <Link to="/bio" className="mt-8 inline-flex items-center gap-2 text-sm font-bold tracking-[0.08em] uppercase text-amber-300 hover:text-amber-200">
                Read Full Biography <ArrowRight size={16} />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* NFR TROUP / TEAM TEASER */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-10 sm:py-16">
        <div className="flex items-end justify-between gap-6 flex-wrap mb-8">
          <SectionHeading eyebrow="The Label" title="NFR Troup ©" sub="Founded by Tucci Wrld. Managed by Samuel Star. Powered by real producers and a real vision." />
          <Link to="/label" className="inline-flex items-center gap-2 text-sm font-semibold text-amber-300 hover:text-amber-200">
            Meet the team <ArrowRight size={16} />
          </Link>
        </div>
        <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
          {content.labelRoster.map((m, i) => (
            <div key={m.id} data-reveal className="glass glass-strong rounded-2xl p-5" style={{ transitionDelay: `${i * 80}ms` }}>
              <div className="flex items-center gap-4">
                <img src={m.avatarUrl || p.secondaryPortrait} alt={m.name} className="h-14 w-14 rounded-2xl object-cover border border-white/10" />
                <div className="min-w-0">
                  <p className="font-display text-lg font-700 text-white leading-tight truncate">{m.name}</p>
                  {m.aka && <p className="text-xs text-amber-300/85">aka {m.aka}</p>}
                </div>
              </div>
              <span className="mt-4 inline-block rounded-full border border-amber-400/25 bg-amber-400/10 px-2.5 py-1 text-[9px] font-bold tracking-[0.16em] text-amber-200 uppercase">{m.badge}</span>
              <p className="mt-3 text-sm text-white/55 leading-relaxed">{m.role}</p>
            </div>
          ))}
        </div>
      </section>

      {/* TECH TEASER */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-10 sm:py-16">
        <div className="glass glass-strong rounded-3xl p-7 sm:p-10 relative overflow-hidden" data-reveal>
          <div className="absolute -right-16 -top-16 h-64 w-64 rounded-full bg-cyan-400/10 blur-3xl" />
          <div className="absolute -left-10 -bottom-16 h-56 w-56 rounded-full bg-amber-400/10 blur-3xl" />
          <div className="relative grid lg:grid-cols-2 gap-8 items-center">
            <div>
              <p className="font-mono-tech text-[11px] tracking-[0.35em] text-cyan-300/85 uppercase mb-3 flex items-center gap-3"><span className="inline-block h-px w-8 bg-cyan-400/70" />Tucci Cyber Nation</p>
              <h2 className="font-display text-3xl sm:text-4xl font-800 text-white leading-tight">
                He codes the future too.
              </h2>
              <p className="mt-4 text-white/65 leading-relaxed max-w-xl">
                Beyond the mic and the screen, Tucci Wrld is a software engineer building OS projects, AI tools, apps and games under <span className="text-cyan-300 font-semibold">Tucci Cyber Nation</span> — proving the Wrld is bigger than music.
              </p>
              <div className="mt-6 flex flex-wrap gap-2">
                {content.techProjects.filter(p => p.featured).map((t) => (
                  <a key={t.id} href={t.repoUrl} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-full border border-cyan-400/20 bg-cyan-400/5 px-3 py-2 text-[11px] font-semibold text-cyan-100 hover:bg-cyan-400/10 transition-all">
                    <Code2 size={13} /> {t.name}
                  </a>
                ))}
              </div>
              <Link to="/tech" className="mt-8 inline-flex items-center gap-2 text-sm font-bold tracking-[0.08em] uppercase text-cyan-300 hover:text-cyan-200">
                Explore Tech Projects <ArrowRight size={16} />
              </Link>
            </div>
            <div className="font-mono-tech text-[12px] leading-relaxed text-white/70 bg-black/30 border border-white/10 rounded-2xl p-5 sm:p-6">
              <div className="flex items-center gap-2 mb-4 text-white/35">
                <span className="h-2.5 w-2.5 rounded-full bg-red-400/70" />
                <span className="h-2.5 w-2.5 rounded-full bg-amber-400/70" />
                <span className="h-2.5 w-2.5 rounded-full bg-green-400/70" />
                <span className="ml-2 text-[10px] tracking-[0.2em] uppercase">tucci-cyber-nation</span>
              </div>
              <p><span className="text-cyan-300">const</span> <span className="text-amber-200">tucciWrld</span> = {'{'}</p>
              <p className="pl-4">name: <span className="text-green-300">"Wanyoto Emmanuel Tucci"</span>,</p>
              <p className="pl-4">from: <span className="text-green-300">"Buloba, Kampala, Uganda"</span>,</p>
              <p className="pl-4">roles: [<span className="text-green-300">"Rapper"</span>, <span className="text-green-300">"Actor"</span>, <span className="text-green-300">"Engineer"</span>],</p>
              <p className="pl-4">label: <span className="text-green-300">"NFR Troup ©"</span>,</p>
              <p className="pl-4">mission: <span className="text-green-300">"Build the Wrld."</span>,</p>
              <p>{'}'};</p>
              <p className="mt-3 text-white/35">// no fake energy. just real art + real code.</p>
            </div>
          </div>
        </div>
      </section>

      {/* CONNECT CTA */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-10 sm:py-20">
        <div className="relative rounded-3xl overflow-hidden border border-amber-400/20" data-reveal>
          <div className="absolute inset-0 bg-gradient-to-r from-amber-500/15 via-[#0d0e14] to-cyan-500/10" />
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,rgba(245,158,11,0.22),transparent_45%)]" />
          <div className="relative px-6 py-12 sm:px-12 sm:py-16 text-center">
            <p className="font-mono-tech text-[11px] tracking-[0.35em] text-amber-300/85 uppercase mb-4 inline-flex items-center gap-3"><Sparkles size={14} /> Join The Wrld</p>
            <h2 className="font-display text-3xl sm:text-5xl lg:text-6xl font-800 text-white leading-[0.95] tracking-tight">
              TAP IN WITH <span className="animate-gradient-text">TUCCI WRLD</span>
            </h2>
            <p className="mt-5 max-w-2xl mx-auto text-white/65 text-base sm:text-lg leading-relaxed">
              Stream the music, watch the visuals, follow the journey — and for bookings, features or acting roles, reach out to NFR Troup ©.
            </p>
            <div className="mt-8 flex flex-wrap justify-center gap-3">
              <Link to="/connect" className="inline-flex items-center gap-2 rounded-full bg-amber-400 px-7 py-3.5 text-sm font-800 tracking-[0.1em] uppercase text-black hover:bg-amber-300 transition-all">
                All Social Links <ArrowRight size={16} />
              </Link>
              <a href={`mailto:${p.email}`} className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/5 px-7 py-3.5 text-sm font-bold tracking-[0.1em] uppercase text-white hover:bg-white/10 transition-all">
                {p.email}
              </a>
            </div>
            <div className="mt-8 flex flex-wrap justify-center gap-3">
              {socialLinks.map((s) => (
                <a key={s.id} href={s.url} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-black/20 px-4 py-2 text-[11px] font-semibold text-white/70 hover:text-white hover:border-white/25 transition-all">
                  <span className="h-1.5 w-1.5 rounded-full" style={{ backgroundColor: s.accentColor }} /> {s.label}
                </a>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
