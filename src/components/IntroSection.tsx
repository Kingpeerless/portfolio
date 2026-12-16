import {FOCUS_AREAS} from '../data/portfolio';
import {RoomThreshold, ScrollReveal} from './InteractivePrimitives';

export function IntroSection() {
  return (
    <section id="introduction" className="pb-20 sm:pb-28">
      <RoomThreshold
        roomNumber="01"
        roomTitle="The Practice"
        subtitle="Multi-Disciplinary Studio"
      />

      <div className="mx-auto mt-14 max-w-[1360px] px-5 sm:px-8">
        <ScrollReveal>
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-7">
              <h2 className="font-display text-[clamp(2.2rem,5vw,4.5rem)] font-bold leading-[0.98] tracking-tight text-[#F4F5F0]">
                Not limited to{' '}
                <span className="text-[#C5FF4A]">one medium.</span>
              </h2>
            </div>
            <div className="lg:col-span-5">
              <p className="text-base leading-relaxed text-[#969C95] sm:text-lg">
                I enjoy working where technology meets creativity. Some days
                that means building a game or experimenting with AI-powered
                software. Other days it means developing characters, directing
                short films or exploring new ways to tell stories.
              </p>
            </div>
          </div>
        </ScrollReveal>

        {/* Open Architectural Triptych (no boxed cards) */}
        <div className="mt-16 grid grid-cols-1 gap-10 border-t border-[#252B26] pt-10 md:grid-cols-3 md:gap-8">
          {FOCUS_AREAS.map((area, idx) => (
            <ScrollReveal key={area.index} delayMs={idx * 75}>
              <div className="group relative flex h-full flex-col justify-between pb-4">
                <div>
                  <div className="flex items-baseline justify-between border-b border-[#252B26]/80 pb-4">
                    <span className="font-mono text-3xl font-medium tabular-nums text-[#F4F5F0]/25 transition-colors duration-300 group-hover:text-[#C5FF4A]">
                      {area.index}
                    </span>
                    <span className="font-mono text-[11px] tracking-[0.18em] text-[#969C95] uppercase">
                      Discipline
                    </span>
                  </div>
                  <h3 className="mt-6 font-display text-3xl font-bold tracking-tight text-[#F4F5F0]">
                    {area.title}
                  </h3>
                  <p className="mt-2 text-sm font-medium text-[#C5FF4A]">
                    {area.subtitle}
                  </p>
                </div>

                <p className="mt-5 text-sm leading-relaxed text-[#969C95]">
                  {area.description}
                </p>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
