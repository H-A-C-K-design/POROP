import React, { useEffect, useState } from 'react';
import { SparkleIcon } from './SparkleIcon';

interface LoadingCurtainProps {
  onComplete: () => void;
}

const BOOT_STAGES = [
  { threshold: 0, code: '01/04', text: 'INITIALIZING KALI SECURITY DOSSIER...' },
  { threshold: 28, code: '02/04', text: 'VERIFYING 12 CREDENTIALS & SHA-256 HASHES...' },
  { threshold: 58, code: '03/04', text: 'MOUNTING 31+ PUBLIC REPOSITORIES...' },
  { threshold: 88, code: '04/04', text: 'SYSTEM READY — DURGESH AMOL GAIKWAD' },
];

export const LoadingCurtain: React.FC<LoadingCurtainProps> = ({ onComplete }) => {
  const [progress, setProgress] = useState(0);
  const [exiting, setExiting] = useState(false);
  const [unmounted, setUnmounted] = useState(false);

  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced) {
      setUnmounted(true);
      onComplete();
      return;
    }

    document.body.style.overflow = 'hidden';

    let rafId = 0;
    let finishTimer = 0;
    let unmountTimer = 0;
    const start = performance.now();
    const duration = 1750;

    const triggerExit = () => {
      setExiting(true);
      document.body.style.overflow = '';
      onComplete();
      unmountTimer = window.setTimeout(() => {
        setUnmounted(true);
      }, 820);
    };

    const tick = (now: number) => {
      const elapsed = now - start;
      const t = Math.min(1, elapsed / duration);
      // Smooth ease-in-out quintic curve for dramatic cinema cadence
      const eased =
        t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
      const pct = Math.round(eased * 100);
      setProgress(pct);

      if (t < 1) {
        rafId = requestAnimationFrame(tick);
      } else {
        finishTimer = window.setTimeout(triggerExit, 220);
      }
    };

    rafId = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(rafId);
      window.clearTimeout(finishTimer);
      window.clearTimeout(unmountTimer);
      document.body.style.overflow = '';
    };
  }, [onComplete]);

  const handleSkip = () => {
    if (exiting || unmounted) return;
    setProgress(100);
    setExiting(true);
    document.body.style.overflow = '';
    onComplete();
    window.setTimeout(() => setUnmounted(true), 780);
  };

  if (unmounted) return null;

  const activeStage =
    [...BOOT_STAGES].reverse().find((s) => progress >= s.threshold) ??
    BOOT_STAGES[0];

  return (
    <div
      role="status"
      aria-label="Loading portfolio"
      className={`fixed inset-0 z-[100] flex flex-col justify-between bg-[#09090b] px-6 sm:px-10 lg:px-14 py-7 transition-transform duration-700 ease-[cubic-bezier(0.77,0,0.175,1)] ${
        exiting ? '-translate-y-full pointer-events-none' : 'translate-y-0'
      }`}
    >
      {/* Subtle 35mm film grain & crimson center radial aura */}
      <div
        aria-hidden="true"
        className="cinema-film-grain pointer-events-none absolute inset-0 opacity-[0.035]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(220,38,38,0.16),transparent_60%)]"
      />

      {/* Top Meta Bar */}
      <div className="relative z-10 flex items-start justify-between gap-4">
        <div className="leading-[1.15] tracking-[0.14em] text-[10px] sm:text-[11px] font-semibold uppercase">
          <div className="text-[#dc2626]">DURGESH.SEC</div>
          <div className="text-zinc-300">PORTFOLIO INITIALIZING</div>
        </div>
        <div className="inline-flex items-center gap-2 text-[10px] sm:text-[11px] font-semibold uppercase tracking-[0.14em] text-zinc-300">
          <span>CYBERSECURITY &amp; ETHICAL HACKER</span>
          <SparkleIcon className="w-3.5 h-3.5 text-[#dc2626] animate-pulse" />
        </div>
      </div>

      {/* Center Display Counter & Boot Log */}
      <div className="relative z-10 mx-auto w-full max-w-3xl">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-4">
          <div className="space-y-2">
            <div className="inline-flex items-center gap-2 border border-[#dc2626]/45 bg-[#dc2626]/10 px-2.5 py-1 text-[10px] font-mono uppercase tracking-[0.14em] text-[#f87171]">
              <span className="h-1.5 w-1.5 rounded-full bg-[#dc2626] animate-ping" />
              <span>[{activeStage.code}] SECURE BOOT</span>
            </div>
            <p className="font-mono text-xs sm:text-sm tracking-[0.06em] text-zinc-300">
              {activeStage.text}
            </p>
          </div>

          <div className="font-[Anton] text-[68px] sm:text-[88px] leading-none tracking-tight text-white tabular-nums">
            <span>{String(progress).padStart(2, '0')}</span>
            <span className="text-[#dc2626]">%</span>
          </div>
        </div>

        {/* Crimson Laser Progress Bar */}
        <div className="relative h-[3px] w-full overflow-hidden bg-white/10">
          <div
            className="h-full origin-left bg-gradient-to-r from-[#7f1d1d] via-[#dc2626] to-[#f87171] shadow-[0_0_16px_rgba(220,38,38,0.9)] transition-transform duration-75 ease-out"
            style={{ transform: `scaleX(${progress / 100})` }}
          />
        </div>

        <div className="mt-4 flex items-center justify-between text-[10px] font-mono uppercase tracking-[0.14em] text-zinc-500">
          <span>SANJIVANI UNIVERSITY (SCE) // NASHIK, IN</span>
          <span>20-SECTION DOSSIER READY</span>
        </div>
      </div>

      {/* Bottom Bar + Skip Action */}
      <div className="relative z-10 flex items-center justify-between text-[10.5px] font-semibold uppercase tracking-[0.14em] text-zinc-500">
        <span>DURGESH AMOL GAIKWAD</span>
        <button
          type="button"
          onClick={handleSkip}
          className="border border-white/15 px-3 py-1.5 text-[10px] text-zinc-300 hover:border-[#dc2626] hover:text-white transition-colors cursor-pointer"
        >
          SKIP INTRO &rarr;
        </button>
      </div>

      {/* Crisp Crimson Bottom Edge Seal when curtain lifts */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-[2px] bg-gradient-to-r from-transparent via-[#dc2626] to-transparent"
      />
    </div>
  );
};
