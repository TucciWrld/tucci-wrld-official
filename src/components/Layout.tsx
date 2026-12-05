import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { Menu, X, ArrowUp, Mail } from 'lucide-react';
import { cn, PlatformMark } from './ui';
import { content } from '../data/content';

const NAV = [
  { to: '/', label: 'Home' },
  { to: '/music', label: 'Music' },
  { to: '/videos', label: 'Videos' },
  { to: '/bio', label: 'Bio' },
  { to: '/acting', label: 'Acting' },
  { to: '/gallery', label: 'Gallery' },
  { to: '/nfr-troup', label: 'NFR Troup' },
  { to: '/tech', label: 'Tech' },
  { to: '/latest', label: 'Latest' },
  { to: '/links', label: 'Links' },
];

function ScrollProgress() {
  const [progress, setProgress] = useState(0);
  useEffect(() => {
    const onScroll = () => {
      const height = document.documentElement.scrollHeight - window.innerHeight;
      setProgress(height > 0 ? (window.scrollY / height) * 100 : 0);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);
  return (
    <div className="fixed left-0 top-0 z-[60] h-[2px] w-full bg-transparent">
      <div
        className="h-full bg-gradient-to-r from-amber-500 via-orange-500 to-sky-400 transition-[width] duration-150"
        style={{ width: `${progress}%` }}
      />
    </div>
  );
}

export function Layout({ children }: { children: React.ReactNode }) {
  const [open, setOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    setOpen(false);
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
  }, [location.pathname]);

  return (
    <div className="min-h-screen bg-[#060609] text-[#f8f5ef]">
      <ScrollProgress />
      <div className="pointer-events-none fixed inset-0 z-0 grain-overlay opacity-40" aria-hidden="true" />

      <header className="sticky top-0 z-50 border-b border-white/8 bg-[#060609]/80 backdrop-blur-xl">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-5 py-3 sm:px-8">
          <Link to="/" className="group flex items-center gap-3">
            <span className="relative flex h-10 w-10 items-center justify-center rounded-xl border border-amber-400/40 bg-gradient-to-br from-amber-500/25 to-sky-500/10">
              <span className="font-display text-sm font-extrabold tracking-tight text-amber-300">TW</span>
            </span>
            <span className="leading-none">
              <span className="font-display block text-sm font-extrabold uppercase tracking-[0.16em] text-[#f8f5ef]">
                Tucci Wrld
              </span>
              <span className="font-mono-tech mt-1 block text-[9px] uppercase tracking-[0.28em] text-[#a1a1b2]">
                NFR Troup ©
              </span>
            </span>
          </Link>

          <nav className="hidden items-center gap-1 lg:flex" aria-label="Primary">
            {NAV.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === '/'}
                className={({ isActive }) =>
                  cn(
                    'rounded-full px-3 py-2 font-mono-tech text-[10px] uppercase tracking-[0.18em] transition-colors',
                    isActive
                      ? 'bg-amber-400/15 text-amber-300'
                      : 'text-[#a1a1b2] hover:bg-white/5 hover:text-[#f8f5ef]',
                  )
                }
              >
                {item.label}
              </NavLink>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            <a
              href="https://open.spotify.com/artist/6qNRuNHSUr6OQwulCmLykn"
              target="_blank"
              rel="noreferrer noopener"
              className="hidden items-center gap-2 rounded-full bg-gradient-to-r from-amber-500 to-orange-600 px-4 py-2 font-mono-tech text-[10px] uppercase tracking-[0.18em] text-black transition-transform hover:scale-[1.03] sm:inline-flex"
            >
              Listen
            </a>
            <button
              type="button"
              onClick={() => setOpen((value) => !value)}
              className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-white/5 text-[#f8f5ef] lg:hidden"
              aria-label={open ? 'Close menu' : 'Open menu'}
              aria-expanded={open}
            >
              {open ? <X size={18} /> : <Menu size={18} />}
            </button>
          </div>
        </div>

        {open ? (
          <nav className="border-t border-white/8 bg-[#060609] px-5 pb-5 pt-2 lg:hidden" aria-label="Mobile">
            <div className="grid grid-cols-2 gap-1">
              {NAV.map((item) => (
                <NavLink
                  key={item.to}
                  to={item.to}
                  end={item.to === '/'}
                  className={({ isActive }) =>
                    cn(
                      'rounded-xl px-3 py-3 font-mono-tech text-[11px] uppercase tracking-[0.16em]',
                      isActive ? 'bg-amber-400/15 text-amber-300' : 'text-[#a1a1b2] hover:bg-white/5',
                    )
                  }
                >
                  {item.label}
                </NavLink>
              ))}
            </div>
          </nav>
        ) : null}
      </header>

      <main className="relative z-10">{children}</main>

      <footer className="relative z-10 mt-20 border-t border-white/8 bg-[#08080d]">
        <div className="mx-auto grid max-w-6xl gap-10 px-5 py-12 sm:px-8 md:grid-cols-[1.2fr_1fr_1fr]">
          <div>
            <p className="font-display text-lg font-extrabold uppercase tracking-[0.14em] text-[#f8f5ef]">
              Tucci Wrld
            </p>
            <p className="mt-3 max-w-sm text-sm leading-relaxed text-[#a1a1b2]">
              Ugandan underground hip-hop artist, actor and software engineer. Founder of NFR Troup ©.
            </p>
            <a
              href="mailto:tucciwrld@atomicmail.io"
              className="mt-4 inline-flex items-center gap-2 rounded-full border border-amber-400/30 bg-amber-400/10 px-4 py-2 font-mono-tech text-[10px] uppercase tracking-[0.16em] text-amber-300"
            >
              <Mail size={13} /> tucciwrld@atomicmail.io
            </a>
          </div>

          <div>
            <p className="font-mono-tech text-[10px] uppercase tracking-[0.24em] text-amber-400/80">Explore</p>
            <ul className="mt-4 grid grid-cols-2 gap-2">
              {NAV.map((item) => (
                <li key={item.to}>
                  <Link
                    to={item.to}
                    className="text-sm text-[#a1a1b2] transition-colors hover:text-[#f8f5ef]"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="font-mono-tech text-[10px] uppercase tracking-[0.24em] text-amber-400/80">Elsewhere</p>
            <ul className="mt-4 space-y-2">
              {content.socials.slice(0, 7).map((social) => (
                <li key={social.id}>
                  <a
                    href={social.url}
                    target={social.url.startsWith('mailto:') ? undefined : '_blank'}
                    rel="noreferrer noopener"
                    className="inline-flex items-center gap-2 text-sm text-[#a1a1b2] transition-colors hover:text-[#f8f5ef]"
                  >
                    <PlatformMark platform={social.platform} size={16} />
                    {social.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="border-t border-white/8">
          <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-3 px-5 py-6 sm:flex-row sm:items-center sm:px-8">
            <p className="font-mono-tech text-[10px] uppercase tracking-[0.2em] text-[#6f7080]">
              © {new Date().getFullYear()} Tucci Wrld · NFR Troup © · All rights reserved
            </p>
            <button
              type="button"
              onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
              className="inline-flex items-center gap-2 font-mono-tech text-[10px] uppercase tracking-[0.2em] text-[#a1a1b2] hover:text-amber-300"
            >
              Back to top <ArrowUp size={13} />
            </button>
          </div>
        </div>
      </footer>
    </div>
  );
}
