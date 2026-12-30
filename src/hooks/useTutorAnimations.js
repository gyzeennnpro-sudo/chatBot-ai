import { useEffect } from 'react';
import { gsap } from 'gsap';

/**
 * Orchestrates GSAP entrance, ambient AI orb motion, progress indicators,
 * and responsive panel transitions. Respects prefers-reduced-motion.
 */
export default function useTutorAnimations(scopeRef, dependencyKey) {
  useEffect(() => {
    const scope = scopeRef.current;
    if (!scope) return undefined;

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      return undefined;
    }

    const context = gsap.context(() => {
      const panels = scope.querySelectorAll('.phone-screen-card');
      if (panels.length) {
        gsap.fromTo(
          panels,
          { autoAlpha: 0, y: 10 },
          {
            autoAlpha: 1,
            y: 0,
            duration: 0.4,
            stagger: 0.06,
            ease: 'power2.out',
            clearProps: 'transform',
          },
        );
      }

      const cards = scope.querySelectorAll('.gsap-card-stagger');
      if (cards.length) {
        gsap.fromTo(
          cards,
          { autoAlpha: 0, y: 8 },
          {
            autoAlpha: 1,
            y: 0,
            duration: 0.35,
            stagger: 0.035,
            delay: 0.08,
            ease: 'power2.out',
            clearProps: 'transform',
          },
        );
      }

      const progressFills = scope.querySelectorAll('[data-gsap-progress]');
      progressFills.forEach((bar) => {
        gsap.fromTo(
          bar,
          { scaleX: 0 },
          {
            scaleX: 1,
            transformOrigin: 'left center',
            duration: 0.65,
            delay: 0.12,
            ease: 'power2.out',
            clearProps: 'transform',
          },
        );
      });

      const progressRings = scope.querySelectorAll('[data-gsap-ring]');
      progressRings.forEach((circle) => {
        const targetOffset = Number(circle.getAttribute('data-gsap-ring') || 0);
        const circumference = Number(circle.getAttribute('data-gsap-circumference') || 100);
        gsap.fromTo(
          circle,
          { strokeDashoffset: circumference },
          {
            strokeDashoffset: targetOffset,
            duration: 0.95,
            delay: 0.25,
            ease: 'power3.out',
            clearProps: 'strokeDashoffset',
          },
        );
      });

      const mascot = scope.querySelector('.goal-robot-float');
      if (mascot) {
        gsap.to(mascot, {
          y: -4,
          duration: 3.2,
          repeat: -1,
          yoyo: true,
          ease: 'sine.inOut',
        });
      }

      const orbs = scope.querySelectorAll('.ai-orb-core');
      orbs.forEach((orb) => {
        gsap.to(orb, {
          y: -6,
          scale: 1.03,
          duration: 2.8,
          repeat: -1,
          yoyo: true,
          ease: 'sine.inOut',
        });
      });

      const orbSwirls = scope.querySelectorAll('.ai-orb-swirl');
      orbSwirls.forEach((swirl) => {
        gsap.to(swirl, {
          rotation: 360,
          duration: 14,
          repeat: -1,
          ease: 'none',
        });
      });
    }, scope);

    return () => {
      context.revert();
    };
  }, [scopeRef, dependencyKey]);
}
