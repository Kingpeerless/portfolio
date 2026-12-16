import {FOCUS_AREAS} from '../data/portfolio';
import {ScrollReveal} from './InteractivePrimitives';

export function IntroSection() {
  return (
    <section
      id="introduction"
      className="border-b border-[#252B26] py-20 sm:py-24"
    >
      <div className="mx-auto max-w-[1280px] px-5 sm:px-8">
        <ScrollReveal>
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-6">
              <p className="font-mono text-xs tracking-[0.16em] text-[#C5FF4A] uppercase">
                Practice &amp; Perspective
              </p>
              <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-[#F4F5F0] sm:text-4xl lg:text-[2.75rem]">
                Not limited to one medium.
              </h2>
            </div>
            <div className="lg:col-span-6">
              <p className="text-base leading-relaxed text-[#969C95] sm:text-lg">
                I enjoy working where technology meets creativity. Some days that
                means building a game or experimenting with AI-powered software.
                Other days it means developing characters, directing short films
                or exploring new ways to tell stories.
              </p>
            </div>
          </div>
        </ScrollReveal>

        <div className="mt-14 grid grid-cols-1 divide-y divide-[#252B26] border-t border-b border-[#252B26] md:grid-cols-3 md:divide-x md:divide-y-0">
          {FOCUS_AREAS.map((area, idx) => (
            <ScrollReveal key={area.index} delayMs={idx * 70}>
              <div className="group flex h-full flex-col justify-between p-6 transition-colors duration-200 hover:bg-[#111512]/80 sm:p-8">
                <div>
                  <div className="flex items-baseline justify-between">
                    <span className="font-mono text-xs tabular-nums tracking-[0.16em] text-[#969C95] transition-colors group-hover:text-[#C5FF4A]">
                      {area.index}
                    </span>
                    <span className="h-[1px] w-10 bg-[#252B26] transition-all duration-300 group-hover:w-16 group-hover:bg-[#C5FF4A]" />
                  </div>
                  <h3 className="mt-6 font-display text-2xl font-semibold tracking-tight text-[#F4F5F0]">
                    {area.title}
                  </h3>
                  <p className="mt-1.5 text-sm font-medium text-[#C5FF4A]/90">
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
