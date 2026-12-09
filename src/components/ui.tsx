import { useEffect, useRef, useState, type ReactNode } from 'react';
import {
  Youtube,
  Instagram,
  Github,
  Facebook,
  Mail,
  Music2,
  Headphones,
  Radio,
  MessageCircle,
  type LucideIcon,
} from 'lucide-react';
import type { PlatformId } from '../types/content';

export function cn(...parts: Array<string | false | null | undefined>): string {
  return parts.filter(Boolean).join(' ');
}

export const platformIcons: Record<PlatformId, LucideIcon> = {
  youtube: Youtube,
  instagram: Instagram,
  github: Github,
  facebook: Facebook,
  email: Mail,
  spotify: Music2,
  appleMusic: Headphones,
  tidal: Radio,
  audiomack: Radio,
  tiktok: Music2,
  threads: MessageCircle,
  whatsapp: MessageCircle,
};

export function PlatformMark({ platform, size = 20 }: { platform: PlatformId; size?: number }) {
  const Icon = platformIcons[platform];
  if (platform === 'spotify' || platform === 'appleMusic' || platform === 'audiomack' || platform === 'tiktok') {
    const mono: Record<string, string> = {
      spotify: 'S',
      appleMusic: 'A',
      audiomack: 'AM',
      tiktok: 'TT',
    };
    return (
      <span
        className="inline-flex items-center justify-center rounded-full font-display font-extrabold leading-none"
        style={{ width: size, height: size, fontSize: size * 0.42 }}
        aria-hidden="true"
      >
        {mono[platform]}
      </span>
    );
  }
  return <Icon size={size} strokeWidth={1.8} aria-hidden="true" />;
}

export function Reveal({
  children,
  delay = 0,
  className,
}: {
  children: ReactNode;
  delay?: number;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement | null>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;
    if (typeof IntersectionObserver === 'undefined') {
      setVisible(true);
      return;
    }
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setVisible(true);
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px -60px 0px' },
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      className={cn(visible ? 'reveal-visible' : 'reveal-hidden', className)}
      style={{ transitionDelay: `${delay}ms` }}
    >
      {children}
    </div>
  );
}

export function Eyebrow({ children }: { children: ReactNode }) {
  return (
    <p className="font-mono-tech text-[11px] uppercase tracking-[0.28em] text-amber-400/80">{children}</p>
  );
}

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = 'left',
}: {
  eyebrow: string;
  title: ReactNode;
  description?: string;
  align?: 'left' | 'center';
}) {
  return (
    <div className={cn('max-w-3xl', align === 'center' && 'mx-auto text-center')}>
      <Eyebrow>{eyebrow}</Eyebrow>
      <h2 className="font-display mt-3 text-3xl font-extrabold leading-[1.05] tracking-tight text-[#f8f5ef] sm:text-4xl md:text-5xl">
        {title}
      </h2>
      {description ? (
        <p className="mt-4 text-sm leading-relaxed text-[#a1a1b2] sm:text-base">{description}</p>
      ) : null}
    </div>
  );
}

export function Tag({ children, tone = 'amber' }: { children: ReactNode; tone?: 'amber' | 'cyan' | 'muted' }) {
  const tones = {
    amber: 'border-amber-400/35 bg-amber-400/10 text-amber-300',
    cyan: 'border-sky-400/35 bg-sky-400/10 text-sky-300',
    muted: 'border-white/12 bg-white/5 text-[#a1a1b2]',
  } as const;
  return (
    <span
      className={cn(
        'inline-flex items-center gap-1 rounded-full border px-2.5 py-1 font-mono-tech text-[10px] uppercase tracking-[0.16em]',
        tones[tone],
      )}
    >
      {children}
    </span>
  );
}

export function Marquee({
  items,
  direction = 'left',
}: {
  items: string[];
  direction?: 'left' | 'right';
}) {
  const row = [...items, ...items];
  return (
    <div className="relative overflow-hidden border-y border-white/8 bg-white/[0.02] py-3">
      <div className={direction === 'left' ? 'animate-marquee-left' : 'animate-marquee-right'}>
        {row.map((item, index) => (
          <span
            key={`${item}-${index}`}
            className="font-mono-tech flex items-center gap-6 whitespace-nowrap px-6 text-[11px] uppercase tracking-[0.3em] text-[#a1a1b2]"
          >
            {item}
            <span className="text-amber-500/70">✦</span>
          </span>
        ))}
      </div>
    </div>
  );
}

export function Stat({ value, label, subtext }: { value: string; label: string; subtext: string }) {
  return (
    <div className="glass glass-strong rounded-2xl px-4 py-4">
      <p className="font-display text-2xl font-extrabold text-[#f8f5ef] sm:text-3xl">{value}</p>
      <p className="mt-1 font-mono-tech text-[10px] uppercase tracking-[0.2em] text-amber-400/80">{label}</p>
      <p className="mt-1 text-xs text-[#a1a1b2]">{subtext}</p>
    </div>
  );
}

export function ExternalLink({
  href,
  children,
  className,
}: {
  href: string;
  children: ReactNode;
  className?: string;
}) {
  return (
    <a
      href={href}
      target={href.startsWith('mailto:') ? undefined : '_blank'}
      rel={href.startsWith('mailto:') ? undefined : 'noreferrer noopener'}
      className={cn(
        'group inline-flex items-center gap-2 font-mono-tech text-[11px] uppercase tracking-[0.18em] text-[#f8f5ef] transition-colors hover:text-amber-300',
        className,
      )}
    >
      {children}
      <span aria-hidden="true" className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5">
        ↗
      </span>
    </a>
  );
}

export function PageHeader({
  eyebrow,
  title,
  description,
}: {
  eyebrow: string;
  title: ReactNode;
  description?: string;
}) {
  return (
    <header className="relative overflow-hidden border-b border-white/8">
      <div
        className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full opacity-25 blur-3xl"
        style={{ background: 'radial-gradient(circle, #f59e0b 0%, transparent 70%)' }}
      />
      <div
        className="pointer-events-none absolute -left-20 top-10 h-64 w-64 rounded-full opacity-20 blur-3xl"
        style={{ background: 'radial-gradient(circle, #38bdf8 0%, transparent 70%)' }}
      />
      <div className="mx-auto max-w-6xl px-5 py-14 sm:px-8 sm:py-20">
        <Eyebrow>{eyebrow}</Eyebrow>
        <h1 className="font-display mt-4 max-w-4xl text-4xl font-extrabold leading-[1.02] tracking-tight text-[#f8f5ef] sm:text-5xl md:text-6xl">
          {title}
        </h1>
        {description ? (
          <p className="mt-5 max-w-2xl text-sm leading-relaxed text-[#a1a1b2] sm:text-base">{description}</p>
        ) : null}
      </div>
    </header>
  );
}
