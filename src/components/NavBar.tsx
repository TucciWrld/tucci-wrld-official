import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { Menu, X, ExternalLink } from 'lucide-react';
import { useContent } from '../context/ContentContext';

const navItems = [
  { to: '/', label: 'Home' },
  { to: '/music', label: 'Music' },
  { to: '/online', label: 'Online' },
  { to: '/videos', label: 'Videos' },
  { to: '/gallery', label: 'Gallery' },
  { to: '/bio', label: 'Bio' },
  { to: '/label', label: 'NFR Troup' },
  { to: '/acting', label: 'Acting' },
  { to: '/tech', label: 'Tech' },
  { to: '/account', label: 'Account' },
];

export function NavBar() {
  const { content } = useContent();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    setOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled ? 'bg-[#060609]/78 backdrop-blur-xl border-b border-white/10 shadow-[0_10px_40px_rgba(0,0,0,0.35)]' : 'bg-transparent border-b border-transparent'
      }`}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8 h-[72px]">
        <Link to="/" className="group flex items-center gap-3 min-w-0">
          <div className="relative h-10 w-10 overflow-hidden rounded-xl border border-amber-400/40 bg-black/40">
            <img src={content.profile.secondaryPortrait} alt="Tucci Wrld" className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110" />
            <span className="absolute inset-0 ring-1 ring-inset ring-white/10 rounded-xl" />
          </div>
          <div className="leading-none min-w-0">
            <p className="font-display text-[15px] sm:text-base font-800 tracking-[0.22em] text-white truncate">
              TUCCI <span className="text-amber-400">WRLD</span>
            </p>
            <p className="mt-1 font-mono-tech text-[9px] tracking-[0.28em] text-white/45 uppercase">NFR Troup © / Official</p>
          </div>
        </Link>

        <nav className="hidden xl:flex items-center gap-1">
          {navItems.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.to === '/'}
              className={({ isActive }) =>
                `px-2.5 py-2 text-[11px] font-semibold tracking-[0.12em] uppercase transition-colors relative ${
                  isActive ? 'text-amber-300' : 'text-white/70 hover:text-white'
                }`
              }
            >
              {({ isActive }) => (
                <>
                  {item.label}
                  {isActive && <span className="absolute left-3 right-3 -bottom-[1px] h-[2px] rounded-full bg-gradient-to-r from-amber-400 to-cyan-400" />}
                </>
              )}
            </NavLink>
          ))}
        </nav>

        <div className="hidden md:flex items-center gap-3">
          <a
            href={content.socials.find((s) => s.platform === 'spotify')?.url || 'https://open.spotify.com/artist/6qNRuNHSUr6OQwulCmLykn'}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 rounded-full border border-amber-400/40 bg-amber-400/10 px-4 py-2 text-[11px] font-bold tracking-[0.16em] uppercase text-amber-200 hover:bg-amber-400 hover:text-black transition-all"
          >
            <span className="inline-block h-1.5 w-1.5 rounded-full bg-amber-300 animate-pulse" />
            Listen Now
            <ExternalLink size={13} />
          </a>
        </div>

        <button
          aria-label="Open menu"
          onClick={() => setOpen((v) => !v)}
          className="xl:hidden inline-flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-white/5 text-white hover:bg-white/10"
        >
          {open ? <X size={20} /> : <Menu size={20} />}
        </button>
      </div>

      {/* Mobile menu */}
      <div
        className={`xl:hidden overflow-hidden transition-all duration-300 border-t border-white/10 bg-[#060609]/95 backdrop-blur-xl ${
          open ? 'max-h-[520px]' : 'max-h-0 border-transparent'
        }`}
      >
        <nav className="px-4 sm:px-6 py-4 grid grid-cols-2 sm:grid-cols-3 gap-1">
          {navItems.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.to === '/'}
              className={({ isActive }) =>
                `rounded-lg px-3 py-3 text-[12px] font-semibold tracking-[0.14em] uppercase ${
                  isActive ? 'bg-amber-400/10 text-amber-300 border border-amber-400/20' : 'text-white/75 hover:bg-white/5 hover:text-white border border-transparent'
                }`
              }
            >
              {item.label}
            </NavLink>
          ))}
        </nav>
        <div className="px-4 sm:px-6 pb-5">
          <a
            href={content.socials.find((s) => s.platform === 'spotify')?.url || 'https://open.spotify.com/artist/6qNRuNHSUr6OQwulCmLykn'}
            target="_blank"
            rel="noreferrer"
            className="inline-flex w-full items-center justify-center gap-2 rounded-xl border border-amber-400/40 bg-amber-400/10 px-4 py-3 text-[12px] font-bold tracking-[0.16em] uppercase text-amber-200"
          >
            Listen on Spotify <ExternalLink size={14} />
          </a>
        </div>
      </div>
    </header>
  );
}
