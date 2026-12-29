'use client';

import { useRef, useState, type PointerEvent } from 'react';
import Link from 'next/link';
import styles from './TransformationGallery.module.css';

type ProjectPair = {
  title: string;
  sketch: string;
  result: string;
  position?: string;
};

const PROJECTS: ProjectPair[] = [
  {
    title: 'Centro de entretenimiento',
    sketch: '/images/centro-boceto.jpg',
    result: '/images/centro-realidad.jpg',
    position: '50% 35%',
  },
  {
    title: 'Escritorio a medida',
    sketch: '/images/escritorio-boceto.jpg',
    result: '/images/escritorio-realidad.jpg',
  },
  {
    title: 'Bar–licorera',
    sketch: '/images/licorera-boceto.jpg',
    result: '/images/licorera-realidad.jpg',
  },
];

const MIN = 4;
const MAX = 96;

function ProjectCard({ project }: { project: ProjectPair }) {
  const [position, setPosition] = useState(50);
  const frameRef = useRef<HTMLDivElement>(null);

  const setFromPointer = (clientX: number) => {
    const rect = frameRef.current?.getBoundingClientRect();
    if (!rect || !rect.width) return;
    setPosition(Math.max(MIN, Math.min(MAX, ((clientX - rect.left) / rect.width) * 100)));
  };

  const onPointerDown = (event: PointerEvent<HTMLDivElement>) => {
    if (event.pointerType === 'mouse' && event.button !== 0) return;
    event.currentTarget.setPointerCapture(event.pointerId);
    setFromPointer(event.clientX);
  };

  const onPointerMove = (event: PointerEvent<HTMLDivElement>) => {
    if (event.currentTarget.hasPointerCapture(event.pointerId)) setFromPointer(event.clientX);
  };

  const onPointerEnd = (event: PointerEvent<HTMLDivElement>) => {
    if (event.currentTarget.hasPointerCapture(event.pointerId)) {
      event.currentTarget.releasePointerCapture(event.pointerId);
    }
  };

  return (
    <article className={styles.card}>
      <div
        ref={frameRef}
        className={styles.visual}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={onPointerEnd}
        onPointerCancel={onPointerEnd}
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={project.result}
          alt={`${project.title}, mueble terminado`}
          className={styles.photo}
          style={{ objectPosition: project.position ?? '50% 50%' }}
          draggable={false}
          loading="lazy"
        />
        <div className={styles.sketchLayer} style={{ clipPath: `inset(0 ${100 - position}% 0 0)` }}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={project.sketch}
            alt=""
            aria-hidden="true"
            className={styles.photo}
            draggable={false}
            loading="lazy"
          />
        </div>

        <span className={`${styles.pill} ${styles.sketchPill}`}>Boceto</span>
        <span className={`${styles.pill} ${styles.resultPill}`}>Realidad</span>

        <span className={styles.divider} style={{ left: `${position}%` }} aria-hidden="true">
          <span className={styles.handle}>
            <svg viewBox="0 0 22 12" aria-hidden="true">
              <path d="M7 1 2 6l5 5M15 1l5 5-5 5" />
            </svg>
          </span>
        </span>

        <input
          type="range"
          min={MIN}
          max={MAX}
          step="1"
          value={position}
          onChange={(event) => setPosition(Number(event.currentTarget.value))}
          className={styles.range}
          aria-label={`Comparar el boceto y el resultado: ${project.title}`}
          aria-valuetext={`${Math.round(position)}% boceto, ${Math.round(100 - position)}% realidad`}
        />

        <div className={styles.cardCaption}>
          <h3>{project.title}</h3>
          <Link href="/portafolio">Ver detalle <span aria-hidden="true">+</span></Link>
        </div>
      </div>
    </article>
  );
}

export function TransformationGallery() {
  const trackRef = useRef<HTMLDivElement>(null);

  const move = (direction: -1 | 1) => {
    const track = trackRef.current;
    if (!track) return;
    const card = track.querySelector<HTMLElement>(`[data-gallery-card="true"]`);
    const distance = card ? card.offsetWidth + 18 : track.clientWidth;
    track.scrollBy({ left: direction * distance, behavior: 'smooth' });
  };

  return (
    <div className={styles.gallery}>
      <button
        type="button"
        className={`${styles.arrow} ${styles.previous}`}
        onClick={() => move(-1)}
        aria-label="Ver proyectos anteriores"
      >
        ‹
      </button>
      <div className={styles.track} ref={trackRef} aria-label="Proyectos del boceto a la realidad">
        {PROJECTS.map((project) => (
          <div className={styles.slide} data-gallery-card="true" key={project.title}>
            <ProjectCard project={project} />
          </div>
        ))}
      </div>
      <button
        type="button"
        className={`${styles.arrow} ${styles.next}`}
        onClick={() => move(1)}
        aria-label="Ver siguientes proyectos"
      >
        ›
      </button>
    </div>
  );
}
