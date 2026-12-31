import React, { useEffect, useRef, useState } from 'react';

export const ScrollProgressBeam: React.FC = () => {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    let rafId = 0;
    const updateProgress = () => {
      const scrollTop = Math.max(0, window.scrollY);
      const docHeight =
        document.documentElement.scrollHeight - window.innerHeight;
      const ratio =
        docHeight > 0 ? Math.min(1, Math.max(0, scrollTop / docHeight)) : 0;
      setProgress(ratio);
      rafId = 0;
    };

    const onScroll = () => {
      if (!rafId) rafId = requestAnimationFrame(updateProgress);
    };

    updateProgress();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed top-0 inset-x-0 z-50 h-[2px] bg-white/5"
    >
      <div
        className="relative h-full origin-left bg-gradient-to-r from-[#7f1d1d] via-[#dc2626] to-[#f87171] shadow-[0_0_12px_rgba(220,38,38,0.85)] transition-transform duration-75 ease-out"
        style={{ transform: `scale3d(${progress}, 1, 1)` }}
      >
        <span className="absolute right-0 top-1/2 -translate-y-1/2 h-2 w-2 rounded-full bg-[#fca5a5] shadow-[0_0_14px_rgba(248,113,113,1)]" />
      </div>
    </div>
  );
};

export const CinematicAtmosphere: React.FC = () => {
  const spotRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      return;
    }

    // Only track cursor spotlight on devices with fine hover pointers (desktop/laptop)
    const hasFinePointer = window.matchMedia(
      '(hover: hover) and (pointer: fine)',
    ).matches;
    if (!hasFinePointer) {
      if (spotRef.current) {
        spotRef.current.style.background =
          'radial-gradient(480px circle at 50% 24%, rgba(220, 38, 38, 0.08), transparent 70%)';
      }
      return;
    }

    let rafId = 0;
    let targetX = window.innerWidth * 0.5;
    let targetY = window.innerHeight * 0.35;

    const applySpotlight = () => {
      if (spotRef.current) {
        spotRef.current.style.background = `radial-gradient(620px circle at ${targetX}px ${targetY}px, rgba(220, 38, 38, 0.055), transparent 65%)`;
      }
      rafId = 0;
    };

    const onMouseMove = (e: MouseEvent) => {
      targetX = e.clientX;
      targetY = e.clientY;
      if (!rafId) rafId = requestAnimationFrame(applySpotlight);
    };

    applySpotlight();
    window.addEventListener('mousemove', onMouseMove, { passive: true });
    return () => {
      window.removeEventListener('mousemove', onMouseMove);
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <>
      {/* Ambient cursor-following (desktop) / subtle top crimson glow (mobile) */}
      <div
        ref={spotRef}
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-30 transition-opacity duration-500"
      />
      {/* Ultra-subtle 35mm film grain overlay on md+ screens to keep mobile scroll at 60fps */}
      <div
        aria-hidden="true"
        className="hidden md:block cinema-film-grain pointer-events-none fixed inset-0 z-30 opacity-[0.028]"
      />
    </>
  );
};
