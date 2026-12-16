import {useState} from 'react';
import {EXPLORED_TOOLS, SKILL_CLUSTERS} from '../data/portfolio';
import {ScrollReveal} from './InteractivePrimitives';

export function SkillsSection() {
  const [activeClusterId, setActiveClusterId] = useState<string | null>(null);

  const activeCluster =
    SKILL_CLUSTERS.find((cluster) => cluster.id === activeClusterId) || null;

  return (
    <section id="skills" className="border-b border-[#252B26] py-20 sm:py-24">
      <div className="mx-auto max-w-[1280px] px-5 sm:px-8">
        <ScrollReveal>
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div>
              <p className="font-mono text-xs tracking-[0.16em] text-[#C5FF4A] uppercase">
                Capabilities &amp; Ecosystem
              </p>
              <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-[#F4F5F0] sm:text-4xl lg:text-[2.75rem]">
                Skills &amp; Tools
              </h2>
            </div>
            <p className="max-w-md text-sm leading-relaxed text-[#969C95]">
              Select or hover any discipline below to trace how capabilities
              connect to the platforms I&apos;ve explored across software, AI,
              data, and creative production.
            </p>
          </div>
        </ScrollReveal>

        {/* 4-Quadrant Architectural Skill Map (no percentage bars, no pills) */}
        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2">
          {SKILL_CLUSTERS.map((cluster, idx) => {
            const isSelected = activeClusterId === cluster.id;
            return (
              <ScrollReveal key={cluster.id} delayMs={idx * 60}>
                <div
                  onMouseEnter={() => setActiveClusterId(cluster.id)}
                  onMouseLeave={() => setActiveClusterId(null)}
                  onClick={() =>
                    setActiveClusterId((prev) =>
                      prev === cluster.id ? null : cluster.id,
                    )
                  }
                  role="button"
                  tabIndex={0}
                  aria-pressed={isSelected}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      setActiveClusterId((prev) =>
                        prev === cluster.id ? null : cluster.id,
                      );
                    }
                  }}
                  className={`flex h-full cursor-pointer flex-col justify-between rounded-2xl border p-6 transition-colors duration-200 sm:p-8 ${
                    isSelected
                      ? 'border-[#C5FF4A]/70 bg-[#111512]'
                      : 'border-[#252B26] bg-[#111512]/55 hover:border-[#3A443C]'
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between">
                      <span
                        className={`font-mono text-xs tabular-nums tracking-[0.14em] ${
                          isSelected ? 'text-[#C5FF4A]' : 'text-[#969C95]'
                        }`}
                      >
                        {cluster.index}
                      </span>
                      <span className="font-mono text-[11px] text-[#969C95]">
                        {cluster.skills.length} areas
                      </span>
                    </div>

                    <h3 className="mt-4 font-display text-2xl font-semibold tracking-tight text-[#F4F5F0]">
                      {cluster.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-[#969C95]">
                      {cluster.summary}
                    </p>
                  </div>

                  {/* Clean typographic list with subtle hairline rows */}
                  <ul className="mt-6 grid grid-cols-1 gap-x-6 gap-y-2 border-t border-[#252B26] pt-5 sm:grid-cols-2">
                    {cluster.skills.map((skill) => (
                      <li
                        key={skill}
                        className="text-sm leading-snug text-[#F4F5F0]/88"
                      >
                        {skill}
                      </li>
                    ))}
                  </ul>
                </div>
              </ScrollReveal>
            );
          })}
        </div>

        {/* Explored Tools & Platforms Matrix */}
        <ScrollReveal delayMs={120}>
          <div className="mt-10 rounded-2xl border border-[#252B26] bg-[#111512]/60 p-6 sm:p-8">
            <div className="flex flex-col justify-between gap-3 border-b border-[#252B26] pb-5 sm:flex-row sm:items-center">
              <div>
                <h3 className="font-display text-xl font-semibold text-[#F4F5F0]">
                  Tools &amp; Platforms Explored
                </h3>
                <p className="mt-1 text-xs text-[#969C95]">
                  Practical platforms used across builds, experiments, and
                  creative production—presented as active tools explored rather
                  than mastery claims.
                </p>
              </div>
              {activeCluster && (
                <span className="font-mono text-xs text-[#C5FF4A] whitespace-nowrap shrink-0">
                  Highlighting: {activeCluster.title}
                </span>
              )}
            </div>

            <div className="mt-6 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5">
              {EXPLORED_TOOLS.map((tool) => {
                const isLinked = activeCluster
                  ? activeCluster.linkedTools.includes(tool.name)
                  : false;
                const isDimmed = Boolean(activeCluster && !isLinked);

                return (
                  <div
                    key={tool.name}
                    className={`rounded-xl border p-4 transition-all duration-200 ${
                      isLinked
                        ? 'border-[#C5FF4A]/70 bg-[#090B0A]'
                        : 'border-[#252B26]/90 bg-[#090B0A]/60'
                    } ${isDimmed ? 'opacity-40' : 'opacity-100'}`}
                  >
                    <p
                      className={`text-sm font-semibold ${
                        isLinked ? 'text-[#C5FF4A]' : 'text-[#F4F5F0]'
                      }`}
                    >
                      {tool.name}
                    </p>
                    <p className="mt-1 text-xs leading-relaxed text-[#969C95]">
                      {tool.role}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
