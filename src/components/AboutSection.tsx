import {useState} from 'react';
import {SITE_CONFIG} from '../data/portfolio';
import {ScrollReveal} from './InteractivePrimitives';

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
    <section id="about" className="border-b border-[#252B26] py-20 sm:py-24">
      <div className="mx-auto max-w-[1280px] px-5 sm:px-8">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Biography Column */}
          <div className="lg:col-span-7">
            <ScrollReveal>
              <p className="font-mono text-xs tracking-[0.16em] text-[#C5FF4A] uppercase">
                About Me
              </p>
              <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-[#F4F5F0] sm:text-4xl lg:text-[2.75rem]">
                Curiosity is my starting point. Building is how I explore.
              </h2>

              <div className="mt-8 space-y-5 text-base leading-relaxed text-[#969C95] sm:text-lg">
                <p className="text-[#F4F5F0]/90">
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
                <p className="font-medium text-[#F4F5F0]">
                  I believe the best way to understand emerging technology is to
                  build with it.
                </p>
              </div>
            </ScrollReveal>
          </div>

          {/* Right Editorial Metadata & Process Loop */}
          <div className="lg:col-span-5">
            <ScrollReveal delayMs={80}>
              <div className="rounded-2xl border border-[#252B26] bg-[#111512] p-6 sm:p-8">
                <dl className="grid grid-cols-2 gap-6 border-b border-[#252B26] pb-6">
                  <div>
                    <dt className="font-mono text-[11px] tracking-[0.14em] text-[#969C95] uppercase">
                      Base
                    </dt>
                    <dd className="mt-1.5 text-sm font-medium text-[#F4F5F0]">
                      {SITE_CONFIG.location}
                    </dd>
                  </div>
                  <div>
                    <dt className="font-mono text-[11px] tracking-[0.14em] text-[#969C95] uppercase">
                      Identity
                    </dt>
                    <dd className="mt-1.5 text-sm font-medium text-[#F4F5F0]">
                      {SITE_CONFIG.handle}
                    </dd>
                  </div>
                  <div className="col-span-2">
                    <dt className="font-mono text-[11px] tracking-[0.14em] text-[#969C95] uppercase">
                      Focus Intersection
                    </dt>
                    <dd className="mt-1.5 text-sm font-medium text-[#F4F5F0]">
                      Software Development · Applied AI · Visual Storytelling
                    </dd>
                  </div>
                </dl>

                {/* Interactive Process Switcher */}
                <div className="mt-6">
                  <p className="font-mono text-[11px] tracking-[0.14em] text-[#C5FF4A] uppercase">
                    How Ideas Move
                  </p>
                  <div
                    role="tablist"
                    aria-label="Working stages"
                    className="mt-3 grid grid-cols-3 gap-1.5"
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
                          className={`min-h-[40px] rounded-lg px-2.5 py-2 text-left font-mono text-xs transition-colors ${
                            active
                              ? 'bg-[#C5FF4A] text-[#090B0A] font-semibold'
                              : 'bg-[#090B0A] text-[#969C95] hover:text-[#F4F5F0]'
                          }`}
                        >
                          <span className="tabular-nums">{stage.index}</span>
                        </button>
                      );
                    })}
                  </div>

                  <div className="mt-4 min-h-[86px]">
                    <h3 className="font-display text-lg font-semibold text-[#F4F5F0]">
                      {PROCESS_STAGES[activeStage].title}
                    </h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-[#969C95]">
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
