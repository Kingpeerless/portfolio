import {ArrowUpRight} from 'lucide-react';
import {useState} from 'react';
import {PROJECTS, type ProjectItem} from '../data/portfolio';
import {
  ResilientImage,
  ScrollReveal,
  TiltProjectCard,
} from './InteractivePrimitives';
import {ProjectModal} from './ProjectModal';

export function ProjectsSection() {
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);

  return (
    <section
      id="projects"
      className="border-b border-[#252B26] py-20 sm:py-24"
    >
      <div className="mx-auto max-w-[1280px] px-5 sm:px-8">
        <ScrollReveal>
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div>
              <p className="font-mono text-xs tracking-[0.16em] text-[#C5FF4A] uppercase">
                Selected Work
              </p>
              <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-[#F4F5F0] sm:text-4xl lg:text-[2.75rem]">
                Featured Projects
              </h2>
            </div>
            <p className="max-w-md text-sm leading-relaxed text-[#969C95] sm:text-base">
              Interactive software, AI governance prototypes, and generative film
              concepts. Select any project to inspect its scope, tools, and
              current status.
            </p>
          </div>
        </ScrollReveal>

        {/* Asymmetrical Bento Grid */}
        <div className="mt-12 grid grid-cols-1 gap-6 lg:grid-cols-12">
          {PROJECTS.map((project, idx) => (
            <div key={project.id} className={project.aspectClass}>
              <ScrollReveal delayMs={idx * 65} className="h-full">
                <TiltProjectCard
                  onClick={() => setSelectedProject(project)}
                  ariaLabel={`Inspect details for ${project.name}`}
                  cursorLabel="EXPLORE"
                  className="flex h-full flex-col justify-between"
                >
                  {/* Visual Preview */}
                  <div className="relative aspect-[16/10] w-full overflow-hidden border-b border-[#252B26] bg-[#090B0A]">
                    <ResilientImage
                      src={project.image}
                      alt={project.imageAlt}
                      fallbackTitle={project.name}
                      className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.04]"
                    />
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#111512] via-transparent to-black/20"
                    />
                    <span className="absolute top-4 left-4 font-mono text-xs tabular-nums tracking-[0.14em] text-[#F4F5F0]/90 bg-[#090B0A]/80 px-2.5 py-1 rounded">
                      {project.index}
                    </span>
                  </div>

                  {/* Editorial Card Body (Zero-Pill Metadata) */}
                  <div className="flex flex-1 flex-col justify-between p-6 sm:p-7">
                    <div>
                      <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-[#969C95]">
                        <span>{project.category}</span>
                        <span aria-hidden="true">·</span>
                        <span className="text-[#C5FF4A]/95">{project.status}</span>
                      </div>

                      <h3 className="mt-3 font-display text-2xl font-bold tracking-tight text-[#F4F5F0] transition-colors group-hover:text-[#C5FF4A]">
                        {project.name}
                      </h3>

                      {project.tagline && (
                        <p className="mt-1.5 text-sm font-medium text-[#F4F5F0]/85">
                          &ldquo;{project.tagline}&rdquo;
                        </p>
                      )}

                      <p className="mt-3 text-sm leading-relaxed text-[#969C95]">
                        {project.shortDescription}
                      </p>
                    </div>

                    <div className="mt-6 border-t border-[#252B26]/80 pt-4">
                      <p className="truncate font-mono text-xs text-[#969C95]">
                        {project.technologies.slice(0, 4).join(' · ')}
                      </p>

                      <div className="mt-4 flex items-center justify-between">
                        <span className="text-xs font-medium text-[#F4F5F0]/90">
                          Inspect Case Study
                        </span>
                        <ArrowUpRight
                          className="h-4 w-4 text-[#C5FF4A] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                          aria-hidden="true"
                        />
                      </div>
                    </div>
                  </div>
                </TiltProjectCard>
              </ScrollReveal>
            </div>
          ))}
        </div>
      </div>

      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </section>
  );
}
