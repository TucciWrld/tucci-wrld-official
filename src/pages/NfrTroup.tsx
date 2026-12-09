import { content } from '../data/content';
import { TeamCard } from '../components/cards';
import { PageHeader, Reveal, SectionHeading, Tag, Eyebrow } from '../components/ui';
import { Building2, Mail, Users, Disc3 } from 'lucide-react';

export default function NfrTroup() {
  const { profile, labelRoster } = content;

  return (
    <div>
      <PageHeader
        eyebrow="NFR Troup ©"
        title={
          <>
            Independent by design.<br />
            <span className="animate-gradient-text">Loud by nature.</span>
          </>
        }
        description="An independent Ugandan record label and creative collective founded and owned by Tucci Wrld — management, production and a roster that answers to nobody else."
      />

      <section className="mx-auto max-w-6xl px-5 py-12 sm:px-8 sm:py-16">
        <div className="grid gap-6 lg:grid-cols-[1.15fr_0.85fr]">
          <Reveal>
            <div className="glass glass-strong rounded-3xl p-6 sm:p-8">
              <Eyebrow>The label</Eyebrow>
              <h2 className="font-display mt-3 text-2xl font-extrabold leading-tight text-[#f8f5ef] sm:text-3xl">
                Masters, management and the whole machine — in-house.
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-[#a1a1b2]">
                NFR Troup © was founded in Buloba, Kampala as a home for records that didn&rsquo;t need a major label
                to exist. Everything from writing and production to visuals and release strategy happens inside the
                collective, with Tucci Wrld owning the catalogue.
              </p>
              <div className="mt-6 grid gap-3 sm:grid-cols-3">
                {[
                  { icon: <Disc3 size={15} />, label: 'Founded', value: '2023' },
                  { icon: <Building2 size={15} />, label: 'Based', value: 'Kampala, UG' },
                  { icon: <Users size={15} />, label: 'Roster', value: `${labelRoster.length} units` },
                ].map((item) => (
                  <div key={item.label} className="rounded-2xl border border-white/8 bg-white/[0.03] p-4">
                    <span className="text-amber-300">{item.icon}</span>
                    <p className="font-mono-tech mt-2 text-[9px] uppercase tracking-[0.2em] text-[#6f7080]">
                      {item.label}
                    </p>
                    <p className="font-display mt-1 text-base font-bold text-[#f8f5ef]">{item.value}</p>
                  </div>
                ))}
              </div>
            </div>
          </Reveal>

          <Reveal delay={100}>
            <div className="glass glass-strong flex h-full flex-col rounded-3xl p-6 sm:p-8">
              <Eyebrow>Contact</Eyebrow>
              <p className="mt-3 text-sm leading-relaxed text-[#a1a1b2]">
                Bookings, features, press and acting inquiries go straight to management.
              </p>
              <div className="mt-5 space-y-3">
                <div>
                  <p className="font-mono-tech text-[9px] uppercase tracking-[0.2em] text-[#6f7080]">Manager</p>
                  <p className="mt-1 text-sm text-[#e6e3dc]">
                    {profile.manager.name} ({profile.manager.aka})
                  </p>
                </div>
                <div>
                  <p className="font-mono-tech text-[9px] uppercase tracking-[0.2em] text-[#6f7080]">Email</p>
                  <a
                    href={`mailto:${profile.email}`}
                    className="mt-1 inline-flex items-center gap-2 text-sm text-amber-300 hover:underline"
                  >
                    <Mail size={14} /> {profile.email}
                  </a>
                </div>
                <div>
                  <p className="font-mono-tech text-[9px] uppercase tracking-[0.2em] text-[#6f7080]">Producers</p>
                  <p className="mt-1 text-sm text-[#e6e3dc]">
                    {profile.producers.map((producer) => producer.name).join(' · ')}
                  </p>
                </div>
              </div>
              <div className="mt-auto flex flex-wrap gap-2 pt-6">
                <Tag>NFR Troup ©</Tag>
                <Tag tone="cyan">Independent</Tag>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="border-y border-white/8 bg-white/[0.015]">
        <div className="mx-auto max-w-6xl px-5 py-14 sm:px-8 sm:py-20">
          <SectionHeading
            eyebrow="Roster & crew"
            title="The people behind the records"
            description="Founder, management, production and the wider collective."
          />
          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {labelRoster.map((member, index) => (
              <Reveal key={member.id} delay={index * 60}>
                <TeamCard member={member} />
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
