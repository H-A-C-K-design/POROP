import React, { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import {
  createImageMaskVariants,
  createRevealVariants,
  createStaggerContainerVariants,
  ImageMaskKind,
  MOTION_EASINGS,
  MOTION_TIMING,
  MOTION_VIEWPORT,
  RevealDirection,
  RevealKind,
  TextRevealMode,
  useMotionProfile,
} from './revealConfig';

interface RevealBlockProps {
  children: React.ReactNode;
  variant?: RevealKind;
  direction?: RevealDirection;
  duration?: number;
  delay?: number;
  distance?: number;
  immediate?: boolean;
  ready?: boolean;
  className?: string;
  style?: React.CSSProperties;
}

export const RevealBlock: React.FC<RevealBlockProps> = ({
  children,
  variant = 'slide',
  direction = 'up',
  duration = MOTION_TIMING.duration.base,
  delay = 0,
  distance,
  immediate = false,
  ready = true,
  className = '',
  style,
}) => {
  const { isMobile, reduced } = useMotionProfile();
  const variants = createRevealVariants(variant, {
    direction,
    duration,
    delay,
    distance,
    isMobile,
    reduced,
  });

  if (immediate) {
    return (
      <motion.div
        initial="hidden"
        animate={ready ? 'visible' : 'hidden'}
        variants={variants}
        className={className}
        style={style}
      >
        {children}
      </motion.div>
    );
  }

  return (
    <motion.div
      initial="hidden"
      whileInView="visible"
      viewport={MOTION_VIEWPORT}
      variants={variants}
      className={className}
      style={style}
    >
      {children}
    </motion.div>
  );
};

interface TextRevealProps {
  text: string;
  mode?: TextRevealMode;
  as?: 'h1' | 'h2' | 'h3' | 'p' | 'span' | 'div';
  delay?: number;
  duration?: number;
  stagger?: number;
  immediate?: boolean;
  ready?: boolean;
  className?: string;
}

export const TextReveal: React.FC<TextRevealProps> = ({
  text,
  mode = 'word',
  as = 'div',
  delay = 0,
  duration = MOTION_TIMING.duration.base,
  stagger,
  immediate = false,
  ready = true,
  className = '',
}) => {
  const { reduced } = useMotionProfile();
  const Tag = motion[as];

  const defaultStagger =
    mode === 'char'
      ? MOTION_TIMING.stagger.char
      : mode === 'line'
        ? MOTION_TIMING.stagger.line
        : MOTION_TIMING.stagger.word;

  const units =
    mode === 'char'
      ? text.split('')
      : mode === 'line'
        ? text.split('\n')
        : text.split(' ');

  const containerVariants = createStaggerContainerVariants(
    stagger ?? defaultStagger,
    delay,
    reduced,
  );

  const unitVariants = reduced
    ? {
        hidden: { opacity: 1, y: 0 },
        visible: { opacity: 1, y: 0 },
      }
    : {
        hidden: {
          opacity: 0,
          y: '105%',
          skewY: mode === 'line' ? 2 : 0,
        },
        visible: {
          opacity: 1,
          y: '0%',
          skewY: 0,
          transition: {
            duration,
            ease: MOTION_EASINGS.expoOut,
          },
        },
      };

  return (
    <Tag
      aria-label={text}
      initial="hidden"
      {...(immediate
        ? { animate: ready ? 'visible' : 'hidden' }
        : { whileInView: 'visible', viewport: MOTION_VIEWPORT })}
      variants={containerVariants}
      className={className}
    >
      {units.map((unit, idx) => {
        const displayToken =
          mode === 'char'
            ? unit === ' '
              ? '\u00A0'
              : unit
            : mode === 'word' && idx < units.length - 1
              ? `${unit}\u00A0`
              : unit;

        return (
          <span
            key={`${idx}-${unit}`}
            aria-hidden="true"
            className={`inline-block overflow-hidden align-bottom ${
              mode === 'line' ? 'block' : ''
            }`}
          >
            <motion.span variants={unitVariants} className="inline-block">
              {displayToken}
            </motion.span>
          </span>
        );
      })}
    </Tag>
  );
};

interface GlitchRevealProps {
  text: string;
  as?: 'h1' | 'h2' | 'h3' | 'p' | 'span' | 'div';
  delay?: number;
  immediate?: boolean;
  ready?: boolean;
  className?: string;
}

export const GlitchReveal: React.FC<GlitchRevealProps> = ({
  text,
  as = 'div',
  delay = 0,
  immediate = false,
  ready = true,
  className = '',
}) => {
  const { reduced } = useMotionProfile();
  const Tag = motion[as];

  const variants = reduced
    ? {
        hidden: { opacity: 1 },
        visible: { opacity: 1 },
      }
    : {
        hidden: {
          opacity: 0,
          x: -8,
          skewX: 8,
          textShadow: '2px 0 #dc2626, -2px 0 #38bdf8',
        },
        visible: {
          opacity: [0, 1, 0.72, 1, 0.9, 1],
          x: [-8, 4, -3, 2, 0, 0],
          skewX: [8, -4, 3, -1, 0, 0],
          textShadow: [
            '3px 0 #dc2626, -3px 0 #38bdf8',
            '-2px 0 #dc2626, 2px 0 #38bdf8',
            '2px 0 #ef4444, -1px 0 #ffffff',
            '0px 0 transparent',
            '0px 0 transparent',
            '0px 0 transparent',
          ],
          transition: {
            duration: 0.48,
            delay,
            ease: MOTION_EASINGS.expoOut,
          },
        },
      };

  return (
    <Tag
      initial="hidden"
      {...(immediate
        ? { animate: ready ? 'visible' : 'hidden' }
        : { whileInView: 'visible', viewport: MOTION_VIEWPORT })}
      variants={variants}
      className={className}
    >
      {text}
    </Tag>
  );
};

interface ImageRevealProps {
  src: string;
  alt: string;
  mask?: ImageMaskKind;
  delay?: number;
  duration?: number;
  className?: string;
  imgClassName?: string;
  sheen?: boolean;
}

export const ImageReveal: React.FC<ImageRevealProps> = ({
  src,
  alt,
  mask = 'diagonal',
  delay = 0,
  duration = MOTION_TIMING.duration.slow,
  className = '',
  imgClassName = 'w-full h-full object-cover',
  sheen = true,
}) => {
  const { reduced } = useMotionProfile();
  const variants = createImageMaskVariants(mask, { duration, delay, reduced });

  return (
    <motion.div
      initial="hidden"
      whileInView="visible"
      viewport={MOTION_VIEWPORT}
      variants={variants}
      className={`relative overflow-hidden ${sheen ? 'cinema-sheen-layer cinema-sheen-active' : ''} ${className}`}
    >
      <img src={src} alt={alt} className={imgClassName} loading="lazy" />
    </motion.div>
  );
};

interface StaggerGroupProps {
  children: React.ReactNode;
  stagger?: number;
  delay?: number;
  immediate?: boolean;
  ready?: boolean;
  className?: string;
}

export const StaggerGroup: React.FC<StaggerGroupProps> = ({
  children,
  stagger = MOTION_TIMING.stagger.card,
  delay = 0.04,
  immediate = false,
  ready = true,
  className = '',
}) => {
  const { reduced } = useMotionProfile();
  const variants = createStaggerContainerVariants(stagger, delay, reduced);

  return (
    <motion.div
      initial="hidden"
      {...(immediate
        ? { animate: ready ? 'visible' : 'hidden' }
        : { whileInView: 'visible', viewport: MOTION_VIEWPORT })}
      variants={variants}
      className={className}
    >
      {children}
    </motion.div>
  );
};

interface StaggerItemProps {
  children: React.ReactNode;
  variant?: RevealKind;
  direction?: RevealDirection;
  duration?: number;
  className?: string;
}

export const StaggerItem: React.FC<StaggerItemProps> = ({
  children,
  variant = 'slide',
  direction = 'up',
  duration = MOTION_TIMING.duration.base,
  className = '',
}) => {
  const { isMobile, reduced } = useMotionProfile();
  const variants = createRevealVariants(variant, {
    direction,
    duration,
    isMobile,
    reduced,
  });

  return (
    <motion.div variants={variants} className={className}>
      {children}
    </motion.div>
  );
};

export const ParticleField: React.FC<{
  className?: string;
  density?: number;
}> = ({ className = '', density = 32 }) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const { isMobile, reduced } = useMotionProfile();

  useEffect(() => {
    if (reduced) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let rafId = 0;
    let isVisible = true;
    const count = isMobile ? Math.min(14, density) : density;

    const resize = () => {
      const parent = canvas.parentElement;
      if (!parent) return;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = parent.clientWidth * dpr;
      canvas.height = parent.clientHeight * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();
    const width = () => canvas.parentElement?.clientWidth || window.innerWidth;
    const height = () => canvas.parentElement?.clientHeight || 680;

    const particles = Array.from({ length: count }, (_, i) => ({
      x: Math.random() * width(),
      y: Math.random() * height(),
      vx: (Math.random() - 0.5) * 0.28,
      vy: (Math.random() - 0.5) * 0.22 - 0.08,
      r: i % 4 === 0 ? 1.8 : 1.1,
      alpha: 0.2 + Math.random() * 0.45,
    }));

    const observer = new IntersectionObserver(
      (entries) => {
        isVisible = entries[0]?.isIntersecting ?? true;
      },
      { threshold: 0 },
    );
    observer.observe(canvas);

    const draw = () => {
      if (isVisible) {
        const w = width();
        const h = height();
        ctx.clearRect(0, 0, w, h);

        for (let i = 0; i < particles.length; i++) {
          const p = particles[i];
          p.x += p.vx;
          p.y += p.vy;
          if (p.x < 0) p.x = w;
          if (p.x > w) p.x = 0;
          if (p.y < 0) p.y = h;
          if (p.y > h) p.y = 0;

          ctx.beginPath();
          ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
          ctx.fillStyle =
            i % 3 === 0
              ? `rgba(220, 38, 38, ${p.alpha})`
              : `rgba(244, 244, 245, ${p.alpha * 0.45})`;
          ctx.fill();

          if (!isMobile) {
            for (let j = i + 1; j < particles.length; j++) {
              const q = particles[j];
              const dx = p.x - q.x;
              const dy = p.y - q.y;
              const dist = dx * dx + dy * dy;
              if (dist < 13500) {
                const lineAlpha = (1 - dist / 13500) * 0.14;
                ctx.beginPath();
                ctx.moveTo(p.x, p.y);
                ctx.lineTo(q.x, q.y);
                ctx.strokeStyle = `rgba(220, 38, 38, ${lineAlpha})`;
                ctx.lineWidth = 0.7;
                ctx.stroke();
              }
            }
          }
        }
      }
      rafId = requestAnimationFrame(draw);
    };

    rafId = requestAnimationFrame(draw);
    window.addEventListener('resize', resize, { passive: true });
    return () => {
      cancelAnimationFrame(rafId);
      observer.disconnect();
      window.removeEventListener('resize', resize);
    };
  }, [density, isMobile, reduced]);

  if (reduced) return null;

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className={`pointer-events-none absolute inset-0 h-full w-full ${className}`}
    />
  );
};
