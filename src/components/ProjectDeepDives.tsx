import React from 'react';
import { motion } from 'framer-motion';
import {
  CheckCircle2,
  ExternalLink,
  Github,
  Lock,
  ShieldAlert,
  Terminal,
} from 'lucide-react';
import { portfolioData, ProjectItem } from '../data/portfolioData';
import {
  GlitchReveal,
  ImageReveal,
  RevealBlock,
  StaggerGroup,
  StaggerItem,
  TextReveal,
} from '../motion/RevealPrimitives';
import { ImageMaskKind, MOTION_TIMING } from '../motion/revealConfig';

const CaseStudySpread: React.FC<{
  pageNum: number;
  pageId: string;
  project: ProjectItem;
  mask: ImageMaskKind;
  reversed?: boolean;
  extraHighlight?: { label: string; items: string[] };
}> = ({ pageNum, pageId, project, mask, reversed = false, extraHighlight }) => {
  return (
    <section
      id={pageId}
      data-page-num={pageNum}
      className="md:min-h-[85vh] border-b border-white/10 bg-[#09090b] py-14 sm:py-20 md:py-28 flex items-center"
    >
      <div className="mx-auto w-full max-w-[1380px] px-5 sm:px-8 lg:px-12">
        <div className="relative flex flex-wrap items-center justify-between gap-3 pb-8 border-b border-white/10">
          <div>
            <GlitchReveal
              text={`PAGE ${String(pageNum).padStart(2, '0')} // CASE STUDY ${project.index} · ${project.period}`}
              className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#dc2626]"
            />
            <TextReveal
              text={project.title}
              mode="char"
              as="h2"
              delay={0.08}
              className="mt-1 font-[Oswald] text-3xl sm:text-5xl font-semibold uppercase tracking-[0.04em] text-white"
            />
          </div>
          <RevealBlock variant="zoom" delay={0.14}>
            <span className="inline-block border border-white/15 bg-white/[0.03] px-3 py-1 text-[10.5px] font-semibold uppercase tracking-[0.14em] text-zinc-200">
              {project.status}
            </span>
          </RevealBlock>
          <span
            aria-hidden="true"
            data-gsap-line-x
            className="absolute bottom-0 left-0 h-[1.5px] w-44 bg-gradient-to-r from-[#dc2626] to-transparent"
          />
        </div>

        <div className="mt-12 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          {/* Preview Image with GSAP depth scrub + Masked Wipe */}
          <div
            data-gsap-showcase
            className={`lg:col-span-6 ${reversed ? 'lg:order-2' : 'lg:order-1'}`}
          >
            <div className="border border-white/15 bg-[#111114] overflow-hidden shadow-[0_20px_60px_rgba(0,0,0,0.75)]">
              {project.image && (
                <ImageReveal
                  src={project.image}
                  alt={project.title}
                  mask={mask}
                  imgClassName="w-full aspect-[16/10] object-cover"
                />
              )}
            </div>
            {extraHighlight && (
              <RevealBlock
                variant="slide"
                direction="up"
                delay={0.18}
                className="mt-5 border border-white/12 bg-white/[0.02] p-5"
              >
                <div className="text-[10.5px] font-bold uppercase tracking-[0.15em] text-[#dc2626]">
                  {extraHighlight.label}
                </div>
                <StaggerGroup
                  stagger={0.05}
                  className="mt-3 flex flex-wrap gap-2"
                >
                  {extraHighlight.items.map((st) => (
                    <StaggerItem key={st} variant="zoom">
                      <span className="inline-block border border-[#dc2626]/40 bg-[#dc2626]/10 px-3 py-1 font-mono text-[11px] text-zinc-200">
                        {st}
                      </span>
                    </StaggerItem>
                  ))}
                </StaggerGroup>
              </RevealBlock>
            )}
          </div>

          {/* Detailed Engineering Notes */}
          <RevealBlock
            variant="blur"
            direction={reversed ? 'right' : 'left'}
            delay={0.14}
            className={`lg:col-span-6 ${reversed ? 'lg:order-1' : 'lg:order-2'}`}
          >
            <p className="text-sm font-semibold uppercase tracking-[0.1em] text-[#ef4444]">
              {project.subtitle}
            </p>
            <TextReveal
              text={project.description}
              mode="word"
              as="p"
              stagger={0.014}
              className="mt-3.5 text-base sm:text-lg leading-relaxed text-zinc-200"
            />

            <div className="mt-7">
              <h3 className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#dc2626]">
                VERIFIED ARCHITECTURE &amp; SECURITY NOTES
              </h3>
              <StaggerGroup
                stagger={0.07}
                className="mt-3.5 space-y-3"
              >
                {project.architectureNotes.map((note) => (
                  <StaggerItem
                    key={note}
                    variant="slide"
                    direction="up"
                    className="flex items-start gap-2.5 text-sm leading-relaxed text-zinc-300"
                  >
                    <CheckCircle2 className="w-4 h-4 text-[#dc2626] shrink-0 mt-0.5" />
                    <span>{note}</span>
                  </StaggerItem>
                ))}
              </StaggerGroup>
            </div>

            <div className="mt-7">
              <h3 className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#dc2626]">
                TECHNOLOGY STACK ({project.techStack.length})
              </h3>
              <StaggerGroup
                stagger={0.03}
                className="mt-3 flex flex-wrap gap-2"
              >
                {project.techStack.map((tech) => (
                  <StaggerItem key={tech} variant="zoom">
                    <span className="inline-block border border-white/15 bg-white/[0.02] px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.1em] text-zinc-200">
                      {tech}
                    </span>
                  </StaggerItem>
                ))}
              </StaggerGroup>
            </div>

            <div className="mt-8 flex flex-wrap gap-3">
              {project.liveUrl && (
                <motion.a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noreferrer"
                  whileHover={{ scale: 1.03 }}
                  whileTap={{ scale: 0.97 }}
                  className="inline-flex items-center gap-2 bg-[#dc2626] px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.14em] text-white hover:bg-[#b91c1c] transition-colors"
                >
                  <span>Live Deployment</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </motion.a>
              )}
              {project.githubUrl && (
                <motion.a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noreferrer"
                  whileHover={{ scale: 1.03, borderColor: '#dc2626' }}
                  whileTap={{ scale: 0.97 }}
                  className="inline-flex items-center gap-2 border border-white/20 bg-white/[0.03] px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.14em] text-white transition-colors"
                >
                  <Github className="w-4 h-4" />
                  <span>Inspect GitHub Repo</span>
                </motion.a>
              )}
            </div>
          </RevealBlock>
        </div>
      </div>
    </section>
  );
};

export const ProjectDeepDives: React.FC = () => {
  const { selectedProjects, additionalFeaturedProjects, publicRepositories } =
    portfolioData;

  const offensiveRepos = publicRepositories.slice(0, 3);
  const defensiveRepos = publicRepositories.slice(3, 7);

  return (
    <>
      {/* PAGE 04: CyberForge Academy — Diagonal Wipe */}
      <CaseStudySpread
        pageNum={4}
        pageId="page-04"
        project={selectedProjects[0]}
        mask="diagonal"
      />

      {/* PAGE 05: MEMOCHECK — Circular Iris Mask */}
      <CaseStudySpread
        pageNum={5}
        pageId="page-05"
        project={selectedProjects[1]}
        mask="circle"
        reversed
        extraHighlight={{
          label: 'REAL-TIME ON-CHAIN VERIFICATION STATES',
          items: ['VALID', 'INVALID', 'REVOKED', 'UNABLE TO VERIFY'],
        }}
      />

      {/* PAGE 06: APE Pentest Engine — Shutter Clipping Path */}
      <CaseStudySpread
        pageNum={6}
        pageId="page-06"
        project={selectedProjects[2]}
        mask="iris"
      />

      {/* PAGE 07: Active Private R&D Builds */}
      <section
        id="page-07"
        data-page-num="7"
        className="md:min-h-[85vh] border-b border-white/10 bg-[#09090b] py-14 sm:py-20 md:py-28 flex items-center"
      >
        <div className="mx-auto w-full max-w-[1380px] px-5 sm:px-8 lg:px-12">
          <div className="relative flex flex-wrap items-center justify-between gap-3 pb-8 border-b border-white/10">
            <div>
              <GlitchReveal
                text="PAGE 07 // ACTIVE PRIVATE R&D SYSTEMS"
                className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#dc2626]"
              />
              <TextReveal
                text="CIVICSHIELD AI · CYBROX · SHADOWCHAT"
                mode="word"
                as="h2"
                className="mt-1 font-[Oswald] text-3xl sm:text-5xl font-semibold uppercase tracking-[0.04em] text-white"
              />
            </div>
            <RevealBlock variant="rotate" delay={0.12}>
              <span className="inline-flex items-center gap-2 border border-white/15 bg-white/[0.03] px-3 py-1 text-[10.5px] font-semibold uppercase tracking-[0.14em] text-zinc-300">
                <Lock className="w-3.5 h-3.5 text-[#dc2626]" />
                <span>IN ACTIVE DEVELOPMENT</span>
              </span>
            </RevealBlock>
            <span
              aria-hidden="true"
              data-gsap-line-x
              className="absolute bottom-0 left-0 h-[1.5px] w-44 bg-gradient-to-r from-[#dc2626] to-transparent"
            />
          </div>

          <StaggerGroup
            stagger={MOTION_TIMING.stagger.card}
            className="mt-12 space-y-6"
          >
            {additionalFeaturedProjects.map((proj) => (
              <StaggerItem key={proj.id} variant="flip3d" direction="up">
                <article className="border border-white/12 bg-white/[0.02] p-6 sm:p-8 grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
                  <div className="lg:col-span-5">
                    <div className="flex items-center gap-3 text-[11px] font-bold uppercase tracking-[0.14em]">
                      <span className="font-[Oswald] text-2xl text-[#dc2626]">
                        {proj.index}
                      </span>
                      <span className="text-zinc-400">{proj.period}</span>
                      <span className="border border-white/15 bg-black/50 px-2.5 py-0.5 text-zinc-300">
                        {proj.status}
                      </span>
                    </div>
                    <h3 className="mt-2.5 font-[Oswald] text-2xl sm:text-3xl font-semibold uppercase text-white">
                      {proj.title}
                    </h3>
                    <p className="mt-1 text-xs font-semibold uppercase tracking-[0.08em] text-[#ef4444]">
                      {proj.subtitle}
                    </p>
                    <div className="mt-4 flex flex-wrap gap-1.5">
                      {proj.techStack.map((t) => (
                        <span
                          key={t}
                          className="border border-white/15 bg-black/40 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.08em] text-zinc-200"
                        >
                          {t}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="lg:col-span-7 space-y-4">
                    <p className="text-sm sm:text-base leading-relaxed text-zinc-200">
                      {proj.description}
                    </p>
                    <ul className="space-y-2 border-t border-white/10 pt-4">
                      {proj.architectureNotes.map((note) => (
                        <li
                          key={note}
                          className="flex items-start gap-2.5 text-xs sm:text-sm text-zinc-300"
                        >
                          <ShieldAlert className="w-4 h-4 text-[#dc2626] shrink-0 mt-0.5" />
                          <span>{note}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </article>
              </StaggerItem>
            ))}
          </StaggerGroup>
        </div>
      </section>

      {/* PAGE 08: Offensive Security & Platform Repositories */}
      <section
        id="page-08"
        data-page-num="8"
        className="md:min-h-[85vh] border-b border-white/10 bg-[#09090b] py-14 sm:py-20 md:py-28 flex items-center"
      >
        <div className="mx-auto w-full max-w-[1380px] px-5 sm:px-8 lg:px-12">
          <div className="relative flex flex-wrap items-center justify-between gap-3 pb-8 border-b border-white/10">
            <div>
              <GlitchReveal
                text="PAGE 08 // OFFENSIVE & PLATFORM REPOSITORIES"
                className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#dc2626]"
              />
              <TextReveal
                text="BUG BOUNTY · ADMIN CONTROL · SCANNER"
                mode="word"
                as="h2"
                className="mt-1 font-[Oswald] text-3xl sm:text-5xl font-semibold uppercase tracking-[0.04em] text-white"
              />
            </div>
            <span className="text-[11px] font-semibold uppercase tracking-[0.14em] text-zinc-400">
              GITHUB.COM/H-A-C-K-DESIGN
            </span>
            <span
              aria-hidden="true"
              data-gsap-line-x
              className="absolute bottom-0 left-0 h-[1.5px] w-44 bg-gradient-to-r from-[#dc2626] to-transparent"
            />
          </div>

          <StaggerGroup
            stagger={MOTION_TIMING.stagger.card}
            className="mt-12 space-y-6"
          >
            {offensiveRepos.map((repo) => (
              <StaggerItem key={repo.githubUrl} variant="blur" direction="up">
                <article className="border border-white/12 bg-white/[0.02] p-6 sm:p-8 grid grid-cols-1 lg:grid-cols-12 gap-6 items-center hover:border-[#dc2626]/65 transition-colors">
                  <div className="lg:col-span-5">
                    <div className="flex items-center gap-3 text-[11px] font-bold uppercase tracking-[0.14em]">
                      <span className="text-[#dc2626]">{repo.date}</span>
                      <span className="font-mono text-zinc-400">
                        {repo.tech}
                      </span>
                    </div>
                    <h3 className="mt-2 font-[Oswald] text-2xl sm:text-3xl font-semibold uppercase text-white">
                      {repo.title}
                    </h3>
                    <div className="mt-4">
                      <motion.a
                        href={repo.githubUrl}
                        target="_blank"
                        rel="noreferrer"
                        whileHover={{ x: 4 }}
                        className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.14em] text-[#f87171] hover:text-white transition-colors"
                      >
                        <Github className="w-4 h-4" />
                        <span>Open Source Repo</span>
                        <ExternalLink className="w-3.5 h-3.5" />
                      </motion.a>
                    </div>
                  </div>

                  <div className="lg:col-span-7 space-y-3">
                    <p className="text-sm sm:text-base leading-relaxed text-zinc-200">
                      {repo.description}
                    </p>
                    {repo.highlights && (
                      <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 pt-2">
                        {repo.highlights.map((h) => (
                          <div
                            key={h}
                            className="flex items-center gap-2 border border-white/10 bg-black/40 px-3 py-2 text-xs text-zinc-300"
                          >
                            <Terminal className="w-3.5 h-3.5 text-[#dc2626] shrink-0" />
                            <span>{h}</span>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                </article>
              </StaggerItem>
            ))}
          </StaggerGroup>
        </div>
      </section>

      {/* PAGE 09: Defensive ML, CTF & Isolated Sandbox Repos */}
      <section
        id="page-09"
        data-page-num="9"
        className="md:min-h-[85vh] border-b border-white/10 bg-[#09090b] py-14 sm:py-20 md:py-28 flex items-center"
      >
        <div className="mx-auto w-full max-w-[1380px] px-5 sm:px-8 lg:px-12">
          <div className="relative flex flex-wrap items-center justify-between gap-3 pb-8 border-b border-white/10">
            <div>
              <GlitchReveal
                text="PAGE 09 // DEFENSIVE ML, CTF & LAB REPOSITORIES"
                className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#dc2626]"
              />
              <TextReveal
                text="PHISHING ML · SPIDER CTF · SANDBOX · 2FA"
                mode="word"
                as="h2"
                className="mt-1 font-[Oswald] text-3xl sm:text-5xl font-semibold uppercase tracking-[0.04em] text-white"
              />
            </div>
            <span className="text-[11px] font-semibold uppercase tracking-[0.14em] text-zinc-400">
              4 VERIFIED SECURITY REPOS
            </span>
            <span
              aria-hidden="true"
              data-gsap-line-x
              className="absolute bottom-0 left-0 h-[1.5px] w-44 bg-gradient-to-r from-[#dc2626] to-transparent"
            />
          </div>

          <StaggerGroup
            stagger={MOTION_TIMING.stagger.card}
            className="mt-12 grid grid-cols-1 md:grid-cols-2 gap-6"
          >
            {defensiveRepos.map((repo) => (
              <StaggerItem
                key={repo.githubUrl}
                variant="zoom"
                direction="up"
              >
                <article className="h-full border border-white/12 bg-white/[0.02] p-6 sm:p-7 flex flex-col justify-between hover:border-[#dc2626]/65 transition-colors">
                  <div>
                    <div className="flex items-center justify-between text-[11px] font-bold uppercase tracking-[0.14em]">
                      <span className="text-[#dc2626]">{repo.date}</span>
                      <span className="font-mono text-zinc-400">
                        {repo.tech}
                      </span>
                    </div>
                    <h3 className="mt-3 font-[Oswald] text-2xl sm:text-3xl font-semibold uppercase text-white">
                      {repo.title}
                    </h3>
                    <p className="mt-3 text-sm sm:text-base leading-relaxed text-zinc-300">
                      {repo.description}
                    </p>
                    {repo.highlights && (
                      <div className="mt-5 flex flex-wrap gap-2">
                        {repo.highlights.map((h) => (
                          <span
                            key={h}
                            className="border border-white/12 bg-black/40 px-3 py-1 text-[11px] text-zinc-300"
                          >
                            {h}
                          </span>
                        ))}
                      </div>
                    )}
                  </div>

                  <div className="mt-6 pt-4 border-t border-white/10">
                    <motion.a
                      href={repo.githubUrl}
                      target="_blank"
                      rel="noreferrer"
                      whileHover={{ x: 4 }}
                      className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.14em] text-[#f87171] hover:text-white transition-colors"
                    >
                      <Github className="w-4 h-4" />
                      <span>View Repository</span>
                      <ExternalLink className="w-3.5 h-3.5" />
                    </motion.a>
                  </div>
                </article>
              </StaggerItem>
            ))}
          </StaggerGroup>
        </div>
      </section>
    </>
  );
};
