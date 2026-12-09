import { Film, Clapperboard, Mail, Play, ArrowUpRight } from 'lucide-react';
import { useContent } from '../context/ContentContext';
import { useReveal } from '../hooks/useReveal';

const statusColors: Record<string, string> = {
  'Released': 'bg-green-400/15 text-green-200 border-green-400/25',
  'In Production': 'bg-amber-400/15 text-amber-200 border-amber-400/25',
  'Casting / Booking Open': 'bg-cyan-400/15 text-cyan-200 border-cyan-400/25',
};

export default function Acting() {
  const { content } = useContent();
  const p = content.profile;
  useReveal();

  return (
    <div className="pt-28 pb-16">
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-12 gap-8 items-end">
          <div className="lg:col-span-7">
            <p className="font-mono-tech text-[11px] tracking-[0.35em] text-amber-300/85 uppercase mb-3 flex items-center gap-3">
              <span className="inline-block h-px w-8 bg-amber-400/70" /> Acting & Film
            </p>
            <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-800 text-white leading-[0.95] tracking-tight">
              From the mic <span className="animate-gradient-text">to the screen.</span>
            </h1>
            <p className="mt-5 text-white/65 text-lg leading-relaxed max-w-2xl">
              {p.artistName} is not only a rapper and singer — he's a movie actor bringing raw, real emotion to every role. 
              From music films to visual narratives, the Wrld is cinematic.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <a href={`mailto:${p.email}?subject=Acting%20Casting%20%2F%20Booking%20-%20Tucci%20Wrld`} className="inline-flex items-center gap-2 rounded-full bg-amber-400 px-6 py-3 text-sm font-800 tracking-[0.1em] uppercase text-black hover:bg-amber-300 transition-all">
                <Mail size={15} /> Book for Acting
              </a>
              <a href={content.socials.find(s => s.platform === 'youtube')?.url} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-6 py-3 text-sm font-bold tracking-[0.1em] uppercase text-white hover:bg-white/10 transition-all">
                Watch Visuals <ArrowUpRight size={15} />
              </a>
            </div>
          </div>
          <div className="lg:col-span-5" data-reveal>
            <div className="glass glass-strong rounded-3xl p-6">
              <div className="flex items-center gap-3 mb-4">
                <div className="h-12 w-12 rounded-2xl bg-amber-400/10 border border-amber-400/20 flex items-center justify-center text-amber-400">
                  <Film size={22} />
                </div>
                <div>
                  <p className="font-display text-xl font-800 text-white">Actor Profile</p>
                  <p className="text-xs text-white/45">{p.legalName}</p>
                </div>
              </div>
              <div className="space-y-2 text-sm">
                <div className="flex justify-between gap-4 py-2 border-b border-white/5"><span className="text-white/45">Stage Name</span><span className="text-white/85 font-medium">{p.artistName}</span></div>
                <div className="flex justify-between gap-4 py-2 border-b border-white/5"><span className="text-white/45">Based In</span><span className="text-white/85 font-medium">{p.location}</span></div>
                <div className="flex justify-between gap-4 py-2 border-b border-white/5"><span className="text-white/45">Roles</span><span className="text-white/85 font-medium text-right">Lead, Supporting, Music Film</span></div>
                <div className="flex justify-between gap-4 py-2 border-b border-white/5"><span className="text-white/45">Label</span><span className="text-white/85 font-medium">{p.labelName}</span></div>
                <div className="flex justify-between gap-4 py-2"><span className="text-white/45">Booking</span><a href={`mailto:${p.email}`} className="text-amber-300 font-medium hover:text-amber-200">{p.email}</a></div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Projects */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 mt-14">
        <div className="flex items-center gap-3 mb-8">
          <Clapperboard className="text-amber-400" size={22} />
          <h2 className="font-display text-3xl sm:text-4xl font-800 text-white">Film & Acting Projects</h2>
        </div>
        <div className="grid gap-6 lg:grid-cols-3">
          {content.acting.map((project, i) => (
            <div key={project.id} data-reveal className="glass glass-strong rounded-2xl overflow-hidden flex flex-col" style={{ transitionDelay: `${i * 80}ms` }}>
              <div className="relative aspect-[4/5] overflow-hidden">
                <img src={project.posterUrl} alt={project.title} className="h-full w-full object-cover transition-transform duration-700 hover:scale-105" />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0d0e14] via-[#0d0e14]/20 to-transparent" />
                <div className="absolute top-3 left-3 flex gap-2">
                  <span className={`rounded-full border px-2.5 py-1 text-[9px] font-bold tracking-[0.14em] uppercase ${statusColors[project.status] || 'bg-white/10 text-white border-white/20'}`}>{project.status}</span>
                </div>
                <div className="absolute bottom-0 left-0 right-0 p-5">
                  <p className="font-mono-tech text-[10px] tracking-[0.2em] text-amber-300/90 uppercase">{project.type} • {project.year}</p>
                  <h3 className="font-display text-2xl font-800 text-white mt-1 leading-tight">{project.title}</h3>
                </div>
              </div>
              <div className="p-5 flex-1 flex flex-col">
                <p className="text-xs text-white/45 mb-2"><span className="text-white/60">Role:</span> {project.role}{project.director ? <span> • <span className="text-white/60">Dir:</span> {project.director}</span> : null}</p>
                <p className="text-sm text-white/65 leading-relaxed flex-1">{project.synopsis}</p>
                {project.videoUrl && (
                  <a href={project.videoUrl} target="_blank" rel="noreferrer" className="mt-4 inline-flex items-center gap-2 text-xs font-bold tracking-[0.12em] uppercase text-amber-300 hover:text-amber-200">
                    <Play size={13} className="fill-amber-300" /> Watch Related
                  </a>
                )}
              </div>
            </div>
          ))}
        </div>

        <div data-reveal className="mt-10 glass glass-strong rounded-2xl p-6 sm:p-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-5">
          <div>
            <h3 className="font-display text-2xl font-800 text-white">Want Tucci Wrld in your film?</h3>
            <p className="mt-2 text-white/60 text-sm leading-relaxed max-w-xl">For casting, acting roles, music film collaborations and appearances — reach the NFR Troup © management team.</p>
          </div>
          <a href={`mailto:${p.email}?subject=Acting%20Role%20Inquiry`} className="inline-flex items-center gap-2 rounded-full border border-amber-400/40 bg-amber-400/10 px-6 py-3 text-sm font-bold tracking-[0.08em] uppercase text-amber-200 hover:bg-amber-400 hover:text-black transition-all flex-shrink-0">
            Get in Touch <ArrowUpRight size={15} />
          </a>
        </div>
      </section>
    </div>
  );
}
