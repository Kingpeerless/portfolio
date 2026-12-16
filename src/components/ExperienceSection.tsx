import {TIMELINE_ITEMS} from '../data/portfolio';
import {RoomThreshold, ScrollReveal} from './InteractivePrimitives';

export function ExperienceSection() {
  return (
    <section id="experience" className="pb-24 sm:pb-32">
      <RoomThreshold
        roomNumber="06"
        roomTitle="Milestones"
        subtitle="Archival Ledger"
      />

      <div className="mx-auto mt-14 max-w-[1360px] px-5 sm:px-8">
        <ScrollReveal>
          <div className="grid grid-cols-1 gap-8 pb-12 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-7">
              <h2 className="font-display text-[clamp(2.2rem,5vw,4.5rem)] font-bold leading-[0.98] tracking-tight text-[#F4F5F0]">
                Learning by{' '}
                <span className="text-[#C5FF4A]">building.</span>
              </h2>
            </div>
            <div className="lg:col-span-5">
              <p className="text-sm leading-relaxed text-[#969C95] sm:text-base">
                A grounded ledger distinguishing structured training,
                human-in-the-loop practice, independent prototypes, contest
                submissions, and emerging technology participation.
              </p>
            </div>
          </div>
        </ScrollReveal>

        <div className="divide-y divide-[#252B26] border-t border-b border-[#252B26]">
          {TIMELINE_ITEMS.map((entry, idx) => (
            <ScrollReveal key={entry.id} delayMs={idx * 55}>
              <div className="group grid grid-cols-1 gap-4 py-8 transition-colors duration-200 hover:bg-[#111512]/45 sm:px-4 md:grid-cols-12 md:items-baseline md:gap-8">
                <div className="flex items-center gap-4 md:col-span-3">
                  <span className="font-mono text-xs tabular-nums text-[#969C95] transition-colors group-hover:text-[#C5FF4A]">
                    {String(idx + 1).padStart(2, '0')}
                  </span>
                  <span className="font-mono text-xs tracking-[0.14em] text-[#C5FF4A] uppercase">
                    {entry.kind}
                  </span>
                </div>

                <div className="md:col-span-5">
                  <h3 className="font-display text-2xl font-bold tracking-tight text-[#F4F5F0]">
                    {entry.title}
                  </h3>
                  <p className="mt-1.5 font-mono text-xs text-[#969C95]">
                    {entry.focus}
                  </p>
                </div>

                <p className="text-sm leading-relaxed text-[#969C95] md:col-span-4">
                  {entry.description}
                </p>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
