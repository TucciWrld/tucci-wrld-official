import { Code2, Github, ExternalLink, Cpu, Bot, Smartphone, Globe, Gamepad2, Terminal } from 'lucide-react';
import { useContent } from '../context/ContentContext';
import { useReveal } from '../hooks/useReveal';

const categoryIcons: Record<string, React.ReactNode> = {
  'Operating System': <Cpu size={18} />,
  'Android & Apps': <Smartphone size={18} />,
  'AI & Tools': <Bot size={18} />,
  'Games': <Gamepad2 size={18} />,
  'Music Web': <Globe size={18} />,
};

export default function Tech() {
  const { content } = useContent();
  const p = content.profile;
  useReveal();
  const github = content.socials.find((s) => s.platform === 'github');

  return (
    <div className="pt-28 pb-16">
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-12 gap-8 items-end">
          <div className="lg:col-span-7">
            <p className="font-mono-tech text-[11px] tracking-[0.35em] text-cyan-300/85 uppercase mb-3 flex items-center gap-3">
              <span className="inline-block h-px w-8 bg-cyan-400/70" /> Tucci Cyber Nation
            </p>
            <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-800 text-white leading-[0.95] tracking-tight">
              Code. <span className="animate-gradient-text">Create.</span> Conquer.
            </h1>
            <p className="mt-5 text-white/65 text-lg leading-relaxed max-w-2xl">
              {p.artistName} is also a software engineer building under <span className="text-cyan-300 font-semibold">Tucci Cyber Nation</span>. 
              From operating systems and AI tools to apps and games — the same hustle that fuels the music fuels the code.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              {github && (
                <a href={github.url} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-full bg-white text-black px-6 py-3 text-sm font-800 tracking-[0.08em] uppercase hover:bg-cyan-200 transition-all">
                  <Github size={16} /> GitHub Profile
                </a>
              )}
              <a href="https://github.com/TucciWrld?tab=repositories" target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-6 py-3 text-sm font-bold tracking-[0.08em] uppercase text-white hover:bg-white/10 transition-all">
                All Repositories <ExternalLink size={15} />
              </a>
            </div>
          </div>
          <div className="lg:col-span-5" data-reveal>
            <div className="font-mono-tech text-[12px] leading-relaxed text-white/75 bg-[#0a0c10] border border-cyan-400/15 rounded-2xl p-5 sm:p-6 shadow-[0_0_40px_rgba(56,189,248,0.06)]">
              <div className="flex items-center gap-2 mb-4 text-white/35 pb-3 border-b border-white/10">
                <span className="h-2.5 w-2.5 rounded-full bg-red-400/70" />
                <span className="h-2.5 w-2.5 rounded-full bg-amber-400/70" />
                <span className="h-2.5 w-2.5 rounded-full bg-green-400/70" />
                <span className="ml-2 text-[10px] tracking-[0.2em] uppercase">tucci@cyber-nation:~</span>
              </div>
              <p><span className="text-green-400">$</span> whoami</p>
              <p className="text-white/60 mb-3">tucci-wrld (Wanyoto Emmanuel Tucci)</p>
              <p><span className="text-green-400">$</span> cat mission.txt</p>
              <p className="text-cyan-200/90 mb-3">"Build software. Make music. Own the future."</p>
              <p><span className="text-green-400">$</span> ls projects/</p>
              <p className="text-amber-200/90">NFR-Earth-OS  Tucci-Mind-X  Tucci-OS  Tucci-Ai-Studio  Wrld-Tunes ...</p>
              <p className="mt-3"><span className="text-green-400">$</span> <span className="inline-block w-2 h-4 bg-cyan-400/70 align-middle animate-pulse" /></p>
            </div>
          </div>
        </div>
      </section>

      {/* Projects */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 mt-14">
        <div className="flex items-center gap-3 mb-8">
          <Terminal className="text-cyan-400" size={22} />
          <div>
            <h2 className="font-display text-3xl sm:text-4xl font-800 text-white">Projects</h2>
            <p className="text-white/55 mt-1">Open-source builds from Tucci Cyber Nation.</p>
          </div>
        </div>

        <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
          {content.techProjects.map((proj, i) => (
            <a
              key={proj.id}
              href={proj.repoUrl}
              target="_blank"
              rel="noreferrer"
              data-reveal
              className="group glass-panel glass-panel-hover rounded-2xl p-5 flex flex-col"
              style={{ transitionDelay: `${i * 50}ms` }}
            >
              <div className="flex items-start justify-between gap-3">
                <div className="h-11 w-11 rounded-xl bg-cyan-400/10 border border-cyan-400/20 flex items-center justify-center text-cyan-300">
                  {categoryIcons[proj.category] || <Code2 size={18} />}
                </div>
                <span className="text-white/25 group-hover:text-cyan-300 transition-colors"><ExternalLink size={16} /></span>
              </div>
              <p className="mt-4 font-mono-tech text-[9px] tracking-[0.22em] text-cyan-300/70 uppercase">{proj.category}</p>
              <h3 className="mt-1 font-display text-xl font-700 text-white group-hover:text-cyan-100 transition-colors">{proj.name}</h3>
              <p className="mt-2 text-sm text-white/60 leading-relaxed flex-1">{proj.description}</p>
              <div className="mt-4 flex items-center justify-between gap-3">
                <span className="inline-flex items-center gap-2 text-[11px] text-white/45">
                  <span className="h-2 w-2 rounded-full bg-amber-400" /> {proj.language}
                </span>
                {proj.featured && <span className="text-[9px] font-bold tracking-[0.14em] uppercase text-amber-300/80">Featured</span>}
              </div>
            </a>
          ))}
        </div>

        <div data-reveal className="mt-10 glass-panel rounded-2xl p-6 sm:p-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-5">
          <div>
            <h3 className="font-display text-2xl font-800 text-white">See more on GitHub</h3>
            <p className="mt-2 text-white/60 text-sm leading-relaxed max-w-xl">Explore all repositories, experiments and builds by Tucci Wrld (Tucci Cyber Nation).</p>
          </div>
          {github && (
            <a href={github.url} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-full border border-cyan-400/40 bg-cyan-400/10 px-6 py-3 text-sm font-bold tracking-[0.08em] uppercase text-cyan-200 hover:bg-cyan-400 hover:text-black transition-all flex-shrink-0">
              <Github size={16} /> @{github.handle}
            </a>
          )}
        </div>
      </section>
    </div>
  );
}
