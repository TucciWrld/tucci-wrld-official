import { Link } from 'react-router-dom';
import { Play, Radio, Newspaper, Clapperboard, UserRound, ArrowRight, Sparkles, Disc3, Plus, Signal, ExternalLink } from 'lucide-react';
import { useOnlineMusic, useOnlineNews, useOnlineShorts } from './useNfrFeed';
import { usePlayer } from '../context/PlayerContext';
import { useAuth } from '../context/AuthContext';
import { Vinyl3D, Tilt } from '../components/Scene3D';
import { useReveal } from '../hooks/useReveal';

export default function OnlineHub() {
  useReveal();
  const music = useOnlineMusic();
  const news = useOnlineNews();
  const shorts = useOnlineShorts();
  const player = usePlayer();
  const { session } = useAuth();

  const tracks = music.data.slice(0, 6);
  const topNews = news.data.slice(0, 3);
  const reels = shorts.data.slice(0, 3);

  const liveBadge = music.live || news.live || shorts.live;

  return (
    <div className="pt-28 pb-24">
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-7">
            <div className="inline-flex items-center gap-2 rounded-full glass px-4 py-2 text-[10px] font-mono-tech tracking-[0.22em] uppercase text-white/70 mb-6">
              <span className={`h-2 w-2 rounded-full ${liveBadge ? 'bg-emerald-400 animate-pulse' : 'bg-amber-400'}`} />
              {liveBadge ? 'Live from Supabase' : 'NFR Online'}
              <span className="text-white/25">|</span>
              <span className="text-amber-300/90">NFR Troup ©</span>
            </div>
            <h1 className="font-display font-800 tracking-tight leading-[0.9] text-[clamp(2.8rem,8vw,6.2rem)] text-white">
              NFR <span className="liquid-text">ONLINE</span>
            </h1>
            <p className="mt-5 max-w-2xl text-white/65 text-base sm:text-lg leading-relaxed">
              The NFR Player experience, rebuilt for the web. Stream the online catalogue, read the latest
              NFR Wire news, watch shorts, and sign in to your listener account — all inside Tucci Wrld© 2027.
            </p>
            <div className="mt-7 flex flex-wrap gap-3">
              <Link to="/online/music" className="glass-btn glass-btn-amber"><Play size={15} className="fill-current" /> Open Music</Link>
              <Link to="/online/news" className="glass-btn"><Newspaper size={15} /> NFR Wire</Link>
              <Link to="/account" className="glass-btn">
                <UserRound size={15} /> {session ? 'My Account' : 'Sign In / Up'}
              </Link>
            </div>

            <div className="mt-9 grid grid-cols-2 sm:grid-cols-4 gap-3">
              {[
                { icon: <Disc3 size={16} />, label: 'Tracks', value: music.data.length },
                { icon: <Newspaper size={16} />, label: 'News', value: news.data.length },
                { icon: <Clapperboard size={16} />, label: 'Shorts', value: shorts.data.length },
                { icon: <Signal size={16} />, label: 'Status', value: liveBadge ? 'LIVE' : 'CACHE' },
              ].map((s, i) => (
                <div key={i} className="glass rounded-2xl px-4 py-3">
                  <div className="flex items-center gap-2 text-amber-300/90">{s.icon}<span className="font-mono-tech text-[9px] tracking-[0.2em] uppercase text-white/40">{s.label}</span></div>
                  <p className="mt-1 font-display text-2xl font-800 text-white">{s.value}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-5 relative flex items-center justify-center min-h-[340px]">
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_45%,rgba(245,158,11,0.16),transparent_60%)]" />
            <Vinyl3D size={300} className="animate-float-slow" />
            <div className="absolute bottom-2 right-4 glass rounded-2xl px-4 py-3">
              <p className="font-mono-tech text-[9px] tracking-[0.22em] uppercase text-white/40">Now playing</p>
              <p className="text-sm font-semibold text-white/90">{player.current ? player.current.title : 'Pick a track'}</p>
            </div>
          </div>
        </div>
      </section>

      {/* Quick features */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 mt-14">
        <div className="grid sm:grid-cols-2 xl:grid-cols-4 gap-4">
          {[
            { to: '/online/music', icon: <Disc3 size={20} />, title: 'Music Clone', text: 'The full online_music catalogue with a real web player.' },
            { to: '/online/news', icon: <Newspaper size={20} />, title: 'NFR Wire', text: 'music_news stories, releases and artist spotlights.' },
            { to: '/online/shorts', icon: <Clapperboard size={20} />, title: 'Shorts', text: 'Vertical videos from the NFR Player feed, playable here.' },
            { to: '/account', icon: <UserRound size={20} />, title: 'Accounts', text: 'Sign up or sign in with Supabase auth and keep your session.' },
          ].map((f, i) => (
            <Tilt key={f.to}>
              <Link to={f.to} data-reveal className="glass glass-strong liquid-border block rounded-3xl p-5 h-full group" style={{ transitionDelay: `${i * 60}ms` }}>
                <div className="flex items-center justify-between">
                  <span className="inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-amber-400/12 border border-amber-400/20 text-amber-300">{f.icon}</span>
                  <ArrowRight size={16} className="text-white/25 group-hover:text-amber-300 group-hover:translate-x-1 transition-all" />
                </div>
                <p className="mt-4 font-display text-xl font-700 text-white">{f.title}</p>
                <p className="mt-1 text-sm text-white/55 leading-relaxed">{f.text}</p>
              </Link>
            </Tilt>
          ))}
        </div>
      </section>

      {/* Music preview */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 mt-14">
        <div className="flex items-end justify-between gap-4 mb-5">
          <div>
            <p className="font-mono-tech text-[10px] tracking-[0.3em] text-amber-300/80 uppercase mb-1">Streaming now</p>
            <h2 className="font-display text-2xl sm:text-3xl font-800 text-white">Online catalogue</h2>
          </div>
          <Link to="/online/music" className="text-sm font-semibold text-amber-300 hover:text-amber-200 inline-flex items-center gap-1">All tracks <ArrowRight size={15} /></Link>
        </div>

        {music.loading && <SkeletonRows />}
        {!music.loading && music.error && <p className="text-sm text-amber-300/80">{music.error}</p>}

        <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
          {tracks.map((t, i) => (
            <button
              key={t.id}
              data-reveal
              onClick={() => t.audio && player.play({ id: t.id, title: t.title, artist: t.artist, cover: t.cover, audio: t.audio, spotify: t.spotify, mv: t.mv }, tracks.filter((x) => x.audio).map((x) => ({ id: x.id, title: x.title, artist: x.artist, cover: x.cover, audio: x.audio!, spotify: x.spotify, mv: x.mv })))}
              className="glass glass-strong rounded-2xl p-3 flex items-center gap-3 text-left group hover:border-amber-400/35 transition-colors"
              style={{ transitionDelay: `${i * 40}ms` }}
            >
              <div className="relative h-14 w-14 flex-shrink-0 overflow-hidden rounded-xl border border-white/15">
                {t.cover ? <img src={t.cover} alt={t.title} className="h-full w-full object-cover" loading="lazy" /> : <div className="h-full w-full bg-white/5" />}
                <span className="absolute inset-0 flex items-center justify-center bg-black/35 opacity-0 group-hover:opacity-100 transition-opacity">
                  <Play size={16} className="fill-white text-white" />
                </span>
              </div>
              <div className="min-w-0 flex-1">
                <p className="truncate text-sm font-semibold text-white group-hover:text-amber-200">{t.title}</p>
                <p className="truncate text-[11px] text-white/45">{t.artist}</p>
              </div>
              <span className="text-[9px] font-mono-tech uppercase tracking-[0.16em] text-white/30">{new Date(t.createdAt).getFullYear() || 'NFR'}</span>
            </button>
          ))}
        </div>
        {!music.loading && !tracks.length && !music.error && (
          <p className="text-sm text-white/50">No online tracks yet. Add rows to <span className="font-mono-tech text-white/70">online_music</span> in Supabase.</p>
        )}
      </section>

      {/* News + shorts preview */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 mt-14 grid lg:grid-cols-12 gap-6">
        <div className="lg:col-span-7">
          <div className="flex items-end justify-between gap-4 mb-5">
            <h2 className="font-display text-2xl sm:text-3xl font-800 text-white flex items-center gap-3"><Radio size={20} className="text-cyan-300" /> NFR Wire</h2>
            <Link to="/online/news" className="text-sm font-semibold text-amber-300 hover:text-amber-200">All news</Link>
          </div>
          <div className="space-y-3">
            {topNews.map((n) => (
              <article key={n.id} data-reveal className="glass rounded-2xl overflow-hidden flex gap-4 p-3">
                {n.image && <img src={n.image} alt={n.title} className="h-24 w-28 sm:h-28 sm:w-36 rounded-xl object-cover border border-white/10 flex-shrink-0" loading="lazy" />}
                <div className="min-w-0 py-1">
                  <p className="font-mono-tech text-[9px] tracking-[0.18em] uppercase text-cyan-300/80">{n.category} • {n.source}</p>
                  <h3 className="mt-1 font-display text-lg font-700 text-white leading-snug line-clamp-2">{n.title}</h3>
                  <p className="mt-1 text-xs text-white/50 line-clamp-2">{n.body}</p>
                </div>
              </article>
            ))}
            {!topNews.length && !news.loading && <p className="text-sm text-white/50">No news yet.</p>}
          </div>
        </div>

        <div className="lg:col-span-5">
          <div className="flex items-end justify-between gap-4 mb-5">
            <h2 className="font-display text-2xl sm:text-3xl font-800 text-white flex items-center gap-3"><Clapperboard size={20} className="text-fuchsia-300" /> Shorts</h2>
            <Link to="/online/shorts" className="text-sm font-semibold text-amber-300 hover:text-amber-200">All</Link>
          </div>
          <div className="grid grid-cols-3 gap-2">
            {reels.map((s) => (
              <button key={s.id} data-reveal onClick={() => s.videoUrl && player.openVideo({ url: s.videoUrl, title: s.title, poster: s.thumbnail, vertical: true })} className="group relative aspect-[9/16] overflow-hidden rounded-2xl border border-white/10 bg-white/5">
                {s.thumbnail && <img src={s.thumbnail} alt={s.title} className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105" loading="lazy" />}
                <span className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
                <span className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity"><span className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-amber-400 text-black"><Play size={15} className="ml-0.5 fill-black" /></span></span>
                <span className="absolute bottom-2 left-2 right-2 text-[10px] font-semibold text-white line-clamp-2">{s.title}</span>
              </button>
            ))}
          </div>
          {!reels.length && !shorts.loading && <p className="text-sm text-white/50">No shorts yet.</p>}
        </div>
      </section>

      {/* CTA */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 mt-16">
        <div className="glass glass-strong liquid-border rounded-3xl p-8 sm:p-12 text-center relative overflow-hidden">
          <div className="absolute -top-20 left-1/2 -translate-x-1/2 h-64 w-64 rounded-full bg-amber-400/15 blur-3xl" />
          <p className="font-mono-tech text-[10px] tracking-[0.35em] text-amber-300/90 uppercase inline-flex items-center gap-2"><Sparkles size={13} /> NFR Troup © • Tucci Wrld© 2027</p>
          <h2 className="mt-3 font-display text-3xl sm:text-5xl font-800 text-white">The app, now on the web.</h2>
          <p className="mt-3 max-w-2xl mx-auto text-white/60">Music, news, shorts and accounts — powered by the same Supabase project as NFR Player.</p>
          <div className="mt-6 flex flex-wrap justify-center gap-3">
            <Link to="/online/music" className="glass-btn glass-btn-amber"><Play size={15} className="fill-current" /> Start listening</Link>
            <Link to="/account" className="glass-btn"><Plus size={15} /> Create account</Link>
            <a href="https://github.com/TucciWrld/NFR-Earth-OS" target="_blank" rel="noreferrer" className="glass-btn">NFR Earth OS <ExternalLink size={13} /></a>
          </div>
        </div>
      </section>
    </div>
  );
}

function SkeletonRows() {
  return (
    <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
      {Array.from({ length: 6 }).map((_, i) => (
        <div key={i} className="glass rounded-2xl p-3 flex items-center gap-3 animate-pulse">
          <div className="h-14 w-14 rounded-xl bg-white/10" />
          <div className="flex-1 space-y-2">
            <div className="h-3 w-3/4 rounded bg-white/10" />
            <div className="h-2 w-1/2 rounded bg-white/5" />
          </div>
        </div>
      ))}
    </div>
  );
}
