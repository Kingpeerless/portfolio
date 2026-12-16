import {useState} from 'react';
import {SITE_CONFIG} from '../data/portfolio';
import {RoomThreshold, ScrollReveal} from './InteractivePrimitives';

const PROCESS_STAGES = [
  {
    index: '01',
    title: 'Rough Concept',
    detail:
      'Starting from a question or creative spark—whether a game loop, an AI safety boundary, or a short film premise.',
  },
  {
    index: '02',
    title: 'Working Prototype',
    detail:
      'Testing tools hands-on, writing code or generating visual studies to see where an idea holds together in practice.',
  },
  {
    index: '03',
    title: 'Interactive Experience',
    detail:
      'Refining the interface, pacing, and visual craft into something people can directly play, inspect, or feel.',
  },
];

export function AboutSection() {
  const [activeStage, setActiveStage] = useState(0);

  return (
    <section id="about" className="pb-24 sm:pb-32">
      <RoomThreshold
        roomNumber="04"
        roomTitle="The Builder"
        subtitle="Biography & Ethos"
      />

      <div className="mx-auto mt-14 max-w-[1360px] px-5 sm:px-8">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Editorial Biography Monograph */}
          <div className="lg:col-span-7">
            <ScrollReveal>
              <h2 className="font-display text-[clamp(2.1rem,4.6vw,4rem)] font-bold leading-[1.02] tracking-tight text-[#F4F5F0]">
                Curiosity is my starting point.{' '}
                <span className="text-[#C5FF4A]">
                  Building is how I explore.
                </span>
              </h2>

              <div className="mt-10 max-w-2xl space-y-6 text-base leading-relaxed text-[#969C95] sm:text-lg">
                <p className="text-xl font-medium leading-relaxed text-[#F4F5F0] first-letter:float-left first-letter:mr-3 first-letter:font-display first-letter:text-5xl first-letter:font-bold first-letter:leading-none first-letter:text-[#C5FF4A]">
                  I&apos;m Stephen Ogbaretin, an independent builder and digital
                  creator from Nigeria.
                </p>
                <p>
                  My interests sit at the intersection of technology and
                  creativity. I enjoy taking ideas from rough concepts to
                  working prototypes, learning new tools and finding practical
                  ways to use AI.
                </p>
                <p>
                  My work ranges from interactive software and game development
                  to AI filmmaking, digital content and creative
                  experimentation.
                </p>
                <p className="border-t border-[#252B26] pt-6 font-display text-xl font-semibold text-[#F4F5F0]">
                  I believe the best way to understand emerging technology is to
                  build with it.
                </p>
              </div>
            </ScrollReveal>
          </div>

          {/* Right Marginalia & Studio Process Dial */}
          <div className="lg:col-span-5">
            <ScrollReveal delayMs={80}>
              <div className="border-t border-[#252B26] pt-6 lg:border-t-0 lg:border-l lg:pl-10">
                <dl className="grid grid-cols-2 gap-6 border-b border-[#252B26] pb-8">
                  <div>
                    <dt className="font-mono text-[11px] tracking-[0.16em] text-[#969C95] uppercase">
                      Base
                    </dt>
                    <dd className="mt-1.5 font-display text-lg font-semibold text-[#F4F5F0]">
                      {SITE_CONFIG.location}
                    </dd>
                  </div>
                  <div>
                    <dt className="font-mono text-[11px] tracking-[0.16em] text-[#969C95] uppercase">
                      Handle
                    </dt>
                    <dd className="mt-1.5 font-display text-lg font-semibold text-[#F4F5F0]">
                      {SITE_CONFIG.handle}
                    </dd>
                  </div>
                  <div className="col-span-2">
                    <dt className="font-mono text-[11px] tracking-[0.16em] text-[#969C95] uppercase">
                      Working Intersection
                    </dt>
                    <dd className="mt-1.5 text-sm leading-relaxed text-[#F4F5F0]/85">
                      Software Development · Applied AI · Creative Storytelling
                    </dd>
                  </div>
                </dl>

                <div className="mt-8">
                  <p className="font-mono text-[11px] tracking-[0.16em] text-[#C5FF4A] uppercase">
                    How Ideas Move
                  </p>
                  <div
                    role="tablist"
                    aria-label="Working stages"
                    className="mt-4 flex items-center gap-6 border-b border-[#252B26] pb-3"
                  >
                    {PROCESS_STAGES.map((stage, idx) => {
                      const active = activeStage === idx;
                      return (
                        <button
                          key={stage.index}
                          type="button"
                          role="tab"
                          aria-selected={active}
                          onClick={() => setActiveStage(idx)}
                          className={`font-mono text-xs tracking-[0.14em] tabular-nums transition-colors ${
                            active
                              ? 'text-[#C5FF4A] font-semibold'
                              : 'text-[#969C95] hover:text-[#F4F5F0]'
                          }`}
                        >
                          {stage.index}
                        </button>
                      );
                    })}
                  </div>

                  <div className="mt-5 min-h-[96px]">
                    <h3 className="font-display text-2xl font-bold text-[#F4F5F0]">
                      {PROCESS_STAGES[activeStage].title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-[#969C95]">
                      {PROCESS_STAGES[activeStage].detail}
                    </p>
                  </div>
                </div>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </div>
    </section>
  );
}
