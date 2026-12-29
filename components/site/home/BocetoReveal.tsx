'use client';

/**
 * BocetoReveal
 * Comparador interactivo "boceto vs. realidad": el boceto a lápiz cubre la izquierda
 * y la foto terminada queda a la derecha. Se arrastra con mouse o dedo; el input
 * range (oculto) permite moverlo con el teclado y lo anuncia a lectores de pantalla.
 */

import { useRef, useState, type PointerEvent } from 'react';
import styles from './BocetoReveal.module.css';

const MIN = 4;
const MAX = 96;

function clamp(value: number): number {
  return Math.min(MAX, Math.max(MIN, value));
}

export function BocetoReveal() {
  const [pos, setPos] = useState(50);
  const frameRef = useRef<HTMLDivElement>(null);

  const updateFromClientX = (clientX: number) => {
    const rect = frameRef.current?.getBoundingClientRect();
    if (!rect || rect.width === 0) return;
    setPos(clamp(((clientX - rect.left) / rect.width) * 100));
  };

  const handlePointerDown = (event: PointerEvent<HTMLDivElement>) => {
    if (event.pointerType === 'mouse' && event.button !== 0) return;
    event.currentTarget.setPointerCapture(event.pointerId);
    updateFromClientX(event.clientX);
  };

  const handlePointerMove = (event: PointerEvent<HTMLDivElement>) => {
    if (!event.currentTarget.hasPointerCapture(event.pointerId)) return;
    updateFromClientX(event.clientX);
  };

  const handlePointerEnd = (event: PointerEvent<HTMLDivElement>) => {
    if (event.currentTarget.hasPointerCapture(event.pointerId)) {
      event.currentTarget.releasePointerCapture(event.pointerId);
    }
  };

  return (
    <figure className={styles.wrap}>
      <div
        ref={frameRef}
        className={styles.frame}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerEnd}
        onPointerCancel={handlePointerEnd}
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/images/img3.jpeg"
          alt="Cocina integral terminada: muebles en azul petróleo, isla en mármol, listones en madera e iluminación cálida"
          className={styles.image}
          draggable={false}
          loading="lazy"
        />

        <div className={styles.sketch} style={{ clipPath: `inset(0 ${100 - pos}% 0 0)` }}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/images/boceto-cocina.jpg"
            alt=""
            aria-hidden="true"
            className={styles.image}
            draggable={false}
            loading="lazy"
          />
        </div>

        <span className={`${styles.tag} ${styles.tagSketch}`}>Boceto</span>
        <span className={`${styles.tag} ${styles.tagReal}`}>Realidad</span>

        <div className={styles.divider} style={{ left: `${pos}%` }} aria-hidden="true">
          <span className={styles.knob}>
            <svg width="22" height="12" viewBox="0 0 22 12" fill="none" aria-hidden="true">
              <path
                d="M7 1L2 6l5 5M15 1l5 5-5 5"
                stroke="currentColor"
                strokeWidth="1.7"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </span>
        </div>

        <input
          type="range"
          min={MIN}
          max={MAX}
          step={0.5}
          value={pos}
          onChange={(event) => setPos(Number(event.target.value))}
          className={styles.range}
          aria-label="Comparar el boceto con la cocina terminada"
          aria-valuetext={`${Math.round(pos)}% boceto, ${Math.round(100 - pos)}% realidad`}
        />
      </div>

      <figcaption className={styles.caption}>
        <span className={styles.captionDot} aria-hidden="true" />
        Cocina integral con isla en azul petróleo · Bogotá
        <span className={styles.captionHint}>Arrastra para comparar</span>
      </figcaption>
    </figure>
  );
}
