import { Mail, ArrowUpRight, Phone, MapPin, Copy, Check, Send } from 'lucide-react';
import { useMemo, useState } from 'react';
import { useContent } from '../context/ContentContext';
import { useReveal } from '../hooks/useReveal';

const platformLabels: Record<string, string> = {
  youtube: 'YouTube',
  tiktok: 'TikTok',
  instagram: 'Instagram',
  threads: 'Threads',
  audiomack: 'Audiomack',
  spotify: 'Spotify',
  appleMusic: 'Apple Music',
  tidal: 'TIDAL',
  github: 'GitHub',
  facebook: 'Facebook',
  whatsapp: 'WhatsApp',
  email: 'Email',
};

export default function Connect() {
  const { content } = useContent();
  const p = content.profile;
  useReveal();
  const [copied, setCopied] = useState(false);

  const groups = useMemo(() => {
    return {
      streaming: content.socials.filter((s) => s.category === 'streaming'),
      social: content.socials.filter((s) => s.category === 'social'),
      tech: content.socials.filter((s) => s.category === 'tech'),
      direct: content.socials.filter((s) => s.category === 'direct'),
    };
  }, [content.socials]);

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(p.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 1600);
    } catch {
      // fallback
      window.prompt('Copy email:', p.email);
    }
  };

  const mailSubject = encodeURIComponent('Booking / Inquiry — Tucci Wrld (NFR Troup ©)');
  const mailBody = encodeURIComponent(`Hi Tucci Wrld / NFR Troup © Management,\n\nI would like to inquire about...\n\nName:\nDetails:\n\nThank you.`);

  return (
    <div className="pt-28 pb-16">
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl">
          <p className="font-mono-tech text-[11px] tracking-[0.35em] text-amber-300/85 uppercase mb-3 flex items-center gap-3">
            <span className="inline-block h-px w-8 bg-amber-400/70" /> Connect
          </p>
          <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-800 text-white leading-[0.95] tracking-tight">
            Tap in with <span className="animate-gradient-text">the Wrld.</span>
          </h1>
          <p className="mt-5 text-white/65 text-lg leading-relaxed">
            Every official Tucci Wrld link in one place — stream the music, follow the socials, watch the visuals, and reach out for bookings, features or acting roles.
          </p>
        </div>

        {/* Direct contact */}
        <div className="mt-10 grid gap-5 lg:grid-cols-3">
          <div data-reveal className="glass glass-strong rounded-2xl p-6 lg:col-span-2">
            <p className="font-mono-tech text-[10px] tracking-[0.3em] text-amber-300/80 uppercase mb-4">Bookings & Management</p>
            <h2 className="font-display text-2xl sm:text-3xl font-800 text-white">Let's work.</h2>
            <p className="mt-2 text-white/60 leading-relaxed max-w-2xl">
              For music bookings, features, acting roles, brand deals and business — contact NFR Troup ©.
            </p>
            <div className="mt-5 grid sm:grid-cols-2 gap-3">
              <div className="rounded-xl border border-white/10 bg-white/[0.02] p-4">
                <p className="text-[10px] font-mono-tech tracking-[0.2em] text-white/40 uppercase mb-1">Artist Email</p>
                <p className="text-white font-semibold break-all">{p.email}</p>
                <div className="mt-3 flex flex-wrap gap-2">
                  <a href={`mailto:${p.email}?subject=${mailSubject}&body=${mailBody}`} className="inline-flex items-center gap-2 rounded-full bg-amber-400 px-4 py-2 text-[11px] font-800 tracking-[0.1em] uppercase text-black hover:bg-amber-300 transition-all">
                    <Send size={13} /> Send Email
                  </a>
                  <button onClick={copyEmail} className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-4 py-2 text-[11px] font-bold tracking-[0.1em] uppercase text-white/80 hover:bg-white/10 transition-all">
                    {copied ? <Check size={13} className="text-green-400" /> : <Copy size={13} />} {copied ? 'Copied' : 'Copy'}
                  </button>
                </div>
              </div>
              <div className="rounded-xl border border-white/10 bg-white/[0.02] p-4">
                <p className="text-[10px] font-mono-tech tracking-[0.2em] text-white/40 uppercase mb-1">Manager</p>
                <p className="text-white font-semibold">{p.manager.name}</p>
                <p className="text-amber-300 text-sm">aka {p.manager.aka}</p>
                <p className="text-white/45 text-xs mt-2">{p.manager.role} — {p.labelName}</p>
              </div>
            </div>
          </div>

          <div data-reveal className="glass glass-strong rounded-2xl p-6">
            <p className="font-mono-tech text-[10px] tracking-[0.3em] text-cyan-300/80 uppercase mb-4">Quick Info</p>
            <div className="space-y-4 text-sm">
              <div className="flex items-start gap-3">
                <MapPin size={16} className="text-cyan-400 mt-0.5 flex-shrink-0" />
                <div>
                  <p className="text-white/85 font-medium">{p.location}</p>
                  <p className="text-white/45 text-xs">Uganda</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <Mail size={16} className="text-amber-400 mt-0.5 flex-shrink-0" />
                <div>
                  <a href={`mailto:${p.email}`} className="text-white/85 font-medium hover:text-amber-300 break-all">{p.email}</a>
                  <p className="text-white/45 text-xs">Official business email</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <Phone size={16} className="text-green-400 mt-0.5 flex-shrink-0" />
                <div>
                  <p className="text-white/85 font-medium">WhatsApp / Call</p>
                  <p className="text-white/45 text-xs">Use the WhatsApp link below (update number in Admin)</p>
                </div>
              </div>
            </div>
            <div className="mt-6 pt-5 border-t border-white/10">
              <p className="text-[10px] font-mono-tech tracking-[0.2em] text-white/40 uppercase mb-2">Label</p>
              <p className="font-display text-xl font-800 text-white">{p.labelName}</p>
              <p className="text-xs text-white/45 mt-1">Founded by {p.artistName}</p>
            </div>
          </div>
        </div>

        {/* Link groups */}
        {([
          { key: 'streaming', title: 'Streaming Platforms', sub: 'Listen to Tucci Wrld everywhere.' },
          { key: 'social', title: 'Social Media', sub: 'Follow the journey and the real moments.' },
          { key: 'tech', title: 'Tech & Code', sub: 'Tucci Cyber Nation — software projects.' },
          { key: 'direct', title: 'Direct Contact', sub: 'Business, bookings and inquiries.' },
        ] as const).map((group) => (
          <div key={group.key} className="mt-12">
            <div className="mb-5">
              <h2 className="font-display text-2xl sm:text-3xl font-800 text-white">{group.title}</h2>
              <p className="text-white/50 mt-1 text-sm">{group.sub}</p>
            </div>
            <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
              {groups[group.key].map((s, i) => (
                <a
                  key={s.id}
                  href={s.url}
                  target="_blank"
                  rel="noreferrer"
                  data-reveal
                  className="group glass glass-strong rounded-2xl p-5 flex flex-col"
                  style={{ transitionDelay: `${i * 50}ms` }}
                >
                  <div className="flex items-start justify-between gap-3">
                    <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-white/10" style={{ backgroundColor: `${s.accentColor}18` }}>
                      <span className="h-3 w-3 rounded-full" style={{ backgroundColor: s.accentColor, boxShadow: `0 0 18px ${s.accentColor}88` }} />
                    </span>
                    <ArrowUpRight size={16} className="text-white/25 group-hover:text-amber-300 transition-colors" />
                  </div>
                  <p className="mt-4 font-display text-xl font-700 text-white">{platformLabels[s.platform] || s.label}</p>
                  <p className="mt-1 text-sm text-white/55 break-all">{s.handle}</p>
                  {s.stats && <p className="mt-3 text-[11px] font-mono-tech tracking-[0.08em] text-white/40">{s.stats}</p>}
                  <span className="mt-4 inline-flex items-center gap-2 text-[11px] font-bold tracking-[0.14em] uppercase" style={{ color: s.accentColor }}>
                    Open <ArrowUpRight size={13} />
                  </span>
                </a>
              ))}
            </div>
          </div>
        ))}

        <p className="mt-12 text-xs text-white/35 font-mono-tech">
          Need to change a link or add a platform? Use the <a href="#/admin" className="text-amber-300 hover:underline">Admin / Edit</a> page, or edit <span className="text-white/50">public/data/content.json</span>.
        </p>
      </section>
    </div>
  );
}
