import { useEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { MOTION_EASINGS } from './revealConfig';

gsap.registerPlugin(ScrollTrigger);

export function useGsapScrollEffects() {
  useEffect(() => {
    const mm = gsap.matchMedia();

    mm.add('(prefers-reduced-motion: no-preference)', () => {
      const ctx = gsap.context(() => {
        // 1. Hero multi-plane scrub parallax (PORTFOLIO backdrop, 3D ring, portrait)
        const heroEl = document.querySelector<HTMLElement>('#page-01');
        if (heroEl) {
          const backdrop = heroEl.querySelector('[data-gsap-hero-backdrop]');
          const ring = heroEl.querySelector('[data-gsap-hero-ring]');
          const portrait = heroEl.querySelector('[data-gsap-hero-portrait]');

          if (backdrop) {
            gsap.to(backdrop, {
              y: 85,
              ease: MOTION_EASINGS.gsapNone,
              scrollTrigger: {
                trigger: heroEl,
                start: 'top top',
                end: 'bottom top',
                scrub: 0.6,
              },
            });
          }

          if (ring) {
            gsap.to(ring, {
              y: 45,
              rotateZ: 28,
              ease: MOTION_EASINGS.gsapNone,
              scrollTrigger: {
                trigger: heroEl,
                start: 'top top',
                end: 'bottom top',
                scrub: 0.8,
              },
            });
          }

          if (portrait) {
            gsap.to(portrait, {
              y: 26,
              ease: MOTION_EASINGS.gsapNone,
              scrollTrigger: {
                trigger: heroEl,
                start: 'top top',
                end: 'bottom top',
                scrub: 0.5,
              },
            });
          }
        }

        // 2. Crimson laser header rules drawing across on scroll entry
        gsap.utils.toArray<HTMLElement>('[data-gsap-line-x]').forEach((el) => {
          gsap.fromTo(
            el,
            { scaleX: 0, opacity: 0 },
            {
              scaleX: 1,
              opacity: 1,
              duration: 0.95,
              ease: MOTION_EASINGS.gsapExpo,
              transformOrigin: 'left center',
              scrollTrigger: {
                trigger: el,
                start: 'top 92%',
                once: true,
              },
            },
          );
        });

        // 3. Page 17 vertical timeline spine scrub draw
        const spine = document.querySelector<HTMLElement>(
          '[data-gsap-timeline-spine]',
        );
        if (spine) {
          gsap.fromTo(
            spine,
            { scaleY: 0 },
            {
              scaleY: 1,
              ease: MOTION_EASINGS.gsapNone,
              transformOrigin: 'top center',
              scrollTrigger: {
                trigger: spine.parentElement || spine,
                start: 'top 78%',
                end: 'bottom 75%',
                scrub: 0.5,
              },
            },
          );
        }

        // 4. Subtle scroll-linked scale/depth settle on showcase mockups (desktop+)
        mm.add('(min-width: 768px)', () => {
          gsap.utils
            .toArray<HTMLElement>('[data-gsap-showcase]')
            .forEach((el) => {
              gsap.fromTo(
                el,
                { y: 18 },
                {
                  y: -10,
                  ease: MOTION_EASINGS.gsapNone,
                  scrollTrigger: {
                    trigger: el,
                    start: 'top bottom',
                    end: 'bottom top',
                    scrub: 0.7,
                  },
                },
              );
            });
        });
      });

      return () => ctx.revert();
    });

    return () => mm.revert();
  }, []);
}
