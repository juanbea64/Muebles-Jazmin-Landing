'use client';

/**
 * Custom React hooks for shared functionality
 * Exports project, quote, auth, and animation hooks
 */

import { useEffect, useState, useCallback } from 'react';

/**
 * Hook for managing carousel state
 * Handles slide navigation and auto-play functionality
 */
export function useCarousel(totalSlides: number, autoPlayDelay = 5000) {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  // Reset to first slide when totalSlides changes (e.g., different project opened)
  useEffect(() => {
    setCurrentSlide(0);
  }, [totalSlides]);

  const goToSlide = useCallback((index: number) => {
    if (totalSlides <= 0) return;
    
    if (index < 0) {
      setCurrentSlide(totalSlides - 1);
    } else if (index >= totalSlides) {
      setCurrentSlide(0);
    } else {
      setCurrentSlide(index);
    }
  }, [totalSlides]);

  const nextSlide = useCallback(() => {
    setCurrentSlide(prev => (prev + 1) % totalSlides);
  }, [totalSlides]);

  const prevSlide = useCallback(() => {
    setCurrentSlide(prev => (prev - 1 + totalSlides) % totalSlides);
  }, [totalSlides]);

  // Auto-play effect (only if delay > 0)
  useEffect(() => {
    if (isPaused || totalSlides <= 1 || autoPlayDelay <= 0) return;

    const interval = setInterval(nextSlide, autoPlayDelay);
    return () => clearInterval(interval);
  }, [isPaused, nextSlide, autoPlayDelay, totalSlides]);

  return {
    currentSlide,
    goToSlide,
    nextSlide,
    prevSlide,
    setIsPaused,
  };
}

/**
 * Hook for detecting scroll position and direction
 * Useful for header animations and scroll-based effects
 */
export function useScrollPosition() {
  const [scrollPosition, setScrollPosition] = useState(0);
  const [scrollDirection, setScrollDirection] = useState<'up' | 'down'>('up');

  useEffect(() => {
    let lastScroll = 0;

    const handleScroll = () => {
      const currentScroll = window.pageYOffset;
      setScrollPosition(currentScroll);
      
      if (currentScroll > lastScroll) {
        setScrollDirection('down');
      } else if (currentScroll < lastScroll) {
        setScrollDirection('up');
      }
      
      lastScroll = currentScroll;
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return { scrollPosition, scrollDirection };
}

/**
 * Hook for managing mobile menu state
 */
export function useMobileMenu() {
  const [isOpen, setIsOpen] = useState(false);

  const openMenu = useCallback(() => {
    setIsOpen(true);
    document.body.style.overflow = 'hidden';
  }, []);

  const closeMenu = useCallback(() => {
    setIsOpen(false);
    document.body.style.overflow = '';
  }, []);

  const toggleMenu = useCallback(() => {
    if (isOpen) {
      closeMenu();
    } else {
      openMenu();
    }
  }, [isOpen, openMenu, closeMenu]);

  return { isOpen, openMenu, closeMenu, toggleMenu };
}

/**
 * Hook for Intersection Observer
 * Useful for scroll animations and lazy loading
 */
export function useIntersectionObserver(
  options: IntersectionObserverInit = {}
) {
  const [ref, setRef] = useState<HTMLElement | null>(null);
  const [isIntersecting, setIsIntersecting] = useState(false);

  useEffect(() => {
    if (!ref) return;

    const observer = new IntersectionObserver(([entry]) => {
      setIsIntersecting(entry.isIntersecting);
    }, options);

    observer.observe(ref);
    return () => observer.disconnect();
  }, [ref, options]);

  return { ref: setRef, isIntersecting };
}

/* Re-exports from dedicated hook modules */
export {
  useProyectos,
  useProyecto,
  useCreateProyecto,
  useUpdateProyecto,
  useDeleteProyecto,
} from './use-proyectos';

export {
  useCotizaciones,
  useCotizacion,
  useCreateCotizacion,
  useUpdateCotizacionEstado,
  useDeleteCotizacion,
} from './use-cotizaciones';

export { useAuth } from './use-auth';
export { useScrollAnimation } from './use-scroll-animation';
