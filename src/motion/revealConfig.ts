import { useEffect, useState } from 'react';
import type { Transition, Variants } from 'framer-motion';

export type RevealDirection = 'up' | 'down' | 'left' | 'right' | 'none';

export type RevealKind =
  | 'fade'
  | 'slide'
  | 'zoom'
  | 'flip3d'
  | 'rotate'
  | 'blur'
  | 'mask';

export type ImageMaskKind = 'circle' | 'diagonal' | 'shutter' | 'iris';

export type TextRevealMode = 'char' | 'word' | 'line';

export const MOTION_TIMING = {
  duration: {
    fast: 0.36,
    base: 0.68,
    slow: 0.92,
    cinematic: 1.15,
  },
  stagger: {
    char: 0.022,
    word: 0.045,
    line: 0.09,
    nav: 0.055,
    card: 0.095,
    dense: 0.04,
  },
  delay: {
    none: 0,
    short: 0.08,
    medium: 0.18,
    long: 0.32,
  },
} as const;

export const MOTION_EASINGS = {
  expoOut: [0.16, 1, 0.3, 1] as const,
  quintOut: [0.22, 1, 0.36, 1] as const,
  smoothInOut: [0.65, 0, 0.35, 1] as const,
  gsapExpo: 'expo.out',
  gsapPower3: 'power3.out',
  gsapNone: 'none',
} as const;

export const MOTION_VIEWPORT = {
  once: true,
  amount: 0.06,
  margin: '0px 0px 60px 0px',
} as const;

export function getDirectionOffset(
  direction: RevealDirection,
  distance: number,
): { x: number; y: number } {
  switch (direction) {
    case 'up':
      return { x: 0, y: distance };
    case 'down':
      return { x: 0, y: -distance };
    case 'left':
      return { x: distance, y: 0 };
    case 'right':
      return { x: -distance, y: 0 };
    case 'none':
    default:
      return { x: 0, y: 0 };
  }
}

export interface MotionProfile {
  reduced: boolean;
  isMobile: boolean;
}

export function useMotionProfile(): MotionProfile {
  const [profile, setProfile] = useState<MotionProfile>(() => {
    if (typeof window === 'undefined') {
      return { reduced: false, isMobile: false };
    }
    return {
      reduced: window.matchMedia('(prefers-reduced-motion: reduce)').matches,
      isMobile: window.innerWidth < 768,
    };
  });

  useEffect(() => {
    const reducedMq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const mobileMq = window.matchMedia('(max-width: 767px)');

    const sync = () => {
      setProfile({
        reduced: reducedMq.matches,
        isMobile: mobileMq.matches,
      });
    };

    reducedMq.addEventListener('change', sync);
    mobileMq.addEventListener('change', sync);
    return () => {
      reducedMq.removeEventListener('change', sync);
      mobileMq.removeEventListener('change', sync);
    };
  }, []);

  return profile;
}

export interface RevealVariantOptions {
  direction?: RevealDirection;
  duration?: number;
  delay?: number;
  distance?: number;
  isMobile?: boolean;
  reduced?: boolean;
}

export function createRevealVariants(
  kind: RevealKind,
  opts: RevealVariantOptions = {},
): Variants {
  const {
    direction = 'up',
    duration = MOTION_TIMING.duration.base,
    delay = 0,
    distance = opts.isMobile ? 18 : 30,
    isMobile = false,
    reduced = false,
  } = opts;

  if (reduced) {
    return {
      hidden: { opacity: 1 },
      visible: { opacity: 1, transition: { duration: 0 } },
    };
  }

  const { x, y } = getDirectionOffset(direction, distance);
  const transition: Transition = {
    duration: isMobile ? Math.min(duration, 0.72) : duration,
    delay,
    ease: MOTION_EASINGS.expoOut,
  };

  switch (kind) {
    case 'fade':
      return {
        hidden: { opacity: 0 },
        visible: { opacity: 1, transition },
      };

    case 'slide':
      return {
        hidden: { opacity: 0, x, y },
        visible: { opacity: 1, x: 0, y: 0, transition },
      };

    case 'zoom':
      return {
        hidden: { opacity: 0, scale: 0.92, y: y * 0.45 },
        visible: { opacity: 1, scale: 1, y: 0, transition },
      };

    case 'flip3d':
      return {
        hidden: {
          opacity: 0,
          rotateX: direction === 'left' || direction === 'right' ? 0 : 18,
          rotateY: direction === 'left' ? -18 : direction === 'right' ? 18 : 0,
          y: y * 0.6,
          scale: 0.96,
          transformPerspective: 1000,
        },
        visible: {
          opacity: 1,
          rotateX: 0,
          rotateY: 0,
          y: 0,
          scale: 1,
          transformPerspective: 1000,
          transition,
        },
      };

    case 'rotate':
      return {
        hidden: {
          opacity: 0,
          rotate: direction === 'right' ? -4 : 4,
          scale: 0.94,
          y: y * 0.5,
        },
        visible: {
          opacity: 1,
          rotate: 0,
          scale: 1,
          y: 0,
          transition,
        },
      };

    case 'blur':
      // GPU-safe fallback on mobile: omit expensive blur filter pass
      return {
        hidden: isMobile
          ? { opacity: 0, y: y * 0.7, scale: 0.97 }
          : { opacity: 0, y: y * 0.7, scale: 0.97, filter: 'blur(8px)' },
        visible: isMobile
          ? { opacity: 1, y: 0, scale: 1, transition }
          : { opacity: 1, y: 0, scale: 1, filter: 'blur(0px)', transition },
      };

    case 'mask': {
      const clipHidden =
        direction === 'left' || direction === 'right'
          ? 'inset(0 100% 0 0)'
          : direction === 'down'
            ? 'inset(0 0 100% 0)'
            : 'inset(100% 0 0 0)';
      return {
        hidden: { opacity: 0, clipPath: clipHidden, y: y * 0.35 },
        visible: {
          opacity: 1,
          clipPath: 'inset(0 0 0 0)',
          y: 0,
          transition,
        },
      };
    }
  }
}

export function createImageMaskVariants(
  maskType: ImageMaskKind,
  opts: { duration?: number; delay?: number; reduced?: boolean } = {},
): Variants {
  const {
    duration = MOTION_TIMING.duration.slow,
    delay = 0,
    reduced = false,
  } = opts;

  if (reduced) {
    return {
      imgMasked: { opacity: 1 },
      imgRevealed: { opacity: 1, transition: { duration: 0 } },
    };
  }

  const transition: Transition = {
    duration,
    delay,
    ease: MOTION_EASINGS.expoOut,
  };

  switch (maskType) {
    case 'circle':
      return {
        imgMasked: {
          opacity: 0.35,
          clipPath: 'circle(12% at 50% 50%)',
          scale: 1.06,
        },
        imgRevealed: {
          opacity: 1,
          clipPath: 'circle(145% at 50% 50%)',
          scale: 1,
          transition,
        },
      };

    case 'iris':
      return {
        imgMasked: {
          opacity: 0.35,
          clipPath: 'circle(14% at 22% 28%)',
          scale: 1.06,
        },
        imgRevealed: {
          opacity: 1,
          clipPath: 'circle(155% at 22% 28%)',
          scale: 1,
          transition,
        },
      };

    case 'diagonal':
      return {
        imgMasked: {
          opacity: 0.35,
          clipPath: 'polygon(0 0, 18% 0, 0 18%, 0 100%)',
          scale: 1.06,
        },
        imgRevealed: {
          opacity: 1,
          clipPath: 'polygon(0 0, 130% 0, 100% 100%, 0 100%)',
          scale: 1,
          transition,
        },
      };

    case 'shutter':
    default:
      return {
        imgMasked: {
          opacity: 0.35,
          clipPath: 'inset(88% 0 0 0)',
          scale: 1.06,
        },
        imgRevealed: {
          opacity: 1,
          clipPath: 'inset(0% 0 0 0)',
          scale: 1,
          transition,
        },
      };
  }
}

export function createStaggerContainerVariants(
  staggerChildren: number = MOTION_TIMING.stagger.card,
  delayChildren: number = 0.05,
  reduced: boolean = false,
): Variants {
  if (reduced) {
    return {
      hidden: { opacity: 1 },
      visible: { opacity: 1 },
    };
  }
  return {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren,
        delayChildren,
      },
    },
  };
}
