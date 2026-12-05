import { content } from '../data/content';
import { UpdateCard } from '../components/cards';
import { PageHeader, Reveal, SectionHeading, Tag } from '../components/ui';

export default function Latest() {
  const { latestUpdates } = content;

  return (
    <div>
      <PageHeader
        eyebrow="Latest"
        title={
          <>
            What just happened.<br />
            <span className="animate-gradient-text">What&rsquo;s next.</span>
          </>
        }
        description="Releases, visuals, Threads posts and code — the running log of NFR Troup ©."
      />

      <section className="mx-auto max-w-6xl px-5 py-12 sm:px-8 sm:py-16">
        <div className="grid gap-4 md:grid-cols-2">
          {latestUpdates.map((update, index) => (
            <Reveal key={update.id} delay={index * 60}>
              <UpdateCard update={update} />
            </Reveal>
          ))}
        </div>

        <div className="mt-12">
          <SectionHeading
            eyebrow="Threads"
            title="Straight from @tucci_wrld"
            description="Short posts, photos and clips — the unfiltered timeline."
          />
          <div className="mt-6 grid gap-3 sm:grid-cols-3">
            {[
              { date: '11/20', text: 'Photo drop', note: 'Two-photo post on Threads.' },
              { date: '11/16', text: '“No cap”', note: 'Video post.' },
              { date: '07/25', text: '“Self love finally out on all media, please give me some support”', note: 'Release day.' },
            ].map((post, index) => (
              <Reveal key={post.date} delay={index * 60}>
                <a
                  href="https://www.threads.net/@tucci_wrld"
                  target="_blank"
                  rel="noreferrer noopener"
                  className="glass-panel glass-panel-hover block rounded-2xl p-5"
                >
                  <span className="font-mono-tech text-[10px] uppercase tracking-[0.18em] text-amber-300/90">
                    {post.date}
                  </span>
                  <p className="mt-2 text-sm leading-relaxed text-[#e6e3dc]">{post.text}</p>
                  <p className="font-mono-tech mt-3 text-[9px] uppercase tracking-[0.18em] text-[#6f7080]">
                    {post.note} ↗
                  </p>
                </a>
              </Reveal>
            ))}
          </div>
        </div>

        <div className="mt-10 flex flex-wrap gap-2">
          <Tag>Updated weekly</Tag>
          <Tag tone="cyan">NFR Troup ©</Tag>
          <Tag tone="muted">Kampala, UG</Tag>
        </div>
      </section>
    </div>
  );
}
