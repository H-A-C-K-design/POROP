import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { ProjectItem } from '../data/portfolioData';
import {
  GlitchReveal,
  ImageReveal,
  StaggerGroup,
  StaggerItem,
  TextReveal,
} from '../motion/RevealPrimitives';
import { ImageMaskKind, MOTION_TIMING } from '../motion/revealConfig';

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

const cardMasks: ImageMaskKind[] = ['diagonal', 'circle', 'shutter'];

export const ProjectsSection: React.FC<ProjectsSectionProps> = ({
  projects,
  onSelectProject,
}) => {
  const jumpToTarget = (selector: string) => {
    const el = document.querySelector(selector);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <section
      id="page-03"
      data-page-num="3"
      className="md:min-h-[82vh] border-b border-white/10 bg-[#09090b] py-14 sm:py-20 md:py-24 flex items-center"
    >
      <div className="mx-auto w-full max-w-[1380px] px-5 sm:px-8 lg:px-12">
        <GlitchReveal
          text="PAGE 03 // FEATURED SHOWCASE"
          className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#dc2626] mb-1"
        />

        {/* Section Header Bar */}
        <div className="relative flex flex-wrap items-center justify-between gap-4 pb-8 border-b border-white/10">
          <TextReveal
            text="SELECTED PROJECTS"
            mode="word"
            as="h2"
            delay={0.05}
            className="font-[Oswald] text-[26px] sm:text-[34px] font-semibold uppercase tracking-[0.06em] text-white"
          />

          <motion.button
            type="button"
            onClick={() => jumpToTarget('#page-04')}
            whileHover={{ x: 4 }}
            whileTap={{ scale: 0.96 }}
            className="group inline-flex items-center gap-2.5 text-[11px] font-semibold uppercase tracking-[0.14em] text-zinc-300 hover:text-white transition-colors cursor-pointer"
          >
            <span>VIEW ALL CASE STUDIES BELOW</span>
            <ArrowRight className="w-4 h-4 text-zinc-400 group-hover:text-[#dc2626] group-hover:translate-x-1 transition-all" />
          </motion.button>

          <span
            aria-hidden="true"
            data-gsap-line-x
            className="absolute bottom-0 left-0 h-[1.5px] w-44 bg-gradient-to-r from-[#dc2626] to-transparent"
          />
        </div>

        {/* 3-Column Project Grid with Staggered Mask Reveals (Diagonal, Circle, Shutter) */}
        <StaggerGroup
          stagger={MOTION_TIMING.stagger.card}
          className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-7 lg:gap-8"
        >
          {projects.map((project, idx) => {
            const anchor = projectPageAnchor[project.id];
            const maskType = cardMasks[idx % cardMasks.length];
            return (
              <StaggerItem
                key={project.id}
                variant="flip3d"
                direction="up"
                className="group"
              >
                <article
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
                  className="cursor-pointer focus:outline-none"
                >
                  {/* Masked Preview Frame */}
                  <div className="relative aspect-[16/10] w-full overflow-hidden border border-white/12 bg-[#111114] transition-all duration-300 group-hover:border-[#dc2626]/60 group-hover:shadow-[0_10px_35px_rgba(220,38,38,0.16)]">
                    {project.image ? (
                      <ImageReveal
                        src={project.image}
                        alt={`${project.title} preview`}
                        mask={maskType}
                        delay={idx * 0.12}
                        className="h-full w-full"
                        imgClassName="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.04]"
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

                  {/* Card Metadata Footer */}
                  <div className="mt-4 flex items-center justify-between gap-3">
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
              </StaggerItem>
            );
          })}
        </StaggerGroup>
      </div>
    </section>
  );
};
