import { Link } from 'react-router-dom';
import { Mail, MapPin, ArrowUpRight } from 'lucide-react';
import { useContent } from '../context/ContentContext';

const quickLinks = [
  { to: '/online', label: 'NFR Online' },
  { to: '/online/music', label: 'Online Music' },
  { to: '/online/news', label: 'NFR Wire' },
  { to: '/online/shorts', label: 'Shorts' },
  { to: '/account', label: 'Account' },
  { to: '/music', label: 'Music' },
  { to: '/videos', label: 'Videos' },
  { to: '/gallery', label: 'Gallery' },
  { to: '/bio', label: 'Biography' },
  { to: '/label', label: 'NFR Troup ©' },
  { to: '/connect', label: 'Connect' },
  { to: '/admin', label: 'Admin / Edit' },
];

export function Footer() {
  const { content } = useContent();
  const p = content.profile;
  const socials = content.socials.filter((s) => s.featured);

  return (
    <footer className="relative border-t border-white/10 bg-[#040406]/80 backdrop-blur-sm">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <div className="flex items-center gap-4">
              <img src={p.secondaryPortrait} alt={p.artistName} className="h-16 w-16 rounded-2xl object-cover border border-amber-400/30" />
              <div>
                <p className="font-display text-2xl font-800 tracking-[0.18em] text-white">
                  TUCCI <span className="text-amber-400">WRLD</span>
                </p>
                <p className="font-mono-tech text-[10px] tracking-[0.28em] text-white/45 uppercase mt-1">NFR Troup © • Tucci Cyber Nation</p>
              </div>
            </div>
            <p className="mt-5 text-sm leading-relaxed text-white/65 max-w-md">
              {p.shortBio}
            </p>
            <div className="mt-5 flex flex-col gap-2 text-sm text-white/70">
              <a href={`mailto:${p.email}`} className="inline-flex items-center gap-2 hover:text-amber-300 transition-colors">
                <Mail size={15} className="text-amber-400" /> {p.email}
              </a>
              <p className="inline-flex items-center gap-2">
                <MapPin size={15} className="text-cyan-400" /> {p.location}
              </p>
            </div>
          </div>

          <div className="lg:col-span-3">
            <p className="font-mono-tech text-[10px] tracking-[0.3em] text-amber-300/80 uppercase mb-4">Navigate</p>
            <ul className="grid grid-cols-2 gap-y-2 gap-x-4">
              {quickLinks.map((l) => (
                <li key={l.to}>
                  <Link to={l.to} className="text-sm text-white/65 hover:text-white transition-colors inline-flex items-center gap-1">
                    <span className="text-amber-400/60">/</span> {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-4">
            <p className="font-mono-tech text-[10px] tracking-[0.3em] text-amber-300/80 uppercase mb-4">Stream & Follow</p>
            <div className="flex flex-wrap gap-2">
              {socials.map((s) => (
                <a
                  key={s.id}
                  href={s.url}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.03] px-3 py-2 text-[11px] font-semibold tracking-wide text-white/75 hover:text-white hover:border-amber-400/40 hover:bg-amber-400/10 transition-all"
                >
                  <span className="h-1.5 w-1.5 rounded-full" style={{ backgroundColor: s.accentColor }} />
                  {s.label}
                  <ArrowUpRight size={12} className="text-white/40" />
                </a>
              ))}
            </div>
            <div className="mt-6 glass glass-strong rounded-2xl p-4">
              <p className="font-mono-tech text-[10px] tracking-[0.25em] text-cyan-300/80 uppercase">Bookings & Management</p>
              <p className="mt-2 text-sm text-white/80">
                <span className="text-white font-semibold">{p.manager.name}</span>{' '}
                <span className="text-amber-300">aka {p.manager.aka}</span>
              </p>
              <p className="text-xs text-white/50 mt-1">{p.manager.role} — {p.labelName}</p>
              <a href={`mailto:${p.email}`} className="mt-3 inline-flex items-center gap-2 text-xs font-semibold text-amber-300 hover:text-amber-200">
                {p.email} <ArrowUpRight size={13} />
              </a>
            </div>
          </div>
        </div>

        <div className="mt-10 pt-6 border-t border-white/10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <p className="text-xs text-white/40">
            © 2027 {p.artistName} / {p.legalName}. {p.labelName}. All rights reserved.
          </p>
          <p className="font-mono-tech text-[10px] tracking-[0.2em] text-white/30 uppercase">
            Tucci Wrld© 2027 • Buloba, Kampala, Uganda
          </p>
        </div>
      </div>
    </footer>
  );
}
