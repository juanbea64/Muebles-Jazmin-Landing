'use client';

/**
 * HeroPanoramico
 * Una sola imagen panorámica con puntos interactivos. Cada punto abre un detalle
 * breve y permite ir a la ficha del proyecto con su galería real.
 */

import { useEffect, useRef, useState, type CSSProperties } from 'react';
import Link from 'next/link';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import styles from './HeroPanoramico.module.css';

type Hotspot = {
  id: string;
  title: string;
  description: string;
  project?: string;
  x: string;
  y: string;
};

const HOTSPOTS: Hotspot[] = [
  {
    id: 'ambient-light',
    title: 'Iluminación integrada',
    description: 'La luz cálida resalta los paneles y repisas del mueble de sala.',
    project: 'muro-de-tv-con-chimenea-y-repisas-iluminadas',
    x: '16.6%',
    y: '5.8%',
  },
  {
    id: 'study-shelves',
    title: 'Estudio y repisas',
    description: 'Un espacio de trabajo empotrado con superficie amplia y almacenamiento a medida.',
    project: 'zona-de-estudio-y-trabajo-empotrada',
    x: '8%',
    y: '22.1%',
  },
  {
    id: 'tv-wall',
    title: 'Muro de TV',
    description: 'Panel decorativo, iluminación y nichos que organizan la zona de entretenimiento.',
    project: 'muro-de-tv-con-chimenea-y-repisas-iluminadas',
    x: '19.8%',
    y: '37.1%',
  },
  {
    id: 'display-shelves',
    title: 'Repisas iluminadas',
    description: 'Nichos diseñados para exhibir objetos y sumar luz ambiental a la sala.',
    project: 'muro-de-tv-con-chimenea-y-repisas-iluminadas',
    x: '41.3%',
    y: '32.2%',
  },
  {
    id: 'media-console',
    title: 'Consola y mueble bajo',
    description: 'Almacenamiento limpio y funcional integrado con el panel de televisión.',
    project: 'panel-de-tv-en-madera-y-consola-flotante',
    x: '36.9%',
    y: '52.7%',
  },
  {
    id: 'work-desk',
    title: 'Escritorio a medida',
    description: 'Una superficie de trabajo integrada al mobiliario y pensada para aprovechar el espacio.',
    project: 'zona-de-estudio-y-trabajo-empotrada',
    x: '4.6%',
    y: '54%',
  },
  {
    id: 'living-area',
    title: 'Muebles para la sala',
    description: 'Cada elemento se puede ajustar a las medidas, materiales y necesidades de tu hogar.',
    x: '63.7%',
    y: '37.1%',
  },
  {
    id: 'kitchen-cabinets',
    title: 'Cocina integral',
    description: 'Gabinetes, distribución y acabados pensados para el uso diario de tu cocina.',
    project: 'cocina-integral-con-isla-en-azul-petroleo',
    x: '84.7%',
    y: '33.5%',
  },
  {
    id: 'kitchen-island',
    title: 'Isla de cocina',
    description: 'Una isla funcional que reúne superficie de trabajo y almacenamiento.',
    project: 'cocina-integral-con-isla-en-azul-petroleo',
    x: '76.6%',
    y: '54.3%',
  },
  {
    id: 'dining',
    title: 'Comedor a medida',
    description: 'Diseñamos soluciones para que el comedor se integre con el resto del espacio.',
    x: '51.5%',
    y: '79%',
  },
];

export function HeroPanoramico() {
  const rootRef = useRef<HTMLElement>(null);
  const panoramaRef = useRef<HTMLDivElement>(null);
  const imageRef = useRef<HTMLImageElement>(null);
  const [activeHotspot, setActiveHotspot] = useState<Hotspot | null>(null);

  useEffect(() => {
    const root = rootRef.current;
    if (!root || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    gsap.registerPlugin(ScrollTrigger);
    const context = gsap.context(() => {
      gsap.fromTo(
        '.intro',
        { autoAlpha: 0, y: 24 },
        {
          autoAlpha: 1,
          y: 0,
          duration: 0.8,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: root,
            start: 'top 78%',
            toggleActions: 'play none none reverse',
          },
        }
      );

      if (panoramaRef.current && imageRef.current) {
        gsap.fromTo(
          imageRef.current,
          { clipPath: 'inset(5% 13% 5% 13%)', scale: 1.045 },
          {
            clipPath: 'inset(0% 0% 0% 0%)',
            scale: 1,
            ease: 'none',
            scrollTrigger: {
              trigger: panoramaRef.current,
              start: 'top 92%',
              end: 'top 28%',
              scrub: 0.65,
            },
          }
        );

        gsap.fromTo(
          '[data-panorama-hotspot]',
          { autoAlpha: 0, scale: 0.55 },
          {
            autoAlpha: 1,
            scale: 1,
            stagger: 0.055,
            duration: 0.45,
            ease: 'back.out(1.7)',
            scrollTrigger: {
              trigger: panoramaRef.current,
              start: 'top 62%',
              toggleActions: 'play none none reverse',
            },
          }
        );
      }
    }, root);

    return () => context.revert();
  }, []);

  return (
    <section
      ref={rootRef}
      className={styles.hero}
      aria-labelledby="hero-panoramico-title"
    >
      <div className={`container ${styles.intro}`}>
        <p className="eyebrow">Muebles Jazmín · Bogotá</p>
        <h1 id="hero-panoramico-title" className={styles.title}>
          Un espacio, <em>hecho a tu medida.</em>
        </h1>
        <p className={styles.lead}>
          Explora el panorama. Selecciona un punto para conocer el mueble y ver proyectos relacionados.
        </p>
      </div>

      <div ref={panoramaRef} className={styles.panorama}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          ref={imageRef}
          src="/images/hero-panorama-jazmin.jpg"
          alt="Panorama de un hogar con estudio, muebles de sala, comedor y cocina integral."
          className={styles.image}
          fetchPriority="high"
        />

        {HOTSPOTS.map((hotspot) => {
          const isActive = activeHotspot?.id === hotspot.id;
          return (
            <button
              key={hotspot.id}
              type="button"
              data-panorama-hotspot
              className={`${styles.hotspot} ${isActive ? styles.hotspotActive : ''}`}
              style={{ left: hotspot.x, top: hotspot.y }}
              onClick={() => setActiveHotspot(isActive ? null : hotspot)}
              aria-label={`Ver detalle: ${hotspot.title}`}
              aria-expanded={isActive}
              aria-controls="panorama-project-detail"
            >
              <span className={styles.dot} aria-hidden="true" />
            </button>
          );
        })}

        {activeHotspot && (
          <aside
            id="panorama-project-detail"
            className={`${styles.detail} ${
              Number.parseFloat(activeHotspot.x) > 50 ? styles.detailLeft : styles.detailRight
            } ${
              Number.parseFloat(activeHotspot.y) < 18
                ? styles.detailBelow
                : Number.parseFloat(activeHotspot.y) > 78
                  ? styles.detailAbove
                  : ''
            }`}
            style={{
              left: activeHotspot.x,
              top: activeHotspot.y,
              '--spot-x': activeHotspot.x,
            } as CSSProperties}
            aria-live="polite"
            aria-label={`Detalle: ${activeHotspot.title}`}
          >
            <div className={styles.detailCopy}>
              <span className={styles.detailEyebrow}>Muebles Jazmín · Proyecto a medida</span>
              <h2>{activeHotspot.title}</h2>
              <p>{activeHotspot.description}</p>
            </div>
            {activeHotspot.project ? (
              <Link
                href={`/portafolio?proyecto=${encodeURIComponent(activeHotspot.project)}`}
                className={styles.detailLink}
              >
                Ver fotos del proyecto <span aria-hidden="true">↗</span>
              </Link>
            ) : (
              <Link href="/portafolio" className={styles.detailLink}>
                Explorar el portafolio <span aria-hidden="true">↗</span>
              </Link>
            )}
            <button
              type="button"
              className={styles.close}
              onClick={() => setActiveHotspot(null)}
              aria-label="Cerrar detalle"
            >
              ×
            </button>
          </aside>
        )}

        {!activeHotspot && (
          <span className={styles.interactionHint}>
            <span className={styles.hintIcon} aria-hidden="true">＋</span>
            Selecciona un punto para explorar
          </span>
        )}
      </div>
    </section>
  );
}
