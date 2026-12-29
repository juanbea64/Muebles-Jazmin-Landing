'use client';

/**
 * ProyectoModal
 * Detalle de proyecto en modal: galería de imágenes, bocetos, descripción y CTA de WhatsApp.
 * Se usa modal en lugar de ruta dinámica para mantener compatibilidad con export estático
 * y proyectos creados después del build.
 */

import { useCallback, useEffect, useState } from 'react';
import type { Proyecto } from '@/lib/types';
import { generateWhatsAppURL } from '@/lib/whatsapp';
import styles from './ProyectoModal.module.css';

interface ProyectoModalProps {
  proyecto: Proyecto | null;
  onClose: () => void;
}

export function ProyectoModal({ proyecto, onClose }: ProyectoModalProps) {
  const [current, setCurrent] = useState(0);
  const [showSketches, setShowSketches] = useState(false);

  const gallery = proyecto
    ? showSketches && proyecto.sketches.length > 0
      ? proyecto.sketches
      : proyecto.images
    : [];

  useEffect(() => {
    setCurrent(0);
    setShowSketches(false);
  }, [proyecto?.id]);

  useEffect(() => {
    if (!proyecto) return;

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowRight') {
        setCurrent((c) => (gallery.length ? (c + 1) % gallery.length : 0));
      }
      if (e.key === 'ArrowLeft') {
        setCurrent((c) => (gallery.length ? (c - 1 + gallery.length) % gallery.length : 0));
      }
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [proyecto, gallery.length, onClose]);

  const goNext = useCallback(() => {
    setCurrent((c) => (gallery.length ? (c + 1) % gallery.length : 0));
  }, [gallery.length]);

  const goPrev = useCallback(() => {
    setCurrent((c) => (gallery.length ? (c - 1 + gallery.length) % gallery.length : 0));
  }, [gallery.length]);

  if (!proyecto) return null;

  const activeImage = gallery[current] ?? proyecto.images[0];
  const waMessage = `Hola, me interesa un mueble como "${proyecto.title}" (${proyecto.category}). ¿Me ayudan con una cotización?`;
  const waUrl = generateWhatsAppURL(waMessage);

  return (
    <div
      className={styles.overlay}
      role="dialog"
      aria-modal="true"
      aria-label={`Detalle del proyecto ${proyecto.title}`}
      onClick={onClose}
    >
      <div className={styles.dialog} onClick={(e) => e.stopPropagation()}>
        <button type="button" className={styles.close} onClick={onClose} aria-label="Cerrar detalle">
          ✕
        </button>

        <div className={styles.gallery}>
          {activeImage ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img src={activeImage} alt={proyecto.title} className={styles.mainImage} />
          ) : (
            <div className={styles.noImage}>Sin imagen</div>
          )}

          {gallery.length > 1 && (
            <>
              <button
                type="button"
                className={`${styles.navBtn} ${styles.prev}`}
                onClick={goPrev}
                aria-label="Imagen anterior"
              >
                ←
              </button>
              <button
                type="button"
                className={`${styles.navBtn} ${styles.next}`}
                onClick={goNext}
                aria-label="Imagen siguiente"
              >
                →
              </button>
            </>
          )}

          <span className={styles.counter}>
            {gallery.length > 0 ? `${current + 1} / ${gallery.length}` : '0 / 0'}
          </span>

          {gallery.length > 1 && (
            <div className={styles.thumbs}>
              {gallery.map((img, i) => (
                <button
                  key={`${img}-${i}`}
                  type="button"
                  className={`${styles.thumb} ${i === current ? styles.thumbActive : ''}`}
                  onClick={() => setCurrent(i)}
                  aria-label={`Ver imagen ${i + 1}`}
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={img} alt="" />
                </button>
              ))}
            </div>
          )}
        </div>

        <div className={styles.info}>
          <div className={styles.tabs}>
            <button
              type="button"
              className={`${styles.tab} ${!showSketches ? styles.tabActive : ''}`}
              onClick={() => {
                setShowSketches(false);
                setCurrent(0);
              }}
            >
              Fotos ({proyecto.images.length})
            </button>
            {proyecto.sketches.length > 0 && (
              <button
                type="button"
                className={`${styles.tab} ${showSketches ? styles.tabActive : ''}`}
                onClick={() => {
                  setShowSketches(true);
                  setCurrent(0);
                }}
              >
                Bocetos ({proyecto.sketches.length})
              </button>
            )}
          </div>

          <span className={styles.category}>{proyecto.category}</span>
          <h2 className={styles.title}>{proyecto.title}</h2>
          <p className={styles.location}>{proyecto.location}</p>
          <p className={styles.description}>{proyecto.description}</p>

          <a
            href={waUrl}
            target="_blank"
            rel="noopener noreferrer"
            className={styles.cta}
          >
            Cotizar un mueble así por WhatsApp
          </a>
        </div>
      </div>
    </div>
  );
}
