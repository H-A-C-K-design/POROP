import React from 'react';
import { motion } from 'framer-motion';
import {
  Search,
  Lightbulb,
  PenTool,
  Code2,
  Send,
  ArrowRight,
} from 'lucide-react';
import { portfolioData } from '../data/portfolioData';
import { SparkleIcon } from './SparkleIcon';
import {
  GlitchReveal,
  RevealBlock,
  StaggerGroup,
  StaggerItem,
  TextReveal,
} from '../motion/RevealPrimitives';
import { MOTION_TIMING } from '../motion/revealConfig';

interface DetailsBentoSectionProps {
  onOpenCredentials: () => void;
  onOpenArsenal: () => void;
}

const ProcessIcon: React.FC<{
  type: 'search' | 'lightbulb' | 'pen' | 'code' | 'send';
}> = ({ type }) => {
  switch (type) {
    case 'search':
      return <Search className="w-3.5 h-3.5" />;
    case 'lightbulb':
      return <Lightbulb className="w-3.5 h-3.5" />;
    case 'pen':
      return <PenTool className="w-3.5 h-3.5" />;
    case 'code':
      return <Code2 className="w-3.5 h-3.5" />;
    case 'send':
      return <Send className="w-3.5 h-3.5" />;
  }
};

export const DetailsBentoSection: React.FC<DetailsBentoSectionProps> = () => {
  const { educationAndInternships, skillsHighlight, workProcess, quote } =
    portfolioData;

  const scrollTo = (selector: string) => {
    const target = document.querySelector(selector);
    if (target) target.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <section
      id="page-13"
      data-page-num="13"
      className="md:min-h-[82vh] border-b border-white/10 bg-[#09090b] flex items-stretch"
    >
      <div className="mx-auto w-full max-w-[1380px] grid grid-cols-1 lg:grid-cols-12">
        {/* Column 1: EDUCATION & SKILLS */}
        <div className="lg:col-span-5 px-5 sm:px-8 lg:px-12 py-12 sm:py-16 md:py-20 border-b lg:border-b-0 lg:border-r border-white/10 flex flex-col justify-between">
          <div>
            <GlitchReveal
              text="PAGE 13 // METHODOLOGY & SUMMARY"
              className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#dc2626] mb-1"
            />
            <TextReveal
              text="EDUCATION & SKILLS"
              mode="word"
              as="h2"
              className="font-[Oswald] text-[24px] sm:text-[30px] font-semibold uppercase tracking-[0.06em] text-white"
            />

            {/* Education Sub-section */}
            <div className="mt-7">
              <div className="flex items-center justify-between gap-2">
                <h3 className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#dc2626]">
                  EDUCATION
                </h3>
                <motion.button
                  type="button"
                  onClick={() => scrollTo('#page-18')}
                  whileHover={{ x: 3 }}
                  className="inline-flex items-center gap-1 text-[10px] font-semibold uppercase tracking-[0.12em] text-zinc-400 hover:text-white transition-colors cursor-pointer"
                >
                  <span>JUMP TO 12 CREDENTIALS</span>
                  <ArrowRight className="w-3 h-3 text-[#dc2626]" />
                </motion.button>
              </div>

              <StaggerGroup
                stagger={MOTION_TIMING.stagger.card}
                className="mt-4 space-y-4"
              >
                {educationAndInternships.map((item) => (
                  <StaggerItem
                    key={item.title}
                    variant="slide"
                    direction="up"
                    className="flex items-start justify-between gap-4 border-b border-white/6 pb-3.5 last:border-b-0 last:pb-0"
                  >
                    <div>
                      <div className="text-[13.5px] font-semibold text-zinc-100 leading-snug">
                        {item.title}
                      </div>
                      <div className="mt-0.5 text-[11.5px] text-zinc-400">
                        {item.subtitle}
                      </div>
                    </div>
                    <span className="shrink-0 text-[10.5px] font-semibold uppercase tracking-[0.08em] text-[#dc2626] tabular-nums pt-0.5">
                      {item.period}
                    </span>
                  </StaggerItem>
                ))}
              </StaggerGroup>
            </div>

            {/* Skills Sub-section */}
            <div className="mt-9">
              <div className="flex items-center justify-between gap-2">
                <h3 className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#dc2626]">
                  SKILLS
                </h3>
                <motion.button
                  type="button"
                  onClick={() => scrollTo('#page-10')}
                  whileHover={{ x: 3 }}
                  className="inline-flex items-center gap-1 text-[10px] font-semibold uppercase tracking-[0.12em] text-zinc-400 hover:text-white transition-colors cursor-pointer"
                >
                  <span>SEE ALL 21 MODULES</span>
                  <ArrowRight className="w-3 h-3 text-[#dc2626]" />
                </motion.button>
              </div>

              <StaggerGroup
                stagger={MOTION_TIMING.stagger.dense}
                className="mt-4 flex flex-wrap gap-2"
              >
                {skillsHighlight.map((skill) => (
                  <StaggerItem key={skill} variant="zoom">
                    <motion.button
                      type="button"
                      onClick={() => scrollTo('#page-10')}
                      whileHover={{ scale: 1.05, borderColor: '#dc2626' }}
                      whileTap={{ scale: 0.96 }}
                      className="border border-white/15 bg-white/[0.02] px-3 py-1.5 text-[10px] font-semibold uppercase tracking-[0.12em] text-zinc-200 transition-colors hover:bg-[#dc2626]/10 hover:text-white cursor-pointer"
                    >
                      {skill}
                    </motion.button>
                  </StaggerItem>
                ))}
              </StaggerGroup>
            </div>
          </div>
        </div>

        {/* Column 2: WORK PROCESS */}
        <div className="lg:col-span-4 px-5 sm:px-8 lg:px-10 py-12 sm:py-16 md:py-20 border-b lg:border-b-0 lg:border-r border-white/10">
          <TextReveal
            text="WORK PROCESS"
            mode="char"
            as="h2"
            delay={0.08}
            className="font-[Oswald] text-[24px] sm:text-[30px] font-semibold uppercase tracking-[0.06em] text-white"
          />

          <StaggerGroup
            stagger={MOTION_TIMING.stagger.card}
            delay={0.14}
            className="relative mt-7 space-y-6"
          >
            {workProcess.map((item, idx) => (
              <StaggerItem
                key={item.step}
                variant="slide"
                direction="left"
                className="relative flex items-start gap-3.5"
              >
                <span className="font-[Oswald] text-[15px] font-semibold text-[#dc2626] tabular-nums w-6 pt-1.5 shrink-0">
                  {item.step}
                </span>

                <div className="relative flex flex-col items-center shrink-0">
                  <motion.div
                    whileHover={{ rotate: 12, scale: 1.1 }}
                    className="relative z-10 flex h-8 w-8 items-center justify-center rounded-full border border-[#dc2626]/70 bg-[#1a0507] text-[#ef4444]"
                  >
                    <ProcessIcon type={item.icon} />
                  </motion.div>
                  {idx < workProcess.length - 1 && (
                    <div className="absolute top-8 h-[calc(100%+24px)] w-px bg-white/12" />
                  )}
                </div>

                <div className="pt-0.5 min-w-0">
                  <h3 className="text-[11.5px] font-bold uppercase tracking-[0.14em] text-[#dc2626]">
                    {item.title}
                  </h3>
                  <p className="mt-0.5 text-[12px] leading-[1.5] text-zinc-300">
                    {item.description}
                  </p>
                </div>
              </StaggerItem>
            ))}
          </StaggerGroup>
        </div>

        {/* Column 3: CRIMSON QUOTE CARD */}
        <div className="lg:col-span-3 quote-crimson-card px-6 sm:px-8 lg:px-8 py-12 sm:py-16 md:py-20 flex flex-col justify-between md:min-h-[380px]">
          <div>
            <RevealBlock variant="rotate" delay={0.14}>
              <div
                aria-hidden="true"
                className="font-[Anton] text-[56px] leading-none text-[#dc2626] select-none"
              >
                &ldquo;
              </div>
            </RevealBlock>

            <TextReveal
              text={quote.text}
              mode="word"
              as="p"
              delay={0.22}
              stagger={0.025}
              className="mt-2 text-[18px] sm:text-[20px] leading-[1.45] font-medium text-zinc-100"
            />

            <RevealBlock
              variant="mask"
              direction="right"
              delay={0.42}
              className="mt-7 flex items-center gap-3"
            >
              <span className="font-[Alex_Brush] text-[38px] leading-none text-zinc-100 -rotate-2">
                {quote.signature}
              </span>
              <span className="h-px flex-1 bg-white/25 max-w-[90px]" />
            </RevealBlock>
          </div>

          <RevealBlock variant="fade" delay={0.54} className="mt-10 pt-4">
            <p className="text-[10.5px] font-semibold uppercase tracking-[0.14em] leading-[1.45] text-zinc-200/90 max-w-[180px]">
              {quote.cta}
            </p>
            <div className="mt-3 text-[#dc2626]">
              <SparkleIcon className="w-3.5 h-3.5" />
            </div>
          </RevealBlock>
        </div>
      </div>
    </section>
  );
};
