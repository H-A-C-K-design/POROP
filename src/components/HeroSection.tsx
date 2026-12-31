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
  const timersRef = useRef<number[]>([]);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      return;
    }
    let rafId = 0;
    const onScroll = () => {
      if (!rafId) {
        rafId = requestAnimationFrame(() => {
          // Clamp >= 0 to handle iOS elastic overscroll bounce cleanly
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

    // Initial 1-second blink sequence right as the hero text finishes revealing
    const initialTimer = window.setTimeout(() => {
      triggerBlink(480, 180);
    }, 950);
    timersRef.current.push(initialTimer);

    // Ongoing natural periodic blink every 2.8 seconds
    const intervalId = window.setInterval(() => {
      triggerBlink(220, 140);
    }, 2800);

    return () => {
      window.clearInterval(intervalId);
      timersRef.current.forEach((t) => window.clearTimeout(t));
      timersRef.current = [];
    };
  }, [ready]);

  const portraitMaskStyle: React.CSSProperties = {
    filter: 'contrast(1.04) saturate(1.02)',
    WebkitMaskImage:
      'linear-gradient(to bottom, black 82%, rgba(0,0,0,0.5) 93%, transparent 100%)',
    maskImage:
      'linear-gradient(to bottom, black 82%, rgba(0,0,0,0.5) 93%, transparent 100%)',
  };

  return (
    <header
      id="page-01"
      data-page-num="1"
      className="relative overflow-hidden border-b border-white/10 bg-[#09090b]"
    >
      {/* Subtle ambient crimson glow behind portrait */}
      <div className="pointer-events-none absolute inset-0 hero-crimson-aura" />

      <div className="relative mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-12 pt-[max(1.25rem,env(safe-area-inset-top))]">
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

        {/* Hero Main Layered Composition */}
        <div className="relative mt-2 sm:mt-3 md:min-h-[580px] lg:min-h-[670px] flex flex-col justify-between">
          {/* Layer 1: Giant Edge-to-Edge Red Backdrop PORTFOLIO Typography with multi-plane depth */}
          <div
            aria-hidden="true"
            className="pointer-events-none relative z-10 w-full flex justify-center pt-1 sm:pt-2 overflow-hidden"
            style={{ transform: `translate3d(0, ${scrollOffset * 0.14}px, 0)` }}
          >
            <span
              className={`${ready ? 'anim-backdrop-rise' : 'anim-paused'} portfolio-backdrop-text block w-full text-center text-[18.2vw] sm:text-[18.5vw] xl:text-[248px] tracking-[-0.025em] leading-[0.84] uppercase whitespace-nowrap`}
              style={{ animationDelay: '80ms' }}
            >
              PORTFOLIO
            </span>
          </div>

          {/* Layer 2: Centered Cutout Portrait with Smooth Natural Eye Blink (Tap & Hover) */}
          <div
            className="relative z-20 md:absolute md:inset-x-0 md:bottom-0 flex justify-center -mt-9 sm:-mt-16 md:mt-0 pointer-events-none"
            style={{ transform: `translate3d(0, ${scrollOffset * 0.05}px, 0)` }}
          >
            <div
              onMouseEnter={() => triggerBlink(220, 140)}
              onClick={() => triggerBlink(260, 140)}
              style={{ animationDelay: '180ms' }}
              className={`${ready ? 'anim-portrait-rise' : 'anim-paused'} pointer-events-auto relative w-[255px] sm:w-[320px] md:w-[360px] lg:w-[465px] xl:w-[500px] flex justify-center items-end cursor-pointer`}
            >
              {/* Soft crimson halo directly behind head/shoulders */}
              <div className="pointer-events-none absolute top-[12%] h-[56%] w-[78%] rounded-full bg-[#b91c1c]/28 blur-[56px] md:blur-[76px]" />

              {/* Base Open-Eyes Cutout Portrait */}
              <img
                src={person.portraitSrc}
                alt={`${person.fullName} — ${person.heroSubtitle.join(' ')}`}
                className="relative z-10 w-full h-auto max-h-[360px] sm:max-h-[420px] md:max-h-[460px] lg:max-h-[565px] object-contain object-bottom drop-shadow-[0_18px_45px_rgba(0,0,0,0.85)] select-none"
                style={portraitMaskStyle}
              />

              {/* Seamless Pixel-Aligned Closed-Eyelids Blink Layer */}
              <img
                src={person.portraitBlinkSrc}
                alt=""
                aria-hidden="true"
                className={`pointer-events-none absolute inset-x-0 bottom-0 z-20 w-full h-auto max-h-[360px] sm:max-h-[420px] md:max-h-[460px] lg:max-h-[565px] object-contain object-bottom select-none transition-opacity ${
                  isBlinking
                    ? 'opacity-100 duration-150 ease-in'
                    : 'opacity-0 duration-300 ease-out'
                }`}
                style={portraitMaskStyle}
              />

              {/* Mobile bottom portrait melt */}
              <div
                aria-hidden="true"
                className="md:hidden pointer-events-none absolute inset-x-0 bottom-0 h-16 z-30 bg-gradient-to-t from-[#09090b] via-[#09090b]/75 to-transparent"
              />
            </div>
          </div>

          {/* Full-width bottom obsidian fade between portrait and text on md+ */}
          <div
            aria-hidden="true"
            className="hidden md:block pointer-events-none absolute inset-x-0 bottom-0 h-24 z-20 bg-gradient-to-t from-[#09090b] via-[#09090b]/70 to-transparent"
          />

          {/* Layer 3: Foreground Left Column & Right Column Content */}
          <div className="relative z-30 pb-9 sm:pb-12 pt-3 md:pt-0 md:mt-auto grid grid-cols-1 md:grid-cols-12 items-end gap-7 md:gap-4 pointer-events-none">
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
