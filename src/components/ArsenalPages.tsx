import React from 'react';
import { Code2, Shield, Wrench } from 'lucide-react';
import { portfolioData, SkillModule } from '../data/portfolioData';
import {
  GlitchReveal,
  RevealBlock,
  StaggerGroup,
  StaggerItem,
  TextReveal,
} from '../motion/RevealPrimitives';
import { MOTION_TIMING, RevealKind } from '../motion/revealConfig';

const ArsenalPageBlock: React.FC<{
  pageNum: number;
  pageId: string;
  sectionCode: string;
  heading: string;
  subheading: string;
  items: SkillModule[];
  cardVariant: RevealKind;
  icon: React.ReactNode;
}> = ({
  pageNum,
  pageId,
  sectionCode,
  heading,
  subheading,
  items,
  cardVariant,
  icon,
}) => {
  return (
    <section
      id={pageId}
      data-page-num={pageNum}
      className="md:min-h-[85vh] border-b border-white/10 bg-[#09090b] py-14 sm:py-20 md:py-28 flex items-center"
    >
      <div className="mx-auto w-full max-w-[1380px] px-5 sm:px-8 lg:px-12">
        <div className="relative flex flex-wrap items-center justify-between gap-3 pb-8 border-b border-white/10">
          <div>
            <div className="flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.16em] text-[#dc2626]">
              {icon}
              <GlitchReveal
                text={`PAGE ${String(pageNum).padStart(2, '0')} // ${sectionCode}`}
              />
            </div>
            <TextReveal
              text={heading}
              mode="char"
              as="h2"
              delay={0.08}
              className="mt-1 font-[Oswald] text-3xl sm:text-5xl font-semibold uppercase tracking-[0.04em] text-white"
            />
          </div>
          <RevealBlock variant="zoom" delay={0.12}>
            <span className="inline-block border border-white/15 bg-white/[0.03] px-3 py-1 text-[10.5px] font-semibold uppercase tracking-[0.14em] text-zinc-300">
              {subheading}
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
          className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {items.map((mod, idx) => (
            <StaggerItem
              key={mod.name}
              variant={cardVariant}
              direction="up"
              className="border border-white/12 bg-white/[0.02] p-6 hover:border-[#dc2626]/70 transition-colors"
            >
              <div className="flex items-center justify-between text-[10.5px] font-bold uppercase tracking-[0.14em]">
                <span className="font-[Oswald] text-xl text-[#dc2626] tabular-nums">
                  {String(idx + 1).padStart(2, '0')}
                </span>
                <span className="border border-white/15 bg-black/50 px-2.5 py-0.5 text-zinc-300">
                  {mod.tag}
                </span>
              </div>
              <h3 className="mt-3.5 font-[Oswald] text-2xl font-semibold uppercase tracking-[0.03em] text-white">
                {mod.name}
              </h3>
              <p className="mt-2.5 text-sm leading-relaxed text-zinc-400">
                {mod.summary}
              </p>
            </StaggerItem>
          ))}
        </StaggerGroup>
      </div>
    </section>
  );
};

export const ArsenalPages: React.FC = () => {
  const securityModules = portfolioData.fullSkillArsenal.filter(
    (m) => m.category === 'Cybersecurity',
  );
  const toolModules = portfolioData.fullSkillArsenal.filter(
    (m) => m.category === 'Tools',
  );
  const codeModules = portfolioData.fullSkillArsenal.filter(
    (m) => m.category === 'Code',
  );

  return (
    <>
      {/* PAGE 10: Offensive & Defensive Security Domains */}
      <ArsenalPageBlock
        pageNum={10}
        pageId="page-10"
        sectionCode="01 // OFFENSIVE & DEFENSIVE"
        heading="CYBERSECURITY DOMAINS"
        subheading="6 CORE SECURITY MODULES"
        items={securityModules}
        cardVariant="flip3d"
        icon={<Shield className="w-3.5 h-3.5" />}
      />

      {/* PAGE 11: Operator Toolbox */}
      <ArsenalPageBlock
        pageNum={11}
        pageId="page-11"
        sectionCode="02 // OPERATOR ARSENAL"
        heading="SECURITY ASSESSMENT TOOLBOX"
        subheading="8 OPERATOR TOOLS"
        items={toolModules}
        cardVariant="zoom"
        icon={<Wrench className="w-3.5 h-3.5" />}
      />

      {/* PAGE 12: Code & Systems Languages */}
      <ArsenalPageBlock
        pageNum={12}
        pageId="page-12"
        sectionCode="03 // CODE & SYSTEMS"
        heading="PROGRAMMING & SYSTEMS STACK"
        subheading="7 LANGUAGES & DATABASES"
        items={codeModules}
        cardVariant="rotate"
        icon={<Code2 className="w-3.5 h-3.5" />}
      />
    </>
  );
};
