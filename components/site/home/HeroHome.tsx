'use client';

/**
 * HeroHome · Taller Abierto
 * Primera impresión editorial: titular en Fraunces, collage de fotos reales del taller
 * y entrada animada con GSAP (respeta prefers-reduced-motion).
 */

import { useEffect, useRef } from 'react';
import Link from 'next/link';
import { gsap } from 'gsap';
import { WHATSAPP_DEFAULT_MESSAGE } from '@/lib/constants';
import { generateWhatsAppURL } from '@/lib/whatsapp';
import styles from './HeroHome.module.css';

export function HeroHome() {
  const rootRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      return;
    }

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
    }, root);

    return () => ctx.revert();
  }, []);

  const waUrl = generateWhatsAppURL(WHATSAPP_DEFAULT_MESSAGE);

  return (
    <section className={styles.hero} ref={rootRef} aria-labelledby="hero-title">
      <div className={`container ${styles.inner}`}>
        <div className={styles.copy}>
          <p className={`eyebrow ${styles.eyebrow}`} data-hero="fade">
            Taller abierto · Bogotá, Colombia
          </p>

          <h1 id="hero-title" className={styles.title}>
            <span className={styles.line}>
              <span data-hero="line">Muebles que</span>
            </span>
            <span className={styles.line}>
              <span data-hero="line">se miden</span>
            </span>
            <span className={`${styles.line} ${styles.lineAccent}`}>
              <span data-hero="line">
                <em>a tu vida.</em>
              </span>
            </span>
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
              src="/images/img7.jpeg"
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
