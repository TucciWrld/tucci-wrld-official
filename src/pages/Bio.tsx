import { MapPin, Calendar, Mail, Quote, Music, Film, Code2, Mic2, Star } from 'lucide-react';
import { useContent } from '../context/ContentContext';
import { useReveal } from '../hooks/useReveal';

export default function Bio() {
  const { content } = useContent();
  const p = content.profile;
  useReveal();

  const rolesIcons: Record<string, React.ReactNode> = {
    'Underground Hip-Hop Rapper': <Mic2 size={18} />,
    'Singer': <Music size={18} />,
    'Songwriter': <Star size={18} />,
    'Movie Actor': <Film size={18} />,
    'Software Engineer': <Code2 size={18} />,
    'Founder — NFR Troup ©': <Star size={18} />,
  };

  return (
    <div className="pt-28 pb-16">
      {/* Hero */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-12 gap-8 items-end">
          <div className="lg:col-span-7">
            <p className="font-mono-tech text-[11px] tracking-[0.35em] text-amber-300/85 uppercase mb-3 flex items-center gap-3">
              <span className="inline-block h-px w-8 bg-amber-400/70" /> Biography
            </p>
            <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-800 text-white leading-[0.95] tracking-tight">
              The Story of <span className="animate-gradient-text">{p.artistName}</span>
            </h1>
            <p className="mt-3 font-serif-editorial text-xl sm:text-2xl text-white/55 italic">
              {p.legalName} — {p.location}
            </p>
            <p className="mt-6 text-white/70 text-lg leading-relaxed max-w-2xl">{p.shortBio}</p>

            <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 gap-3 max-w-2xl">
              <div className="glass glass-strong rounded-xl p-4">
                <p className="font-mono-tech text-[9px] tracking-[0.25em] text-white/40 uppercase mb-1">Born</p>
                <p className="text-sm text-white/85 flex items-center gap-2"><Calendar size={14} className="text-amber-400" /> December 25, 2007</p>
                <p className="text-xs text-white/50 mt-1">{p.birthPlace}</p>
              </div>
              <div className="glass glass-strong rounded-xl p-4">
                <p className="font-mono-tech text-[9px] tracking-[0.25em] text-white/40 uppercase mb-1">Based In</p>
                <p className="text-sm text-white/85 flex items-center gap-2"><MapPin size={14} className="text-cyan-400" /> {p.location}</p>
                <p className="text-xs text-white/50 mt-1">Uganda</p>
              </div>
              <div className="glass glass-strong rounded-xl p-4">
                <p className="font-mono-tech text-[9px] tracking-[0.25em] text-white/40 uppercase mb-1">Parents</p>
                <p className="text-sm text-white/85">Mother: <span className="text-white/70">{p.parents.mother}</span></p>
                <p className="text-sm text-white/85">Father: <span className="text-white/70">{p.parents.father}</span></p>
              </div>
              <div className="glass glass-strong rounded-xl p-4">
                <p className="font-mono-tech text-[9px] tracking-[0.25em] text-white/40 uppercase mb-1">Contact</p>
                <a href={`mailto:${p.email}`} className="text-sm text-amber-300 hover:text-amber-200 flex items-center gap-2 break-all"><Mail size={14} /> {p.email}</a>
                <p className="text-xs text-white/50 mt-1">Bookings & business</p>
              </div>
            </div>
          </div>
          <div className="lg:col-span-5" data-reveal>
            <div className="relative rounded-3xl overflow-hidden border border-white/10 shadow-2xl">
              <img src={p.heroImage} alt={p.artistName} className="w-full aspect-[4/5] object-cover object-top" />
              <div className="absolute inset-0 bg-gradient-to-t from-[#060609] via-transparent to-transparent" />
              <div className="absolute bottom-0 left-0 right-0 p-6">
                <p className="font-display text-2xl font-800 text-white">{p.artistName}</p>
                <p className="text-sm text-white/60">{p.aliases.join(' • ')}</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Quote */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 mt-14">
        <div data-reveal className="glass glass-strong rounded-3xl p-8 sm:p-12 relative overflow-hidden">
          <div className="absolute -top-6 -right-4 text-amber-400/10">
            <Quote size={180} />
          </div>
          <p className="font-mono-tech text-[10px] tracking-[0.3em] text-amber-300/80 uppercase mb-4">In his words</p>
          <blockquote className="font-serif-editorial text-3xl sm:text-4xl lg:text-5xl text-white leading-tight max-w-4xl">
            “{p.quote}”
          </blockquote>
          <p className="mt-5 text-sm text-white/45">— {p.artistName}, on Threads</p>
        </div>
      </section>

      {/* Full Bio */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 mt-14">
        <div className="grid lg:grid-cols-12 gap-10">
          <div className="lg:col-span-7">
            <p className="font-mono-tech text-[11px] tracking-[0.35em] text-amber-300/85 uppercase mb-3 flex items-center gap-3">
              <span className="inline-block h-px w-8 bg-amber-400/70" /> Full Biography
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-800 text-white mb-6">Born to build a Wrld.</h2>
            <div className="space-y-5">
              {p.fullBio.map((para, i) => (
                <p key={i} data-reveal className="text-white/70 leading-relaxed text-base sm:text-lg" style={{ transitionDelay: `${i * 80}ms` }}>
                  {para}
                </p>
              ))}
            </div>
          </div>
          <div className="lg:col-span-5">
            <div className="glass glass-strong rounded-2xl p-6" data-reveal>
              <p className="font-mono-tech text-[10px] tracking-[0.3em] text-cyan-300/80 uppercase mb-5">What he does</p>
              <div className="space-y-3">
                {p.roles.map((role) => (
                  <div key={role} className="flex items-center gap-3 rounded-xl border border-white/5 bg-white/[0.02] px-4 py-3">
                    <span className="text-amber-400">{rolesIcons[role] || <Star size={18} />}</span>
                    <span className="text-sm font-medium text-white/85">{role}</span>
                  </div>
                ))}
              </div>
              <div className="mt-6 pt-5 border-t border-white/10">
                <p className="font-mono-tech text-[10px] tracking-[0.3em] text-cyan-300/80 uppercase mb-3">Also known as</p>
                <div className="flex flex-wrap gap-2">
                  {[p.artistName, ...p.aliases].map((a) => (
                    <span key={a} className="rounded-full border border-white/10 bg-white/[0.03] px-3 py-1.5 text-[11px] text-white/70">{a}</span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 mt-14">
        <p className="font-mono-tech text-[11px] tracking-[0.35em] text-amber-300/85 uppercase mb-3 flex items-center gap-3">
          <span className="inline-block h-px w-8 bg-amber-400/70" /> Journey
        </p>
        <h2 className="font-display text-3xl sm:text-4xl font-800 text-white mb-8">The Timeline</h2>
        <div className="relative">
          <div className="absolute left-[19px] sm:left-[23px] top-2 bottom-2 w-px bg-gradient-to-b from-amber-400/60 via-cyan-400/30 to-transparent" />
          <div className="space-y-6">
            {content.timeline.map((item, i) => (
              <div key={i} data-reveal className="relative pl-12 sm:pl-16" style={{ transitionDelay: `${i * 80}ms` }}>
                <span className="absolute left-0 top-1 inline-flex h-10 w-10 sm:h-12 sm:w-12 items-center justify-center rounded-full border border-amber-400/40 bg-[#0d0e14] font-mono-tech text-[10px] sm:text-[11px] font-bold text-amber-300">
                  {item.year.slice(-2)}
                </span>
                <div className="glass glass-strong rounded-2xl p-5">
                  <div className="flex flex-wrap items-center gap-2 mb-1">
                    <span className="font-mono-tech text-xs text-amber-300 tracking-[0.15em]">{item.year}</span>
                    <span className="text-white/20">•</span>
                    <span className="text-xs text-white/45">{item.location}</span>
                  </div>
                  <h3 className="font-display text-xl font-700 text-white">{item.title}</h3>
                  <p className="mt-2 text-sm text-white/65 leading-relaxed">{item.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
