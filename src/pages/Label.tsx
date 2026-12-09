import { Mail, Crown, Users, BadgeCheck, ArrowUpRight } from 'lucide-react';
import { useContent } from '../context/ContentContext';
import { useReveal } from '../hooks/useReveal';

export default function Label() {
  const { content } = useContent();
  const p = content.profile;
  useReveal();

  return (
    <div className="pt-28 pb-16">
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-7">
            <p className="font-mono-tech text-[11px] tracking-[0.35em] text-amber-300/85 uppercase mb-3 flex items-center gap-3">
              <span className="inline-block h-px w-8 bg-amber-400/70" /> The Label
            </p>
            <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-800 text-white leading-[0.95] tracking-tight">
              NFR <span className="animate-gradient-text">Troup</span> <span className="text-white/40">©</span>
            </h1>
            <p className="mt-5 text-white/65 text-lg leading-relaxed max-w-2xl">
              NFR Troup © is an independent Ugandan underground hip-hop label and creative collective founded by {p.artistName}. 
              Built on loyalty, raw talent and real work — from Buloba, Kampala to the world.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <div className="glass glass-strong rounded-xl px-4 py-3">
                <p className="font-mono-tech text-[9px] tracking-[0.25em] text-white/40 uppercase">Founded by</p>
                <p className="text-sm font-semibold text-white mt-1">{p.artistName}</p>
              </div>
              <div className="glass glass-strong rounded-xl px-4 py-3">
                <p className="font-mono-tech text-[9px] tracking-[0.25em] text-white/40 uppercase">Manager</p>
                <p className="text-sm font-semibold text-white mt-1">{p.manager.name} <span className="text-amber-300">aka {p.manager.aka}</span></p>
              </div>
              <div className="glass glass-strong rounded-xl px-4 py-3">
                <p className="font-mono-tech text-[9px] tracking-[0.25em] text-white/40 uppercase">Contact</p>
                <a href={`mailto:${p.email}`} className="text-sm font-semibold text-amber-300 mt-1 inline-block hover:text-amber-200">{p.email}</a>
              </div>
            </div>
          </div>
          <div className="lg:col-span-5" data-reveal>
            <div className="glass glass-strong rounded-3xl p-6 sm:p-8 relative overflow-hidden">
              <div className="absolute -right-10 -top-10 h-40 w-40 rounded-full bg-amber-400/10 blur-3xl" />
              <Crown className="text-amber-400 mb-4" size={28} />
              <h2 className="font-display text-2xl font-800 text-white">The NFR Troup © Mission</h2>
              <p className="mt-3 text-white/65 leading-relaxed">
                No fake energy. NFR Troup © exists to push real underground sound, real stories and real independence. 
                We make music, visuals and culture that represent where we come from — and where we're going.
              </p>
              <div className="mt-5 space-y-2 text-sm text-white/70">
                <p className="flex items-center gap-2"><BadgeCheck size={15} className="text-amber-400" /> Independent & artist-owned</p>
                <p className="flex items-center gap-2"><BadgeCheck size={15} className="text-amber-400" /> Underground hip-hop / trap / melodic rap</p>
                <p className="flex items-center gap-2"><BadgeCheck size={15} className="text-amber-400" /> Music, film & creative production</p>
                <p className="flex items-center gap-2"><BadgeCheck size={15} className="text-amber-400" /> Based in Buloba, Kampala, Uganda</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 mt-14">
        <div className="flex items-center gap-3 mb-8">
          <Users className="text-amber-400" size={22} />
          <div>
            <h2 className="font-display text-3xl sm:text-4xl font-800 text-white">The Team</h2>
            <p className="text-white/55 mt-1">The people behind the Wrld.</p>
          </div>
        </div>

        <div className="grid gap-6 md:grid-cols-2">
          {content.labelRoster.map((m, i) => (
            <div key={m.id} data-reveal className="glass glass-strong rounded-3xl p-6 sm:p-7" style={{ transitionDelay: `${i * 80}ms` }}>
              <div className="flex items-start gap-5">
                <img src={m.avatarUrl || p.secondaryPortrait} alt={m.name} className="h-20 w-20 sm:h-24 sm:w-24 rounded-2xl object-cover border border-white/10 flex-shrink-0" />
                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-center gap-2 mb-1">
                    <span className="rounded-full border border-amber-400/25 bg-amber-400/10 px-2.5 py-1 text-[9px] font-bold tracking-[0.16em] text-amber-200 uppercase">{m.badge}</span>
                    <span className="text-[10px] font-mono-tech tracking-[0.15em] text-white/35 uppercase">{m.department}</span>
                  </div>
                  <h3 className="font-display text-2xl font-800 text-white leading-tight">{m.name}</h3>
                  {m.aka && <p className="text-sm text-amber-300/90 mt-0.5">aka {m.aka}</p>}
                  <p className="text-sm text-white/55 mt-1">{m.role}</p>
                </div>
              </div>
              <p className="mt-5 text-sm text-white/68 leading-relaxed">{m.bio}</p>
              <div className="mt-4 flex flex-wrap gap-2">
                {m.highlights.map((h) => (
                  <span key={h} className="rounded-full border border-white/10 bg-white/[0.03] px-3 py-1 text-[10px] text-white/65">{h}</span>
                ))}
              </div>
              {m.contact && (
                <a href={`mailto:${m.contact}`} className="mt-5 inline-flex items-center gap-2 text-xs font-semibold text-amber-300 hover:text-amber-200">
                  <Mail size={13} /> {m.contact} <ArrowUpRight size={13} />
                </a>
              )}
            </div>
          ))}
        </div>
      </section>

      {/* Booking CTA */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 mt-14">
        <div data-reveal className="rounded-3xl border border-amber-400/20 bg-gradient-to-r from-amber-500/10 via-[#0d0e14] to-cyan-500/10 p-8 sm:p-10 text-center">
          <p className="font-mono-tech text-[11px] tracking-[0.35em] text-amber-300/85 uppercase mb-3">Work With Us</p>
          <h2 className="font-display text-3xl sm:text-4xl font-800 text-white">Bookings, Features & Business</h2>
          <p className="mt-4 text-white/65 max-w-2xl mx-auto leading-relaxed">
            For bookings, collaborations, acting roles, or business inquiries — contact NFR Troup © management.
          </p>
          <div className="mt-6 flex flex-wrap justify-center gap-3">
            <a href={`mailto:${p.email}?subject=Booking%20%2F%20Business%20Inquiry%20-%20Tucci%20Wrld`} className="inline-flex items-center gap-2 rounded-full bg-amber-400 px-7 py-3.5 text-sm font-800 tracking-[0.1em] uppercase text-black hover:bg-amber-300 transition-all">
              <Mail size={16} /> {p.email}
            </a>
          </div>
          <p className="mt-4 text-xs text-white/40 font-mono-tech">Manager: {p.manager.name} aka {p.manager.aka}</p>
        </div>
      </section>
    </div>
  );
}
