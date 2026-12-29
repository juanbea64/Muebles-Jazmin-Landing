'use client';

/**
 * Hook for GSAP scroll animations
 * Triggers animations when elements enter the viewport
 * Respects prefers-reduced-motion
 */

import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export function useScrollAnimation({
  variant = 'fadeUp',
  delay = 0,
  duration = 0.8,
  once = true,
}: {
  variant?: 'fadeUp' | 'fadeIn' | 'fadeLeft' | 'fadeRight';
  delay?: number;
  duration?: number;
  once?: boolean;
} = {}) {
  const ref = useRef<HTMLElement | null>(null);

  useEffect(() => {
    if (typeof window === 'undefined') return;

    // Respect prefers-reduced-motion
    const media = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (media.matches) {
      if (ref.current) {
        ref.current.style.opacity = '1';
        ref.current.style.transform = 'none';
      }
      return;
    }

    const element = ref.current;
    if (!element) return;

    const fromProps: Record<string, any> = {
      opacity: 0,
      delay,
      duration,
      scrollTrigger: {
        trigger: element,
        start: 'top 85%',
        toggleActions: once ? 'play none none none' : 'play none reverse none',
      },
    };

    switch (variant) {
      case 'fadeUp':
        fromProps.y = 40;
        break;
      case 'fadeIn':
        break;
      case 'fadeLeft':
        fromProps.x = -40;
        break;
      case 'fadeRight':
        fromProps.x = 40;
        break;
    }

    const animation = gsap.from(element, fromProps);

    return () => {
      animation.kill();
      ScrollTrigger.getAll().forEach((t) => t.kill());
    };
  }, [ref, variant, delay, duration, once]);

  return { ref };
}
