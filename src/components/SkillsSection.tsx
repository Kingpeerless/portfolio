import {useState} from 'react';
import {EXPLORED_TOOLS, SKILL_CLUSTERS} from '../data/portfolio';
import {RoomThreshold, ScrollReveal} from './InteractivePrimitives';

export function SkillsSection() {
  const [activeClusterId, setActiveClusterId] = useState<string>('software');

  const activeCluster =
    SKILL_CLUSTERS.find((cluster) => cluster.id === activeClusterId) ||
    SKILL_CLUSTERS[0];

  return (
    <section id="skills" className="pb-24 sm:pb-32">
      <RoomThreshold
        roomNumber="05"
        roomTitle="Capabilities"
        subtitle="Skill Map & Platforms"
      />

      <div className="mx-auto mt-14 max-w-[1360px] px-5 sm:px-8">
        <ScrollReveal>
          <div className="flex flex-col justify-between gap-6 border-b border-[#252B26] pb-10 lg:flex-row lg:items-end">
            <div>
              <h2 className="font-display text-[clamp(2.2rem,5vw,4.5rem)] font-bold leading-[0.98] tracking-tight text-[#F4F5F0]">
                Skills &amp; Tools
              </h2>
            </div>
            <p className="max-w-md text-sm leading-relaxed text-[#969C95] sm:text-base">
              Select a discipline row on the left to trace which tools and
              platforms I&apos;ve explored across that area—framed honestly
              without artificial skill scores.
            </p>
          </div>
        </ScrollReveal>

        <div className="mt-12 grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Left: Interactive Architectural Discipline Index (no boxed cards) */}
          <div className="divide-y divide-[#252B26] border-b border-[#252B26] lg:col-span-7">
            {SKILL_CLUSTERS.map((cluster, idx) => {
              const isSelected = activeClusterId === cluster.id;
              return (
                <ScrollReveal key={cluster.id} delayMs={idx * 50}>
                  <div
                    onMouseEnter={() => setActiveClusterId(cluster.id)}
                    onClick={() => setActiveClusterId(cluster.id)}
                    role="button"
                    tabIndex={0}
                    aria-pressed={isSelected}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault();
                        setActiveClusterId(cluster.id);
                      }
                    }}
                    className={`cursor-pointer py-7 transition-colors duration-200 ${
                      isSelected ? 'bg-[#111512]/55 px-4 sm:px-6' : 'px-1'
                    }`}
                  >
                    <div className="flex items-baseline justify-between gap-4">
                      <div className="flex items-baseline gap-4">
                        <span
                          className={`font-mono text-xs tabular-nums ${
                            isSelected ? 'text-[#C5FF4A]' : 'text-[#969C95]'
                          }`}
                        >
                          {cluster.index}
                        </span>
                        <h3
                          className={`font-display text-2xl font-bold tracking-tight transition-colors sm:text-3xl ${
                            isSelected ? 'text-[#C5FF4A]' : 'text-[#F4F5F0]'
                          }`}
                        >
                          {cluster.title}
                        </h3>
                      </div>
                      <span className="font-mono text-[11px] text-[#969C95]">
                        {cluster.skills.length} items
                      </span>
                    </div>

                    <p className="mt-2.5 max-w-xl text-sm leading-relaxed text-[#969C95]">
                      {cluster.summary}
                    </p>

                    <p className="mt-4 text-sm leading-relaxed text-[#F4F5F0]/90">
                      {cluster.skills.join('  ·  ')}
                    </p>
                  </div>
                </ScrollReveal>
              );
            })}
          </div>

          {/* Right: Live Connected Tools & Platforms Matrix */}
          <div className="lg:col-span-5">
            <ScrollReveal delayMs={80}>
              <div className="sticky top-24 border border-[#252B26] bg-[#0B0E0C] p-6 sm:p-8">
                <div className="border-b border-[#252B26] pb-4">
                  <p className="font-mono text-[11px] tracking-[0.16em] text-[#C5FF4A] uppercase">
                    Platforms Explored
                  </p>
                  <p className="mt-1.5 text-sm font-medium text-[#F4F5F0]">
                    Linked to: {activeCluster.title}
                  </p>
                  <p className="mt-1 text-xs leading-relaxed text-[#969C95]">
                    Tools explored in hands-on builds and experiments (no claim
                    of exhaustive mastery).
                  </p>
                </div>

                <div className="mt-5 divide-y divide-[#252B26]/80">
                  {EXPLORED_TOOLS.map((tool) => {
                    const isLinked = activeCluster.linkedTools.includes(
                      tool.name,
                    );
                    return (
                      <div
                        key={tool.name}
                        className={`flex items-baseline justify-between gap-4 py-3 transition-opacity duration-200 ${
                          isLinked ? 'opacity-100' : 'opacity-35'
                        }`}
                      >
                        <span
                          className={`font-display text-base font-semibold ${
                            isLinked ? 'text-[#C5FF4A]' : 'text-[#F4F5F0]'
                          }`}
                        >
                          {tool.name}
                        </span>
                        <span className="text-right text-xs text-[#969C95]">
                          {tool.role}
                        </span>
                      </div>
                    );
                  })}
                </div>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </div>
    </section>
  );
}
