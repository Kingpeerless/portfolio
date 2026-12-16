import {TIMELINE_ITEMS} from '../data/portfolio';
import {ScrollReveal} from './InteractivePrimitives';

export function ExperienceSection() {
  return (
    <section
      id="experience"
      className="border-b border-[#252B26] py-20 sm:py-24"
    >
      <div className="mx-auto max-w-[1280px] px-5 sm:px-8">
        <ScrollReveal>
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-6">
              <p className="font-mono text-xs tracking-[0.16em] text-[#C5FF4A] uppercase">
                Experience &amp; Milestones
              </p>
              <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-[#F4F5F0] sm:text-4xl lg:text-[2.75rem]">
                Learning by building.
              </h2>
            </div>
            <div className="lg:col-span-6">
              <p className="text-sm leading-relaxed text-[#969C95] sm:text-base">
                A grounded record of structured training, independent software
                prototyping, contest submissions, and emerging technology
                participation—distinguishing practice and submissions clearly.
              </p>
            </div>
          </div>
        </ScrollReveal>

        <div className="mt-12 divide-y divide-[#252B26] border-t border-b border-[#252B26]">
          {TIMELINE_ITEMS.map((entry, idx) => (
            <ScrollReveal key={entry.id} delayMs={idx * 55}>
              <div className="group grid grid-cols-1 gap-4 py-7 transition-colors duration-200 hover:bg-[#111512]/50 sm:px-4 md:grid-cols-12 md:items-baseline md:gap-8">
                <div className="flex items-center gap-4 md:col-span-3">
                  <span className="font-mono text-xs tabular-nums text-[#969C95] transition-colors group-hover:text-[#C5FF4A]">
                    {String(idx + 1).padStart(2, '0')}
                  </span>
                  <span className="font-mono text-xs tracking-wider text-[#C5FF4A] uppercase">
                    {entry.kind}
                  </span>
                </div>

                <div className="md:col-span-5">
                  <h3 className="font-display text-xl font-semibold tracking-tight text-[#F4F5F0]">
                    {entry.title}
                  </h3>
                  <p className="mt-1 font-mono text-xs text-[#969C95]">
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
