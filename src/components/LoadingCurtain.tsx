import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { SparkleIcon } from './SparkleIcon';
import {
  GlitchReveal,
  ParticleField,
  TextReveal,
} from '../motion/RevealPrimitives';
import { MOTION_EASINGS, useMotionProfile } from '../motion/revealConfig';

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
  const [visible, setVisible] = useState(true);
  const { reduced } = useMotionProfile();

  useEffect(() => {
    if (reduced) {
      setVisible(false);
      onComplete();
      return;
    }

    document.body.style.overflow = 'hidden';

    let rafId = 0;
    let finishTimer = 0;
    const start = performance.now();
    const duration = 1750;

    const triggerExit = () => {
      document.body.style.overflow = '';
      setVisible(false);
      onComplete();
    };

    const tick = (now: number) => {
      const elapsed = now - start;
      const t = Math.min(1, elapsed / duration);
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
      document.body.style.overflow = '';
    };
  }, [onComplete, reduced]);

  const handleSkip = () => {
    if (!visible) return;
    setProgress(100);
    document.body.style.overflow = '';
    setVisible(false);
    onComplete();
  };

  const activeStage =
    [...BOOT_STAGES].reverse().find((s) => progress >= s.threshold) ??
    BOOT_STAGES[0];

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          key="boot-curtain"
          role="status"
          aria-label="Loading portfolio"
          initial={{ y: 0 }}
          exit={{
            y: '-100%',
            transition: {
              duration: 0.78,
              ease: MOTION_EASINGS.smoothInOut,
            },
          }}
          className="fixed inset-0 z-[100] min-h-[100dvh] flex flex-col justify-between bg-[#09090b] px-5 sm:px-10 lg:px-14 pt-[max(1.5rem,env(safe-area-inset-top))] pb-[max(1.5rem,env(safe-area-inset-bottom))] overflow-hidden"
        >
          <ParticleField density={22} />

          {/* Subtle crimson center radial aura */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(220,38,38,0.16),transparent_62%)]"
          />

          {/* Top Meta Bar */}
          <div className="relative z-10 flex items-start justify-between gap-3">
            <div className="leading-[1.15] tracking-[0.12em] sm:tracking-[0.14em] text-[9.5px] sm:text-[11px] font-semibold uppercase">
              <TextReveal
                text="DURGESH.SEC"
                mode="char"
                immediate
                className="text-[#dc2626]"
              />
              <div className="text-zinc-300 mt-0.5">PORTFOLIO INITIALIZING</div>
            </div>
            <div className="inline-flex items-center gap-1.5 sm:gap-2 text-[9.5px] sm:text-[11px] font-semibold uppercase tracking-[0.1em] sm:tracking-[0.14em] text-zinc-300 text-right">
              <GlitchReveal text="CYBERSECURITY & ETHICAL HACKER" immediate />
              <SparkleIcon className="w-3 h-3 sm:w-3.5 sm:h-3.5 shrink-0 text-[#dc2626] animate-pulse" />
            </div>
          </div>

          {/* Center Display Counter & Boot Log */}
          <div className="relative z-10 mx-auto w-full max-w-3xl my-auto py-6">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 sm:gap-4 mb-4">
              <div className="space-y-2 min-w-0">
                <div className="inline-flex items-center gap-2 border border-[#dc2626]/45 bg-[#dc2626]/10 px-2.5 py-1 text-[10px] font-mono uppercase tracking-[0.14em] text-[#f87171]">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#dc2626] animate-ping" />
                  <span>[{activeStage.code}] SECURE BOOT</span>
                </div>
                <p className="font-mono text-xs sm:text-sm tracking-[0.04em] sm:tracking-[0.06em] text-zinc-300 break-words">
                  {activeStage.text}
                </p>
              </div>

              <div className="font-[Anton] text-[56px] sm:text-[88px] leading-none tracking-tight text-white tabular-nums shrink-0">
                <span>{String(progress).padStart(2, '0')}</span>
                <span className="text-[#dc2626]">%</span>
              </div>
            </div>

            {/* Crimson Laser Progress Bar */}
            <div className="relative h-[3px] w-full overflow-hidden bg-white/10">
              <div
                className="h-full origin-left bg-gradient-to-r from-[#7f1d1d] via-[#dc2626] to-[#f87171] shadow-[0_0_16px_rgba(220,38,38,0.9)] transition-transform duration-75 ease-out"
                style={{ transform: `scale3d(${progress / 100}, 1, 1)` }}
              />
            </div>

            <div className="mt-4 flex flex-wrap items-center justify-between gap-2 text-[9.5px] sm:text-[10px] font-mono uppercase tracking-[0.1em] sm:tracking-[0.14em] text-zinc-500">
              <span>SANJIVANI UNIVERSITY (SCE) // NASHIK, IN</span>
              <span>20-SECTION DOSSIER READY</span>
            </div>
          </div>

          {/* Bottom Bar + Skip Action */}
          <div className="relative z-10 flex items-center justify-between gap-3 text-[10px] sm:text-[10.5px] font-semibold uppercase tracking-[0.12em] sm:tracking-[0.14em] text-zinc-500">
            <span>DURGESH AMOL GAIKWAD</span>
            <motion.button
              type="button"
              onClick={handleSkip}
              whileHover={{ scale: 1.04, borderColor: '#dc2626' }}
              whileTap={{ scale: 0.96 }}
              className="border border-white/15 px-3.5 py-2 text-[10px] text-zinc-200 hover:text-white transition-colors cursor-pointer"
            >
              SKIP INTRO &rarr;
            </motion.button>
          </div>

          {/* Crisp Crimson Bottom Edge Seal when curtain lifts */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 bottom-0 h-[2px] bg-gradient-to-r from-transparent via-[#dc2626] to-transparent"
          />
        </motion.div>
      )}
    </AnimatePresence>
  );
};
