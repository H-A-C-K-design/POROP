import React from 'react';
import { motion } from 'framer-motion';
import {
  Award,
  Briefcase,
  CheckCircle2,
  ExternalLink,
  Flag,
  Rocket,
  Trophy,
} from 'lucide-react';
import { CredentialItem, portfolioData } from '../data/portfolioData';
import {
  GlitchReveal,
  RevealBlock,
  StaggerGroup,
  StaggerItem,
  TextReveal,
} from '../motion/RevealPrimitives';
import { MOTION_TIMING, RevealKind } from '../motion/revealConfig';

const CredentialCardGrid: React.FC<{
  heading: string;
  items: CredentialItem[];
  cardVariant?: RevealKind;
}> = ({ heading, items, cardVariant = 'zoom' }) => (
  <div>
    <h3 className="text-xs font-bold uppercase tracking-[0.16em] text-[#dc2626] mb-4">
      {heading} ({items.length})
    </h3>
    <StaggerGroup
      stagger={0.055}
      className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5"
    >
      {items.map((cred) => (
        <StaggerItem
          key={cred.title}
          variant={cardVariant}
          direction="up"
          className="border border-white/12 bg-white/[0.02] p-5 flex flex-col justify-between"
        >
          <div>
            <div className="flex items-center justify-between text-[10px] font-bold uppercase tracking-[0.14em]">
              <span className="text-[#dc2626]">{cred.type}</span>
              <span className="text-zinc-400">{cred.date}</span>
            </div>
            <h4 className="mt-2.5 text-base font-semibold text-white">
              {cred.title}
            </h4>
            <p className="mt-1 text-xs text-zinc-400">{cred.issuer}</p>
            {cred.credentialId && (
              <span className="mt-3 inline-block border border-white/10 bg-black/50 px-2.5 py-0.5 font-mono text-[10px] text-zinc-300">
                ID: {cred.credentialId}
              </span>
            )}
          </div>

          {(cred.verifyUrl || cred.pdfUrl) && (
            <div className="mt-4 pt-3 border-t border-white/10 flex flex-wrap gap-2">
              {cred.verifyUrl && (
                <motion.a
                  href={cred.verifyUrl}
                  target="_blank"
                  rel="noreferrer"
                  whileHover={{ scale: 1.04 }}
                  whileTap={{ scale: 0.96 }}
                  className="inline-flex items-center gap-1 border border-[#dc2626]/60 bg-[#dc2626]/10 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.1em] text-[#f87171] hover:bg-[#dc2626] hover:text-white transition-colors"
                >
                  <span>Verify</span>
                  <ExternalLink className="w-3 h-3" />
                </motion.a>
              )}
              {cred.pdfUrl && (
                <motion.a
                  href={cred.pdfUrl}
                  target="_blank"
                  rel="noreferrer"
                  whileHover={{ scale: 1.04 }}
                  whileTap={{ scale: 0.96 }}
                  className="inline-flex items-center gap-1 border border-white/15 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.1em] text-zinc-200 hover:border-white/40 transition-colors"
                >
                  <span>PDF</span>
                  <ExternalLink className="w-3 h-3" />
                </motion.a>
              )}
            </div>
          )}
        </StaggerItem>
      ))}
    </StaggerGroup>
  </div>
);

export const ExperienceCredentialPages: React.FC = () => {
  const internshipCredentials = portfolioData.credentials.filter(
    (c) => c.type === 'Internship',
  );
  const ctfCredentials = portfolioData.credentials.filter(
    (c) => c.type === 'CTF',
  );
  const hackathonCredentials = portfolioData.credentials.filter(
    (c) => c.type === 'Hackathon' || c.type === 'Bootcamp',
  );

  return (
    <>
      {/* PAGE 14: Internships Spotlight */}
      <section
        id="page-14"
        data-page-num="14"
        className="md:min-h-[85vh] border-b border-white/10 bg-[#09090b] py-14 sm:py-20 md:py-28 flex items-center"
      >
        <div className="mx-auto w-full max-w-[1380px] px-5 sm:px-8 lg:px-12">
          <div className="relative flex flex-wrap items-center justify-between gap-3 pb-8 border-b border-white/10">
            <div>
              <div className="flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.16em] text-[#dc2626]">
                <Briefcase className="w-3.5 h-3.5" />
                <GlitchReveal text="PAGE 14 // VERIFIED INTERNSHIPS" />
              </div>
              <TextReveal
                text="CYBER SECURITY & CLOUD INTERNSHIPS"
                mode="word"
                as="h2"
                delay={0.08}
                className="mt-1 font-[Oswald] text-3xl sm:text-5xl font-semibold uppercase tracking-[0.04em] text-white"
              />
            </div>
            <RevealBlock variant="zoom" delay={0.12}>
              <span className="inline-block border border-white/15 bg-white/[0.03] px-3 py-1 text-[10.5px] font-semibold uppercase tracking-[0.14em] text-zinc-300">
                2 VERIFIED INTERNSHIPS (2026)
              </span>
            </RevealBlock>
            <span
              aria-hidden="true"
              data-gsap-line-x
              className="absolute bottom-0 left-0 h-[1.5px] w-44 bg-gradient-to-r from-[#dc2626] to-transparent"
            />
          </div>

          <StaggerGroup
            stagger={0.12}
            className="mt-12 grid grid-cols-1 lg:grid-cols-2 gap-8"
          >
            {portfolioData.internshipsDetailed.map((intern) => (
              <StaggerItem
                key={intern.credentialId}
                variant="flip3d"
                direction="up"
              >
                <article className="h-full border border-white/12 bg-white/[0.02] p-7 sm:p-9 flex flex-col justify-between">
                  <div>
                    <div className="flex flex-wrap items-center justify-between gap-2 text-[11px] font-bold uppercase tracking-[0.14em]">
                      <span className="text-[#dc2626]">{intern.period}</span>
                      <span className="border border-white/15 bg-black/50 px-2.5 py-0.5 font-mono text-zinc-300">
                        ID: {intern.credentialId}
                      </span>
                    </div>
                    <h3 className="mt-3 font-[Oswald] text-2xl sm:text-3xl font-semibold uppercase text-white">
                      {intern.role}
                    </h3>
                    <p className="mt-1 text-sm font-semibold text-[#ef4444]">
                      {intern.organization}
                    </p>
                    <p className="mt-4 text-sm sm:text-base leading-relaxed text-zinc-300">
                      {intern.summary}
                    </p>

                    <ul className="mt-6 space-y-2.5 border-t border-white/10 pt-5">
                      {intern.deliverables.map((d) => (
                        <li
                          key={d}
                          className="flex items-start gap-2.5 text-sm text-zinc-300"
                        >
                          <CheckCircle2 className="w-4 h-4 text-[#dc2626] shrink-0 mt-0.5" />
                          <span>{d}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-7 pt-5 border-t border-white/10">
                    <motion.a
                      href={intern.pdfUrl}
                      target="_blank"
                      rel="noreferrer"
                      whileHover={{ scale: 1.03 }}
                      whileTap={{ scale: 0.97 }}
                      className="inline-flex items-center gap-2 border border-[#dc2626]/65 bg-[#dc2626]/12 px-4 py-2 text-xs font-semibold uppercase tracking-[0.12em] text-[#f87171] hover:bg-[#dc2626] hover:text-white transition-colors"
                    >
                      <span>View Verified Certificate PDF</span>
                      <ExternalLink className="w-3.5 h-3.5" />
                    </motion.a>
                  </div>
                </article>
              </StaggerItem>
            ))}
          </StaggerGroup>
        </div>
      </section>

      {/* PAGE 15: Competitive CTF Track Record */}
      <section
        id="page-15"
        data-page-num="15"
        className="md:min-h-[85vh] border-b border-white/10 bg-[#09090b] py-14 sm:py-20 md:py-28 flex items-center"
      >
        <div className="mx-auto w-full max-w-[1380px] px-5 sm:px-8 lg:px-12">
          <div className="relative flex flex-wrap items-center justify-between gap-3 pb-8 border-b border-white/10">
            <div>
              <div className="flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.16em] text-[#dc2626]">
                <Flag className="w-3.5 h-3.5" />
                <GlitchReveal text="PAGE 15 // CAPTURE THE FLAG RECORD" />
              </div>
              <TextReveal
                text="STATE, NATIONAL & INTERNATIONAL CTFS"
                mode="word"
                as="h2"
                delay={0.08}
                className="mt-1 font-[Oswald] text-3xl sm:text-5xl font-semibold uppercase tracking-[0.04em] text-white"
              />
            </div>
            <RevealBlock variant="rotate" delay={0.12}>
              <span className="inline-block border border-[#dc2626]/50 bg-[#dc2626]/10 px-3 py-1 text-[10.5px] font-semibold uppercase tracking-[0.14em] text-[#f87171]">
                TOP PERFORMING TEAM RECOGNITION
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
            className="mt-12 grid grid-cols-1 md:grid-cols-2 gap-6"
          >
            {ctfCredentials.map((ctf) => (
              <StaggerItem key={ctf.title} variant="blur" direction="up">
                <article className="h-full border border-white/12 bg-white/[0.02] p-6 sm:p-7 flex flex-col justify-between">
                  <div>
                    <div className="flex items-center justify-between text-[10.5px] font-bold uppercase tracking-[0.14em]">
                      <span className="text-[#dc2626]">{ctf.date}</span>
                      {ctf.credentialId && (
                        <span className="font-mono text-zinc-400">
                          ID: {ctf.credentialId}
                        </span>
                      )}
                    </div>
                    <h3 className="mt-3 font-[Oswald] text-2xl sm:text-3xl font-semibold uppercase text-white">
                      {ctf.title}
                    </h3>
                    <p className="mt-2 text-sm text-zinc-400">{ctf.issuer}</p>
                  </div>

                  {(ctf.verifyUrl || ctf.pdfUrl) && (
                    <div className="mt-6 flex flex-wrap gap-3 pt-4 border-t border-white/10">
                      {ctf.verifyUrl && (
                        <motion.a
                          href={ctf.verifyUrl}
                          target="_blank"
                          rel="noreferrer"
                          whileHover={{ scale: 1.04 }}
                          whileTap={{ scale: 0.96 }}
                          className="inline-flex items-center gap-1.5 bg-[#dc2626] px-3.5 py-1.5 text-[11px] font-semibold uppercase tracking-[0.12em] text-white hover:bg-[#b91c1c] transition-colors"
                        >
                          <span>Verify Credential</span>
                          <ExternalLink className="w-3 h-3" />
                        </motion.a>
                      )}
                      {ctf.pdfUrl && (
                        <motion.a
                          href={ctf.pdfUrl}
                          target="_blank"
                          rel="noreferrer"
                          whileHover={{ scale: 1.04 }}
                          whileTap={{ scale: 0.96 }}
                          className="inline-flex items-center gap-1.5 border border-white/20 px-3.5 py-1.5 text-[11px] font-semibold uppercase tracking-[0.12em] text-zinc-200 hover:border-white/50 transition-colors"
                        >
                          <span>Certificate PDF</span>
                          <ExternalLink className="w-3 h-3" />
                        </motion.a>
                      )}
                    </div>
                  )}
                </article>
              </StaggerItem>
            ))}
          </StaggerGroup>
        </div>
      </section>

      {/* PAGE 16: Hackathons & Innovation Bootcamps */}
      <section
        id="page-16"
        data-page-num="16"
        className="md:min-h-[85vh] border-b border-white/10 bg-[#09090b] py-14 sm:py-20 md:py-28 flex items-center"
      >
        <div className="mx-auto w-full max-w-[1380px] px-5 sm:px-8 lg:px-12">
          <div className="relative flex flex-wrap items-center justify-between gap-3 pb-8 border-b border-white/10">
            <div>
              <div className="flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.16em] text-[#dc2626]">
                <Rocket className="w-3.5 h-3.5" />
                <GlitchReveal text="PAGE 16 // HACKATHON & BOOTCAMP ARCHIVE" />
              </div>
              <TextReveal
                text="RAPID PROTOTYPING & INNOVATION"
                mode="char"
                as="h2"
                delay={0.08}
                className="mt-1 font-[Oswald] text-3xl sm:text-5xl font-semibold uppercase tracking-[0.04em] text-white"
              />
            </div>
            <span className="text-[11px] font-semibold uppercase tracking-[0.14em] text-zinc-400">
              6 VERIFIED COMPETITIONS &amp; BOOTCAMPS
            </span>
            <span
              aria-hidden="true"
              data-gsap-line-x
              className="absolute bottom-0 left-0 h-[1.5px] w-44 bg-gradient-to-r from-[#dc2626] to-transparent"
            />
          </div>

          <StaggerGroup
            stagger={0.07}
            className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
          >
            {hackathonCredentials.map((item) => (
              <StaggerItem key={item.title} variant="zoom" direction="up">
                <article className="h-full border border-white/12 bg-white/[0.02] p-6 flex flex-col justify-between">
                  <div>
                    <div className="flex items-center justify-between text-[10px] font-bold uppercase tracking-[0.14em]">
                      <span className="text-[#dc2626]">{item.type}</span>
                      <span className="text-zinc-400">{item.date}</span>
                    </div>
                    <h3 className="mt-3 font-[Oswald] text-2xl font-semibold uppercase text-white">
                      {item.title}
                    </h3>
                    <p className="mt-2 text-xs sm:text-sm text-zinc-400">
                      {item.issuer}
                    </p>
                    {item.credentialId && (
                      <span className="mt-3 inline-block border border-white/10 bg-black/50 px-2.5 py-0.5 font-mono text-[10px] text-zinc-300">
                        ID: {item.credentialId}
                      </span>
                    )}
                  </div>

                  {item.pdfUrl && (
                    <div className="mt-5 pt-3.5 border-t border-white/10">
                      <a
                        href={item.pdfUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.12em] text-[#f87171] hover:text-white transition-colors"
                      >
                        <span>Certificate PDF</span>
                        <ExternalLink className="w-3 h-3" />
                      </a>
                    </div>
                  )}
                </article>
              </StaggerItem>
            ))}
          </StaggerGroup>
        </div>
      </section>

      {/* PAGE 17: Full Vertical 9-Milestone Chronological Timeline (GSAP Scrub Spine) */}
      <section
        id="page-17"
        data-page-num="17"
        className="border-b border-white/10 bg-[#09090b] py-14 sm:py-20 md:py-28"
      >
        <div className="mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-12">
          <div className="relative flex flex-wrap items-center justify-between gap-3 pb-8 border-b border-white/10">
            <div>
              <div className="flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.16em] text-[#dc2626]">
                <Trophy className="w-3.5 h-3.5" />
                <GlitchReveal text="PAGE 17 // 04 TIMELINE · VERIFIED PROGRESSION" />
              </div>
              <TextReveal
                text="EXPERIENCE & JOURNEY (2025 – 2026)"
                mode="word"
                as="h2"
                delay={0.08}
                className="mt-1 font-[Oswald] text-3xl sm:text-5xl font-semibold uppercase tracking-[0.04em] text-white"
              />
            </div>
            <span className="text-[11px] font-semibold uppercase tracking-[0.14em] text-zinc-400">
              9 CHRONOLOGICAL MILESTONES
            </span>
            <span
              aria-hidden="true"
              data-gsap-line-x
              className="absolute bottom-0 left-0 h-[1.5px] w-44 bg-gradient-to-r from-[#dc2626] to-transparent"
            />
          </div>

          <div className="relative mt-12 pl-6 sm:pl-10 space-y-8">
            <span
              aria-hidden="true"
              data-gsap-timeline-spine
              className="absolute left-0 top-0 bottom-0 w-px bg-gradient-to-b from-[#dc2626] via-[#dc2626]/65 to-white/15"
            />

            {portfolioData.timeline.map((item, idx) => (
              <RevealBlock
                key={item.step}
                variant={idx % 2 === 0 ? 'slide' : 'flip3d'}
                direction="left"
                delay={0.04}
              >
                <article className="relative border border-white/12 bg-white/[0.02] p-6 sm:p-8">
                  <span
                    aria-hidden="true"
                    className="absolute -left-[31px] sm:-left-[47px] top-8 flex h-4 w-4 items-center justify-center rounded-full border-2 border-[#dc2626] bg-[#09090b]"
                  >
                    <span className="h-1.5 w-1.5 rounded-full bg-[#dc2626]" />
                  </span>

                  <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
                    <div className="lg:col-span-4">
                      <div className="flex items-center gap-3 text-[11px] font-bold uppercase tracking-[0.14em]">
                        <span className="font-[Oswald] text-2xl text-[#dc2626]">
                          {item.step}
                        </span>
                        <span className="border border-white/15 bg-black/50 px-2.5 py-0.5 text-zinc-300">
                          {item.category}
                        </span>
                      </div>
                      <div className="mt-2 text-xs font-semibold uppercase tracking-[0.12em] text-zinc-400">
                        {item.period}
                      </div>
                      <h3 className="mt-2 font-[Oswald] text-2xl font-semibold uppercase text-white leading-snug">
                        {item.title}
                      </h3>
                      <p className="mt-1 text-xs font-semibold text-[#ef4444]">
                        {item.organization}
                      </p>
                    </div>

                    <div className="lg:col-span-8 space-y-3">
                      <p className="text-sm sm:text-base leading-relaxed text-zinc-300">
                        {item.description}
                      </p>
                      <div className="flex flex-wrap gap-2 pt-2">
                        {item.highlights.map((h) => (
                          <span
                            key={h}
                            className="border border-white/12 bg-black/40 px-3 py-1 text-xs text-zinc-200"
                          >
                            {h}
                          </span>
                        ))}
                      </div>
                      {item.credentialId && (
                        <div className="pt-1 font-mono text-[11px] text-zinc-400">
                          Verified Credential ID: {item.credentialId}
                        </div>
                      )}
                    </div>
                  </div>
                </article>
              </RevealBlock>
            ))}
          </div>
        </div>
      </section>

      {/* PAGE 18: Complete 12-Certificate Archive — ALL Shown Inline */}
      <section
        id="page-18"
        data-page-num="18"
        className="border-b border-white/10 bg-[#09090b] py-14 sm:py-20 md:py-28"
      >
        <div className="mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-12">
          <div className="relative flex flex-wrap items-center justify-between gap-4 pb-8 border-b border-white/10">
            <div>
              <div className="flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.16em] text-[#dc2626]">
                <Award className="w-3.5 h-3.5" />
                <GlitchReveal text="PAGE 18 // 05 CREDENTIALS · COMPLETE INLINE ARCHIVE" />
              </div>
              <TextReveal
                text="ALL 12 VERIFIED CREDENTIALS"
                mode="char"
                as="h2"
                delay={0.08}
                className="mt-1 font-[Oswald] text-3xl sm:text-5xl font-semibold uppercase tracking-[0.04em] text-white"
              />
            </div>
            <RevealBlock variant="zoom" delay={0.12}>
              <span className="inline-block border border-[#dc2626]/50 bg-[#dc2626]/10 px-3 py-1 text-[10.5px] font-semibold uppercase tracking-[0.14em] text-[#f87171]">
                ALL 12 CERTIFICATES DISPLAYED INLINE
              </span>
            </RevealBlock>
            <span
              aria-hidden="true"
              data-gsap-line-x
              className="absolute bottom-0 left-0 h-[1.5px] w-44 bg-gradient-to-r from-[#dc2626] to-transparent"
            />
          </div>

          <div className="mt-12 space-y-12">
            <CredentialCardGrid
              heading="INTERNSHIPS"
              items={internshipCredentials}
              cardVariant="flip3d"
            />
            <CredentialCardGrid
              heading="CAPTURE THE FLAG COMPETITIONS"
              items={ctfCredentials}
              cardVariant="blur"
            />
            <CredentialCardGrid
              heading="HACKATHONS & ENTREPRENEURSHIP BOOTCAMPS"
              items={hackathonCredentials}
              cardVariant="zoom"
            />
          </div>
        </div>
      </section>
    </>
  );
};
