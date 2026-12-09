import { content } from '../data/content';
import { SocialCard } from '../components/cards';
import { PageHeader, Reveal, SectionHeading, Tag } from '../components/ui';

const GROUPS = [
  { key: 'streaming', title: 'Streaming', note: 'Every platform the catalogue lives on.' },
  { key: 'social', title: 'Social', note: 'Where the posts come from.' },
  { key: 'tech', title: 'Code', note: 'Tucci Cyber Nation on GitHub.' },
  { key: 'direct', title: 'Direct', note: 'Bookings, features and press.' },
] as const;

export default function Links() {
  const { socials, profile } = content;

  return (
    <div>
      <PageHeader
        eyebrow="Links"
        title={
          <>
            One page.<br />
            <span className="animate-gradient-text">Every official link.</span>
          </>
        }
        description="Verified profiles only — streaming, social, code and direct contact with management."
      />

      <section className="mx-auto max-w-4xl px-5 py-12 sm:px-8 sm:py-16">
        <div className="glass glass-strong mb-10 flex flex-col items-center gap-4 rounded-3xl p-6 text-center sm:flex-row sm:text-left">
          <img
            src={profile.heroImage}
            alt="Tucci Wrld"
            className="h-20 w-20 rounded-2xl border border-white/10 object-cover"
          />
          <div className="flex-1">
            <p className="font-display text-xl font-extrabold uppercase tracking-[0.1em] text-[#f8f5ef]">
              {profile.artistName}
            </p>
            <p className="font-mono-tech mt-1 text-[10px] uppercase tracking-[0.2em] text-[#6f7080]">
              @tucci_wrld · {profile.location}
            </p>
            <p className="mt-2 text-sm text-[#a1a1b2]">{profile.shortBio}</p>
          </div>
          <a
            href="https://open.spotify.com/artist/6qNRuNHSUr6OQwulCmLykn"
            target="_blank"
            rel="noreferrer noopener"
            className="rounded-full bg-gradient-to-r from-amber-500 to-orange-600 px-5 py-3 font-mono-tech text-[10px] uppercase tracking-[0.18em] text-black"
          >
            Stream now
          </a>
        </div>

        <div className="space-y-10">
          {GROUPS.map((group) => {
            const items = socials.filter((social) => social.category === group.key);
            if (items.length === 0) return null;
            return (
              <div key={group.key}>
                <SectionHeading eyebrow={group.title} title={group.note} />
                <div className="mt-5 grid gap-3 sm:grid-cols-2">
                  {items.map((social, index) => (
                    <Reveal key={social.id} delay={index * 40}>
                      <SocialCard social={social} />
                    </Reveal>
                  ))}
                </div>
              </div>
            );
          })}
        </div>

        <div className="mt-12 flex flex-wrap gap-2">
          <Tag>All links verified</Tag>
          <Tag tone="cyan">NFR Troup ©</Tag>
        </div>
      </section>
    </div>
  );
}
