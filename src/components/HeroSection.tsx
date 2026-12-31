import React, { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { Globe } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';
import { SparkleIcon } from './SparkleIcon';
import { useCountUp } from '../hooks/useCountUp';
import {
  GlitchReveal,
  ParticleField,
  RevealBlock,
  StaggerGroup,
  StaggerItem,
  TextReveal,
} from '../motion/RevealPrimitives';
import { MOTION_TIMING } from '../motion/revealConfig';

interface HeroSectionProps {
  onOpenContact: () => void;
  ready?: boolean;
}

const NAV_LINKS = [
  { label: 'PROFILE', href: '#page-02' },
  { label: 'PROJECTS', href: '#page-03' },
  { label: 'ARSENAL', href: '#page-10' },
  { label: 'TIMELINE', href: '#page-17' },
  { label: 'CREDENTIALS', href: '#page-18' },
  { label: 'CONTACT', href: '#page-20' },
];

const StatCounter: React.FC<{
  rawValue: string;
  delayMs: number;
  enabled: boolean;
}> = ({ rawValue, delayMs, enabled }) => {
  const numeric = parseInt(rawValue.replace(/\D/g, ''), 10) || 0;
  const suffix = rawValue.replace(/\d/g, '');
  const count = useCountUp(numeric, 1000, delayMs, enabled);

  return (
    <>
      {count}
      {suffix}
    </>
  );
};

export const HeroSection: React.FC<HeroSectionProps> = ({
  onOpenContact,
  ready = true,
}) => {
  const { person, stats } = portfolioData;
  const [isBlinking, setIsBlinking] = useState(false);
  const [tilt, setTilt] = useState({ rx: 0, ry: 0, active: false });
  const stageRef = useRef<HTMLDivElement | null>(null);
  const timersRef = useRef<number[]>([]);

  const triggerBlink = (holdMs = 450, closeMs = 160) => {
    setIsBlinking(true);
    const openTimer = window.setTimeout(() => {
      setIsBlinking(false);
    }, closeMs + holdMs);
    timersRef.current.push(openTimer);
  };

  useEffect(() => {
    if (!ready) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      return;
    }

    const initialTimer = window.setTimeout(() => {
      triggerBlink(480, 180);
    }, 950);
    timersRef.current.push(initialTimer);

    const intervalId = window.setInterval(() => {
      triggerBlink(220, 140);
    }, 2800);

    return () => {
      window.clearInterval(intervalId);
      timersRef.current.forEach((t) => window.clearTimeout(t));
      timersRef.current = [];
    };
  }, [ready]);

  const handlePointerMove = (e: React.PointerEvent<HTMLElement>) => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const rect = stageRef.current?.getBoundingClientRect();
    if (!rect) return;
    const nx = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
    const ny = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
    const clampedX = Math.max(-1, Math.min(1, nx));
    const clampedY = Math.max(-1, Math.min(1, ny));
    setTilt({
      rx: -clampedY * 6.5,
      ry: clampedX * 8.5,
      active: true,
    });
  };

  const resetTilt = () => {
    setTilt({ rx: 0, ry: 0, active: false });
  };

  const portraitMaskStyle: React.CSSProperties = {
    filter: 'contrast(1.06) saturate(1.03)',
    WebkitMaskImage:
      'linear-gradient(to bottom, black 80%, rgba(0,0,0,0.48) 92%, transparent 100%)',
    maskImage:
      'linear-gradient(to bottom, black 80%, rgba(0,0,0,0.48) 92%, transparent 100%)',
  };

  const scrollToSection = (href: string) => {
    const target = document.querySelector(href);
    if (target) target.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <header
      id="page-01"
      data-page-num="1"
      onPointerMove={handlePointerMove}
      onPointerLeave={resetTilt}
      className="relative overflow-hidden border-b border-white/10 bg-[#09090b]"
    >
      {/* GPU Particle Constellation & Ambient Crimson Spotlight */}
      <ParticleField density={34} />
      <div className="pointer-events-none absolute inset-0 hero-crimson-aura" />

      <div
        ref={stageRef}
        className="hero-3d-stage relative mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-12 pt-[max(1.25rem,env(safe-area-inset-top))]"
      >
        {/* Top Meta Bar + Staggered Section Navigation */}
        <div className="relative z-30 flex items-start justify-between gap-3">
          <RevealBlock
            variant="slide"
            direction="down"
            delay={0.04}
            immediate
            ready={ready}
            className="leading-[1.15] tracking-[0.1em] sm:tracking-[0.14em] text-[9.5px] sm:text-[11px] font-semibold uppercase"
          >
            <div className="text-[#dc2626]">{person.topLeftTags[0]}</div>
            <div className="text-zinc-200">{person.topLeftTags[1]}</div>
          </RevealBlock>

          {/* Staggered Desktop Navigation Links */}
          <StaggerGroup
            stagger={MOTION_TIMING.stagger.nav}
            delay={0.12}
            immediate
            ready={ready}
            className="hidden lg:flex items-center gap-6"
          >
            {NAV_LINKS.map((link) => (
              <StaggerItem key={link.href} variant="fade" direction="down">
                <motion.a
                  href={link.href}
                  onClick={(e) => {
                    e.preventDefault();
                    scrollToSection(link.href);
                  }}
                  whileHover={{ y: -1, color: '#ffffff' }}
                  whileTap={{ scale: 0.96 }}
                  className="text-[10.5px] font-semibold uppercase tracking-[0.15em] text-zinc-400 hover:text-white transition-colors"
                >
                  {link.label}
                </motion.a>
              </StaggerItem>
            ))}
          </StaggerGroup>

          <RevealBlock
            variant="slide"
            direction="down"
            delay={0.12}
            immediate
            ready={ready}
          >
            <motion.button
              type="button"
              onClick={onOpenContact}
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.96 }}
              className="group inline-flex items-center gap-2 text-[9.5px] sm:text-[11px] font-semibold uppercase tracking-[0.1em] sm:tracking-[0.14em] text-zinc-200 hover:text-white transition-colors cursor-pointer text-right"
            >
              <span>{person.topRightStatus}</span>
              <SparkleIcon className="w-3 h-3 sm:w-3.5 sm:h-3.5 shrink-0 text-[#dc2626] transition-transform duration-300 group-hover:scale-125 group-hover:rotate-45" />
            </motion.button>
          </RevealBlock>
        </div>

        {/* Hero 3D Layered Composition */}
        <div className="hero-3d-preserve relative mt-2 sm:mt-3 md:min-h-[600px] lg:min-h-[690px] flex flex-col justify-between">
          {/* Interactive 3D Stage (wraps Back Stretched Text + Mid Rim Ring + Front Portrait) */}
          <div
            className={`hero-3d-preserve relative md:absolute md:inset-0 flex flex-col items-center justify-end pointer-events-none transition-transform duration-300 ease-out ${
              !tilt.active ? 'hero-3d-ambient' : ''
            }`}
            style={
              tilt.active
                ? {
                    transform: `rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg)`,
                  }
                : undefined
            }
          >
            {/* Layer 1 (Back 3D Plane: Z = -55px): Tall Vertically Stretched PORTFOLIO Behind Portrait */}
            <div
              aria-hidden="true"
              data-gsap-hero-backdrop
              className="pointer-events-none relative md:absolute md:inset-x-0 md:top-0 z-10 w-full flex justify-center pt-1 sm:pt-2 overflow-visible"
              style={{
                transform: 'translate3d(0, 0, -55px) scale(1.04)',
              }}
            >
              <span
                className={`${ready ? 'anim-backdrop-rise' : 'anim-paused'} portfolio-backdrop-text block w-full text-center text-[18.4vw] sm:text-[18.5vw] xl:text-[252px] tracking-[-0.025em] leading-[0.82] uppercase whitespace-nowrap`}
                style={{
                  animationDelay: '80ms',
                  transformOrigin: 'top center',
                }}
              >
                <span className="inline-block w-full origin-top scale-y-[2.1] sm:scale-y-[1.9] md:scale-y-[1.62] lg:scale-y-[1.72]">
                  PORTFOLIO
                </span>
              </span>
            </div>

            {/* Layer 1.5 (Mid 3D Plane: Z = -24px): Subtle 3D Tilted Orbital Studio Rim Ring */}
            <div
              aria-hidden="true"
              data-gsap-hero-ring
              className="pointer-events-none hidden sm:block absolute left-1/2 top-[56%] w-[380px] md:w-[460px] lg:w-[560px] h-[380px] md:h-[460px] lg:h-[560px] rounded-full border border-[#dc2626]/22 shadow-[0_0_65px_rgba(220,38,38,0.18)]"
              style={{
                transform: 'translate3d(-50%, -50%, -24px) rotateX(68deg)',
              }}
            />

            {/* Layer 2 (Front 3D Plane: Z = +55px): Cutout Portrait Standing In Front of Stretched PORTFOLIO */}
            <div
              data-gsap-hero-portrait
              className="relative z-20 flex justify-center -mt-[12vw] sm:-mt-[13vw] md:mt-auto pointer-events-none"
              style={{
                transform: 'translate3d(0, 0, 55px)',
              }}
            >
              <div
                onMouseEnter={() => triggerBlink(220, 140)}
                onClick={() => triggerBlink(260, 140)}
                style={{ animationDelay: '180ms' }}
                className={`${ready ? 'anim-portrait-rise' : 'anim-paused'} pointer-events-auto relative w-[270px] sm:w-[335px] md:w-[375px] lg:w-[475px] xl:w-[515px] flex justify-center items-end cursor-pointer`}
              >
                {/* Volumetric crimson rim backlight behind hair & shoulders */}
                <div className="pointer-events-none absolute top-[10%] h-[62%] w-[82%] rounded-full bg-[#dc2626]/30 blur-[54px] md:blur-[72px]" />

                {/* Base Open-Eyes Cutout Portrait with 3D separation drop-shadow */}
                <img
                  src={person.portraitSrc}
                  alt={`${person.fullName} — ${person.heroSubtitle.join(' ')}`}
                  className="relative z-10 w-full h-auto max-h-[385px] sm:max-h-[435px] md:max-h-[475px] lg:max-h-[580px] object-contain object-bottom select-none"
                  style={{
                    ...portraitMaskStyle,
                    filter:
                      'contrast(1.06) saturate(1.03) drop-shadow(0 24px 34px rgba(0,0,0,0.95)) drop-shadow(0 0 24px rgba(220,38,38,0.22))',
                  }}
                />

                {/* Seamless Pixel-Aligned Closed-Eyelids Blink Layer */}
                <img
                  src={person.portraitBlinkSrc}
                  alt=""
                  aria-hidden="true"
                  className={`pointer-events-none absolute inset-x-0 bottom-0 z-20 w-full h-auto max-h-[385px] sm:max-h-[435px] md:max-h-[475px] lg:max-h-[580px] object-contain object-bottom select-none transition-opacity ${
                    isBlinking
                      ? 'opacity-100 duration-150 ease-in'
                      : 'opacity-0 duration-300 ease-out'
                  }`}
                  style={portraitMaskStyle}
                />

                {/* Mobile bottom portrait melt */}
                <div
                  aria-hidden="true"
                  className="md:hidden pointer-events-none absolute inset-x-0 bottom-0 h-16 z-30 bg-gradient-to-t from-[#09090b] via-[#09090b]/80 to-transparent"
                />
              </div>
            </div>
          </div>

          {/* Full-width bottom obsidian fade between portrait and text on md+ */}
          <div
            aria-hidden="true"
            className="hidden md:block pointer-events-none absolute inset-x-0 bottom-0 h-24 z-20 bg-gradient-to-t from-[#09090b] via-[#09090b]/70 to-transparent"
          />

          {/* Layer 3: Foreground Left Column & Right Column Content */}
          <div className="relative z-30 pb-9 sm:pb-12 pt-2 md:pt-0 md:mt-auto grid grid-cols-1 md:grid-cols-12 items-end gap-7 md:gap-4 pointer-events-none">
            {/* Left Info Block (Columns 1-4 on Desktop/Tablet) */}
            <div className="md:col-span-4 md:order-1 pointer-events-auto">
              <RevealBlock
                variant="mask"
                direction="right"
                delay={0.28}
                immediate
                ready={ready}
              >
                <p className="font-[Alex_Brush] text-3xl sm:text-[34px] lg:text-[38px] text-zinc-100 leading-none mb-1 -rotate-2 origin-bottom-left drop-shadow-[0_2px_10px_rgba(0,0,0,0.9)]">
                  Hello, I&apos;m
                </p>
              </RevealBlock>

              <h1 className="font-[Anton] uppercase text-[46px] sm:text-[54px] md:text-[56px] lg:text-[76px] leading-[0.88] tracking-[0.01em] text-white drop-shadow-[0_4px_24px_rgba(0,0,0,0.9)]">
                <TextReveal
                  text={person.firstName}
                  mode="char"
                  as="span"
                  delay={0.34}
                  stagger={0.032}
                  immediate
                  ready={ready}
                  className="block"
                />
                <TextReveal
                  text={person.lastName}
                  mode="char"
                  as="span"
                  delay={0.48}
                  stagger={0.032}
                  immediate
                  ready={ready}
                  className="block"
                />
              </h1>

              <div className="mt-3 font-[Oswald] font-semibold uppercase text-base sm:text-lg lg:text-[21px] leading-[1.15] tracking-[0.04em] text-[#dc2626]">
                <GlitchReveal
                  text={person.heroSubtitle[0]}
                  delay={0.6}
                  immediate
                  ready={ready}
                />
                <TextReveal
                  text={person.heroSubtitle[1]}
                  mode="line"
                  delay={0.68}
                  immediate
                  ready={ready}
                />
                <div
                  className={`${ready ? 'anim-line-x' : 'anim-paused'} mt-2.5 h-[2px] w-16 bg-gradient-to-r from-[#dc2626] to-transparent`}
                  style={{ animationDelay: '780ms' }}
                />
              </div>

              <TextReveal
                text={person.heroBio}
                mode="word"
                as="p"
                delay={0.74}
                stagger={0.016}
                immediate
                ready={ready}
                className="mt-3 max-w-[330px] text-[12.5px] lg:text-[13px] leading-[1.58] text-zinc-300/90 font-normal"
              />

              <RevealBlock
                variant="slide"
                direction="up"
                delay={0.96}
                immediate
                ready={ready}
              >
                <div className="mt-5 inline-flex items-center gap-2.5 text-[10px] lg:text-[10.5px] font-semibold tracking-[0.14em] uppercase text-zinc-200">
                  <span className="inline-flex h-5 w-5 items-center justify-center rounded-full border border-[#dc2626]/60 bg-[#dc2626]/15 text-[#ef4444]">
                    <Globe className="w-3 h-3" />
                  </span>
                  <span>{person.availabilityBadge}</span>
                </div>
              </RevealBlock>
            </div>

            {/* Center Spacer on Desktop/Tablet for Portrait (Columns 5-9) */}
            <div className="hidden md:block md:col-span-5 md:order-2" />

            {/* Right Callout + Stats Column (Columns 10-12 on Desktop/Tablet) */}
            <div className="md:col-span-3 md:order-3 pointer-events-auto flex flex-col items-start md:items-end justify-end gap-5 lg:gap-12 pb-1 md:pb-6">
              {/* Floating Circular Sparkle Callout with Rotation + Zoom */}
              <RevealBlock
                variant="rotate"
                direction="left"
                delay={0.62}
                immediate
                ready={ready}
                className="flex items-center gap-3 md:self-start md:-ml-8 lg:-ml-6 md:-mt-20 lg:-mt-28 bg-[#09090b]/60 md:bg-transparent backdrop-blur-sm md:backdrop-blur-none px-3 py-2 md:p-0 rounded-lg border border-white/10 md:border-0 w-full md:w-auto"
              >
                <div className="flex h-10 w-10 lg:h-11 lg:w-11 shrink-0 items-center justify-center rounded-full border border-[#dc2626]/70 bg-[#1a0507]/80 shadow-[0_0_24px_rgba(220,38,38,0.28)]">
                  <SparkleIcon className="w-4 h-4 text-[#f87171]" />
                </div>
                <p className="md:max-w-[148px] text-[11.5px] leading-[1.38] text-zinc-200 font-medium">
                  {person.floatingCallout}
                </p>
              </RevealBlock>

              {/* Mobile 3-Column Stat Grid / Desktop Vertical Stats Stack (3D Flip Stagger) */}
              <StaggerGroup
                stagger={0.11}
                delay={0.7}
                immediate
                ready={ready}
                className="w-full grid grid-cols-3 md:flex md:flex-col justify-between md:justify-end items-start md:items-end gap-3 sm:gap-5 lg:gap-7 pt-1 md:pt-0 border-t border-white/8 md:border-0"
              >
                {stats.map((stat, idx) => {
                  const delayMs = 740 + idx * 120;
                  return (
                    <StaggerItem
                      key={stat.label.join(' ')}
                      variant="flip3d"
                      direction="left"
                      className="flex flex-col md:flex-row items-start md:items-center gap-1 md:gap-3.5 md:w-[175px] lg:w-[205px]"
                    >
                      <span className="font-[Anton] text-[34px] sm:text-[40px] lg:text-[50px] leading-none text-[#dc2626] tracking-tight tabular-nums md:min-w-[58px] lg:min-w-[74px] text-left md:text-right">
                        <StatCounter
                          rawValue={stat.value}
                          delayMs={delayMs}
                          enabled={ready}
                        />
                      </span>
                      <div className="text-[8.5px] sm:text-[9.5px] lg:text-[10.5px] font-semibold uppercase tracking-[0.08em] sm:tracking-[0.12em] leading-[1.25] text-zinc-200">
                        <div>{stat.label[0]}</div>
                        <div>{stat.label[1]}</div>
                      </div>
                    </StaggerItem>
                  );
                })}
              </StaggerGroup>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
};
