import React, { useEffect, useRef, useState } from 'react';
import { Globe } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';
import { SparkleIcon } from './SparkleIcon';
import { useCountUp } from '../hooks/useCountUp';

interface HeroSectionProps {
  onOpenContact: () => void;
  ready?: boolean;
}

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
  const [scrollOffset, setScrollOffset] = useState(0);
  const [tilt, setTilt] = useState({ rx: 0, ry: 0, active: false });
  const stageRef = useRef<HTMLDivElement | null>(null);
  const timersRef = useRef<number[]>([]);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      return;
    }
    let rafId = 0;
    const onScroll = () => {
      if (!rafId) {
        rafId = requestAnimationFrame(() => {
          setScrollOffset(Math.max(0, Math.min(window.scrollY, 800)));
          rafId = 0;
        });
      }
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, []);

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

  return (
    <header
      id="page-01"
      data-page-num="1"
      onPointerMove={handlePointerMove}
      onPointerLeave={resetTilt}
      className="relative overflow-hidden border-b border-white/10 bg-[#09090b]"
    >
      {/* Subtle ambient crimson glow behind portrait */}
      <div className="pointer-events-none absolute inset-0 hero-crimson-aura" />

      <div
        ref={stageRef}
        className="hero-3d-stage relative mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-12 pt-[max(1.25rem,env(safe-area-inset-top))]"
      >
        {/* Top Meta Bar */}
        <div className="relative z-30 flex items-start justify-between gap-3">
          <div
            className={`${ready ? 'anim-fade-down' : 'anim-paused'} leading-[1.15] tracking-[0.1em] sm:tracking-[0.14em] text-[9.5px] sm:text-[11px] font-semibold uppercase`}
            style={{ animationDelay: '40ms' }}
          >
            <div className="text-[#dc2626]">{person.topLeftTags[0]}</div>
            <div className="text-zinc-200">{person.topLeftTags[1]}</div>
          </div>

          <button
            type="button"
            onClick={onOpenContact}
            style={{ animationDelay: '110ms' }}
            className={`${ready ? 'anim-fade-down' : 'anim-paused'} group inline-flex items-center gap-2 text-[9.5px] sm:text-[11px] font-semibold uppercase tracking-[0.1em] sm:tracking-[0.14em] text-zinc-200 hover:text-white transition-colors cursor-pointer text-right`}
          >
            <span>{person.topRightStatus}</span>
            <SparkleIcon className="w-3 h-3 sm:w-3.5 sm:h-3.5 shrink-0 text-[#dc2626] transition-transform duration-300 group-hover:scale-125 group-hover:rotate-45" />
          </button>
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
              className="pointer-events-none relative md:absolute md:inset-x-0 md:top-0 z-10 w-full flex justify-center pt-1 sm:pt-2 overflow-visible"
              style={{
                transform: `translate3d(0, ${scrollOffset * 0.14}px, -55px) scale(1.04)`,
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

            {/* Layer 1.5 (Mid 3D Plane: Z = -24px): Subtle 3D Tilted Orbital Studio Rim Ring Behind Shoulders */}
            <div
              aria-hidden="true"
              className="pointer-events-none hidden sm:block absolute left-1/2 top-[56%] w-[380px] md:w-[460px] lg:w-[560px] h-[380px] md:h-[460px] lg:h-[560px] rounded-full border border-[#dc2626]/22 shadow-[0_0_65px_rgba(220,38,38,0.18)]"
              style={{
                transform: 'translate3d(-50%, -50%, -24px) rotateX(68deg)',
              }}
            />

            {/* Layer 2 (Front 3D Plane: Z = +55px): Cutout Portrait Standing In Front of Stretched PORTFOLIO */}
            <div
              className="relative z-20 flex justify-center -mt-[12vw] sm:-mt-[13vw] md:mt-auto pointer-events-none"
              style={{
                transform: `translate3d(0, ${scrollOffset * 0.04}px, 55px)`,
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
              <p
                className={`${ready ? 'anim-wipe-right' : 'anim-paused'} font-[Alex_Brush] text-3xl sm:text-[34px] lg:text-[38px] text-zinc-100 leading-none mb-1 -rotate-2 origin-bottom-left drop-shadow-[0_2px_10px_rgba(0,0,0,0.9)]`}
                style={{ animationDelay: '340ms' }}
              >
                Hello, I&apos;m
              </p>

              <h1 className="font-[Anton] uppercase text-[46px] sm:text-[54px] md:text-[56px] lg:text-[76px] leading-[0.88] tracking-[0.01em] text-white drop-shadow-[0_4px_24px_rgba(0,0,0,0.9)]">
                <span className="block overflow-hidden">
                  <span
                    className={`${ready ? 'anim-mask-up' : 'anim-paused'} block`}
                    style={{ animationDelay: '420ms' }}
                  >
                    {person.firstName}
                  </span>
                </span>
                <span className="block overflow-hidden">
                  <span
                    className={`${ready ? 'anim-mask-up' : 'anim-paused'} block`}
                    style={{ animationDelay: '540ms' }}
                  >
                    {person.lastName}
                  </span>
                </span>
              </h1>

              <div className="mt-3 font-[Oswald] font-semibold uppercase text-base sm:text-lg lg:text-[21px] leading-[1.15] tracking-[0.04em] text-[#dc2626]">
                <div className="overflow-hidden">
                  <div
                    className={ready ? 'anim-mask-up' : 'anim-paused'}
                    style={{ animationDelay: '650ms' }}
                  >
                    {person.heroSubtitle[0]}
                  </div>
                </div>
                <div className="overflow-hidden">
                  <div
                    className={ready ? 'anim-mask-up' : 'anim-paused'}
                    style={{ animationDelay: '730ms' }}
                  >
                    {person.heroSubtitle[1]}
                  </div>
                </div>
                <div
                  className={`${ready ? 'anim-line-x' : 'anim-paused'} mt-2.5 h-[2px] w-16 bg-gradient-to-r from-[#dc2626] to-transparent`}
                  style={{ animationDelay: '820ms' }}
                />
              </div>

              <p
                className={`${ready ? 'anim-fade-up' : 'anim-paused'} mt-3 max-w-[330px] text-[12.5px] lg:text-[13px] leading-[1.58] text-zinc-300/90 font-normal`}
                style={{ animationDelay: '820ms' }}
              >
                {person.heroBio}
              </p>

              <div
                className={`${ready ? 'anim-fade-up' : 'anim-paused'} mt-5 inline-flex items-center gap-2.5 text-[10px] lg:text-[10.5px] font-semibold tracking-[0.14em] uppercase text-zinc-200`}
                style={{ animationDelay: '920ms' }}
              >
                <span className="inline-flex h-5 w-5 items-center justify-center rounded-full border border-[#dc2626]/60 bg-[#dc2626]/15 text-[#ef4444]">
                  <Globe className="w-3 h-3" />
                </span>
                <span>{person.availabilityBadge}</span>
              </div>
            </div>

            {/* Center Spacer on Desktop/Tablet for Portrait (Columns 5-9) */}
            <div className="hidden md:block md:col-span-5 md:order-2" />

            {/* Right Callout + Stats Column (Columns 10-12 on Desktop/Tablet) */}
            <div className="md:col-span-3 md:order-3 pointer-events-auto flex flex-col items-start md:items-end justify-end gap-5 lg:gap-12 pb-1 md:pb-6">
              {/* Floating Circular Sparkle Callout */}
              <div
                className={`${ready ? 'anim-fade-right' : 'anim-paused'} flex items-center gap-3 md:self-start md:-ml-8 lg:-ml-6 md:-mt-20 lg:-mt-28 bg-[#09090b]/60 md:bg-transparent backdrop-blur-sm md:backdrop-blur-none px-3 py-2 md:p-0 rounded-lg border border-white/10 md:border-0 w-full md:w-auto`}
                style={{ animationDelay: '650ms' }}
              >
                <div className="flex h-10 w-10 lg:h-11 lg:w-11 shrink-0 items-center justify-center rounded-full border border-[#dc2626]/70 bg-[#1a0507]/80 shadow-[0_0_24px_rgba(220,38,38,0.28)]">
                  <SparkleIcon className="w-4 h-4 text-[#f87171]" />
                </div>
                <p className="md:max-w-[148px] text-[11.5px] leading-[1.38] text-zinc-200 font-medium">
                  {person.floatingCallout}
                </p>
              </div>

              {/* Mobile 3-Column Stat Grid / Desktop Vertical Stats Stack */}
              <div className="w-full grid grid-cols-3 md:flex md:flex-col justify-between md:justify-end items-start md:items-end gap-3 sm:gap-5 lg:gap-7 pt-1 md:pt-0 border-t border-white/8 md:border-0">
                {stats.map((stat, idx) => {
                  const delayMs = 740 + idx * 120;
                  return (
                    <div
                      key={stat.label.join(' ')}
                      style={{ animationDelay: `${delayMs}ms` }}
                      className={`${ready ? 'anim-fade-right' : 'anim-paused'} flex flex-col md:flex-row items-start md:items-center gap-1 md:gap-3.5 md:w-[175px] lg:w-[205px]`}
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
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
};
