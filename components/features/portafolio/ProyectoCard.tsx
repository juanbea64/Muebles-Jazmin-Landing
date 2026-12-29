/**
 * ProyectoCard
 * Tarjeta editorial de proyecto. Abre el detalle en modal (compatible con export estático).
 * Sin bordes redondeados genéricos: imagen a sangre, esquinas rectas y tipografía con carácter.
 */

import styles from './ProyectoCard.module.css';
import type { Proyecto } from '@/lib/types';

interface ProyectoCardProps {
  proyecto: Proyecto;
  onOpen: (proyecto: Proyecto) => void;
  index?: number;
  priority?: boolean;
}

export function ProyectoCard({ proyecto, onOpen, index, priority = false }: ProyectoCardProps) {
  const cover = proyecto.images[0];

  return (
    <article className={styles.item}>
      <button
        type="button"
        className={styles.card}
        onClick={() => onOpen(proyecto)}
        aria-label={`Ver detalle del proyecto ${proyecto.title}`}
      >
        <div className={styles.imageWrapper}>
          {cover ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={cover}
              alt={proyecto.title}
              loading={priority ? 'eager' : 'lazy'}
              className={styles.image}
            />
          ) : (
            <div className={styles.placeholder} aria-hidden="true">
              Sin imagen
            </div>
          )}
          {typeof index === 'number' && (
            <span className={styles.index}>{String(index + 1).padStart(2, '0')}</span>
          )}
          {proyecto.sketches.length > 0 && (
            <span className={styles.sketchFlag}>Incluye bocetos</span>
          )}
        </div>

        <div className={styles.content}>
          <span className={styles.category}>{proyecto.category}</span>
          <h3 className={styles.title}>{proyecto.title}</h3>
          <div className={styles.meta}>
            <span>{proyecto.location}</span>
            <span className={styles.arrow} aria-hidden="true">
              →
            </span>
          </div>
        </div>
      </button>
    </article>
  );
}
