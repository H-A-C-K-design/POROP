import React from 'react';
import { ArrowRight } from 'lucide-react';
import { ProjectItem } from '../data/portfolioData';
import { useInView } from '../hooks/useInView';

interface ProjectsSectionProps {
  projects: ProjectItem[];
  onSelectProject: (project: ProjectItem) => void;
  onViewAll: () => void;
}

const projectPageAnchor: Record<string, string> = {
  cyberforge: '#page-04',
  memocheck: '#page-05',
  'ape-pentest': '#page-06',
};

export const ProjectsSection: React.FC<ProjectsSectionProps> = ({
  projects,
  onSelectProject,
}) => {
  const { ref, inView } = useInView<HTMLElement>(0.05);

  const jumpToTarget = (selector: string) => {
    const el = document.querySelector(selector);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <section
      ref={ref}
      id="page-03"
      data-page-num="3"
      className="md:min-h-[82vh] border-b border-white/10 bg-[#09090b] py-14 sm:py-20 md:py-24 flex items-center"
    >
      <div className="mx-auto w-full max-w-[1380px] px-5 sm:px-8 lg:px-12">
        <div className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#dc2626] mb-1">
          PAGE 03 // FEATURED SHOWCASE
        </div>

        {/* Section Header Bar */}
        <div className="flex flex-wrap items-center justify-between gap-4 pb-8">
          <div className="overflow-hidden">
            <h2
              className={`font-[Oswald] text-[26px] sm:text-[34px] font-semibold uppercase tracking-[0.06em] text-white ${
                inView ? 'anim-mask-up' : 'anim-paused'
              }`}
              style={{ animationDelay: '40ms' }}
            >
              SELECTED PROJECTS
            </h2>
          </div>

          <button
            type="button"
            onClick={() => jumpToTarget('#page-04')}
            style={{ animationDelay: '120ms' }}
            className={`group inline-flex items-center gap-2.5 text-[11px] font-semibold uppercase tracking-[0.14em] text-zinc-300 hover:text-white transition-colors cursor-pointer ${
              inView ? 'anim-fade-right' : 'anim-paused'
            }`}
          >
            <span>VIEW ALL CASE STUDIES BELOW</span>
            <ArrowRight className="w-4 h-4 text-zinc-400 group-hover:text-[#dc2626] group-hover:translate-x-1 transition-all" />
          </button>
        </div>

        {/* 3-Column Project Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-7 lg:gap-8">
          {projects.map((project, idx) => {
            const cardDelay = 120 + idx * 130;
            const metaDelay = 220 + idx * 130;
            const anchor = projectPageAnchor[project.id];
            return (
              <article
                key={project.id}
                onClick={() =>
                  anchor ? jumpToTarget(anchor) : onSelectProject(project)
                }
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    if (anchor) jumpToTarget(anchor);
                    else onSelectProject(project);
                  }
                }}
                tabIndex={0}
                role="button"
                className="group cursor-pointer focus:outline-none"
              >
                {/* Browser / UI Preview Frame */}
                <div
                  style={{ animationDelay: `${cardDelay}ms` }}
                  className={`cinema-sheen-layer relative aspect-[16/10] w-full overflow-hidden border border-white/12 bg-[#111114] transition-all duration-300 group-hover:border-[#dc2626]/60 group-hover:shadow-[0_10px_35px_rgba(220,38,38,0.16)] ${
                    inView ? 'anim-clip-curtain cinema-sheen-active' : 'anim-paused'
                  }`}
                >
                  {project.image ? (
                    <img
                      src={project.image}
                      alt={`${project.title} preview`}
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                    />
                  ) : (
                    <div className="flex h-full w-full items-center justify-center bg-zinc-900 text-xs uppercase tracking-widest text-zinc-500">
                      {project.title}
                    </div>
                  )}

                  <div className="pointer-events-none absolute top-3 right-3 rounded-sm border border-white/15 bg-black/75 px-2 py-0.5 text-[9px] font-semibold uppercase tracking-[0.12em] text-zinc-200 opacity-0 backdrop-blur-sm transition-opacity duration-300 group-hover:opacity-100">
                    JUMP TO FULL PAGE
                  </div>
                </div>

                {/* Card Metadata Footer matching Reference Layout */}
                <div
                  style={{ animationDelay: `${metaDelay}ms` }}
                  className={`mt-4 flex items-center justify-between gap-3 ${
                    inView ? 'anim-fade-up' : 'anim-paused'
                  }`}
                >
                  <div className="flex items-center gap-3.5 min-w-0">
                    <span className="font-[Oswald] text-[30px] sm:text-[34px] font-semibold leading-none text-[#dc2626] tabular-nums shrink-0">
                      {project.index}
                    </span>
                    <div className="min-w-0">
                      <h3 className="truncate font-[Oswald] text-[15px] sm:text-[16px] font-semibold uppercase tracking-[0.04em] text-white group-hover:text-[#f87171] transition-colors">
                        {project.title}
                      </h3>
                      <p className="truncate text-[10px] sm:text-[10.5px] font-medium uppercase tracking-[0.12em] text-zinc-400">
                        {project.category}
                      </p>
                    </div>
                  </div>

                  <ArrowRight className="w-4 h-4 shrink-0 text-zinc-400 transition-all duration-300 group-hover:translate-x-1.5 group-hover:text-white" />
                </div>

                <p className="mt-3 text-xs leading-relaxed text-zinc-400">
                  {project.description}
                </p>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
};
