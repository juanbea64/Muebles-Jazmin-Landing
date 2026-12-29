'use client';

/**
 * HeroHome · Taller Abierto
 * Primera impresión editorial: titular en Fraunces, collage de fotos reales del taller
 * y entrada animada con GSAP (respeta prefers-reduced-motion).
 */

import { useEffect, useRef, useState, type FocusEvent } from 'react';
import Link from 'next/link';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { WHATSAPP_DEFAULT_MESSAGE } from '@/lib/constants';
import { generateWhatsAppURL } from '@/lib/whatsapp';
import styles from './HeroHome.module.css';

const HEADLINES = [
  ['Muebles que', 'se miden', 'a tu vida.'],
  ['Diseñamos para', 'tu espacio.', 'Fabricamos para ti.'],
  ['Tu idea,', 'hecha mueble', 'a tu medida.'],
  ['Cada espacio', 'merece un mueble', 'propio.'],
  ['Del primer trazo', 'al mueble que', 'imaginaste.'],
] as const;

export function HeroHome() {
  const rootRef = useRef<HTMLElement>(null);
  const rotationPausedRef = useRef(false);
  const [headlineIndex, setHeadlineIndex] = useState(0);
  const [headlineVisible, setHeadlineVisible] = useState(true);

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      return;
    }

    gsap.registerPlugin(ScrollTrigger);

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });

      tl.from('[data-hero="fade"]', {
        y: 22,
        opacity: 0,
        duration: 0.85,
        stagger: 0.1,
      }, 0.1)
        .from('[data-hero="line"]', {
          yPercent: 112,
          duration: 1.05,
          stagger: 0.09,
        }, 0.2)
        .fromTo(
          '[data-hero="image"]',
          { clipPath: 'inset(100% 0% 0% 0%)' },
          { clipPath: 'inset(0% 0% 0% 0%)', duration: 1.25 },
          0.3
        )
        .from('[data-hero="card"]', {
          y: 28,
          opacity: 0,
          duration: 0.85,
          stagger: 0.12,
        }, 0.75);

      gsap.to('[data-hero="image"]', {
        y: -28,
        scale: 0.94,
        opacity: 0.78,
        ease: 'none',
        scrollTrigger: {
          trigger: root,
          start: 'top top',
          end: 'bottom 12%',
          scrub: 0.65,
        },
      });

      gsap.to('#hero-title', {
        y: -34,
        opacity: 0,
        ease: 'none',
        scrollTrigger: {
          trigger: root,
          start: 'top top',
          end: 'bottom 12%',
          scrub: 0.65,
        },
      });

      gsap.to('[data-hero="copy"]', {
        y: -24,
        opacity: 0,
        ease: 'none',
        scrollTrigger: {
          trigger: root,
          start: 'top top',
          end: 'bottom 12%',
          scrub: 0.65,
        },
      });

      gsap.to('.visual', {
        y: -18,
        scale: 0.97,
        opacity: 0.76,
        ease: 'none',
        scrollTrigger: {
          trigger: root,
          start: 'top top',
          end: 'bottom 12%',
          scrub: 0.65,
        },
      });
    }, root);

    return () => ctx.revert();
  }, []);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    let swapTimer: number | undefined;
    let revealFrame: number | undefined;
    const interval = window.setInterval(() => {
      if (rotationPausedRef.current || document.hidden) return;

      setHeadlineVisible(false);
      swapTimer = window.setTimeout(() => {
        setHeadlineIndex((current) => (current + 1) % HEADLINES.length);
        revealFrame = window.requestAnimationFrame(() => setHeadlineVisible(true));
      }, 240);
    }, 5600);

    return () => {
      window.clearInterval(interval);
      if (swapTimer !== undefined) window.clearTimeout(swapTimer);
      if (revealFrame !== undefined) window.cancelAnimationFrame(revealFrame);
    };
  }, []);

  const handleBlurCapture = (event: FocusEvent<HTMLElement>) => {
    if (!event.currentTarget.contains(event.relatedTarget as Node | null)) {
      rotationPausedRef.current = false;
    }
  };

  const waUrl = generateWhatsAppURL(WHATSAPP_DEFAULT_MESSAGE);

  return (
    <section
      className={styles.hero}
      ref={rootRef}
      aria-labelledby="hero-title"
      onPointerEnter={() => {
        rotationPausedRef.current = true;
      }}
      onPointerLeave={() => {
        rotationPausedRef.current = false;
      }}
      onFocusCapture={() => {
        rotationPausedRef.current = true;
      }}
      onBlurCapture={handleBlurCapture}
    >
      <div className={`container ${styles.inner}`}>
        <div className={styles.copy}>
          <p className={`eyebrow ${styles.eyebrow}`} data-hero="fade">
            Taller abierto · Bogotá, Colombia
          </p>

          <h1
            id="hero-title"
            className={`${styles.title} ${headlineVisible ? '' : styles.titleChanging}`}
          >
            {HEADLINES[headlineIndex].map((line, index) => (
              <span
                className={`${styles.line} ${index === 2 ? styles.lineAccent : ''}`}
                key={`${headlineIndex}-${index}`}
              >
                <span data-hero="line">
                  {index === 2 ? <em>{line}</em> : line}
                </span>
              </span>
            ))}
          </h1>

          <p className={styles.lead} data-hero="fade">
            Diseñamos y fabricamos cocinas integrales, closets, muros de TV, comedores y
            camas a la medida de tu espacio. Más de 20 años de oficio en Bogotá, con envíos
            a toda Colombia.
          </p>

          <div className={styles.ctas} data-hero="fade">
            <Link href="/portafolio" className={styles.btnPrimary}>
              Ver proyectos <span aria-hidden="true">→</span>
            </Link>
            <a
              href={waUrl}
              target="_blank"
              rel="noopener noreferrer"
              className={styles.btnGhost}
            >
              Cotizar por WhatsApp <span aria-hidden="true">↗</span>
            </a>
          </div>

          <dl className={styles.facts} data-hero="fade">
            <div>
              <dt>+20</dt>
              <dd>años de oficio</dd>
            </div>
            <div>
              <dt>+500</dt>
              <dd>proyectos entregados</dd>
            </div>
            <div>
              <dt>100%</dt>
              <dd>garantía en cada trabajo</dd>
            </div>
          </dl>
        </div>

        <div className={styles.visual}>
          <figure className={styles.mainFigure} data-hero="image">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/images/bg.webp"
              alt="Cocina integral a medida con isla en azul petróleo y muro de TV con iluminación cálida"
              className={styles.mainImage}
              fetchPriority="high"
            />
            <figcaption className={styles.caption}>
              <span className={styles.captionIndex}>01</span>
              Cocina integral con isla · Bogotá
            </figcaption>
          </figure>

          <figure className={styles.secondFigure} data-hero="card">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/images/img4.jpeg"
              alt="Closet empotrado con puertas corredizas en acabado madera"
              className={styles.secondImage}
            />
          </figure>

          <div className={styles.badge} data-hero="card" aria-hidden="true">
            <span>Diseño</span>
            <span>Fabricación</span>
            <span>Instalación</span>
          </div>
        </div>
      </div>
    </section>
  );
}
