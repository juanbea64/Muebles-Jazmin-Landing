'use client';

/**
 * FeaturedProjects
 * Selección dinámica de proyectos publicados en Supabase (máx. 6).
 * Si aún no hay publicados o falla la conexión, muestra los trabajos de muestra del taller.
 */

import { useState } from 'react';
import Link from 'next/link';
import { useProyectos } from '@/hooks/use-proyectos';
import { SAMPLE_PROJECTS } from '@/lib/sample-projects';
import { ProyectoGrid } from '@/components/features/portafolio/ProyectoGrid';
import { ProyectoModal } from '@/components/features/portafolio/ProyectoModal';
import { Reveal } from '@/components/site/Reveal';
import type { Proyecto } from '@/lib/types';
import styles from './FeaturedProjects.module.css';

export function FeaturedProjects() {
  const { data, loading, error } = useProyectos({ pageSize: 6, soloPublicados: true });
  const [selected, setSelected] = useState<Proyecto | null>(null);

  const usingFallback = !loading && (Boolean(error) || data.length === 0);
  const proyectos = usingFallback ? SAMPLE_PROJECTS.slice(0, 6) : data;

  return (
    <section className={styles.section} aria-labelledby="featured-title">
      <div className="container">
        <div className={styles.head}>
          <Reveal>
            <p className="eyebrow">Portafolio</p>
            <h2 id="featured-title" className={styles.title}>
              Trabajos recientes del <em>taller</em>.
            </h2>
          </Reveal>
          <Reveal delay={0.1} className={styles.headSide}>
            <p className={styles.headText}>
              Cocinas, closets, muros de TV y muebles fijos fabricados e instalados por
              nuestro equipo. Toca cualquier proyecto para ver más fotos y detalles.
            </p>
            <Link href="/portafolio" className={styles.allLink}>
              Ver todos los proyectos <span aria-hidden="true">→</span>
            </Link>
          </Reveal>
        </div>

        {loading ? (
          <div className={styles.skeletonGrid} aria-hidden="true">
            {Array.from({ length: 3 }).map((_, i) => (
              <div key={i} className={styles.skeleton} />
            ))}
          </div>
        ) : (
          <ProyectoGrid proyectos={proyectos} onOpen={setSelected} />
        )}

        {usingFallback && error && (
          <p className={styles.note}>
            No fue posible cargar el portafolio en línea en este momento; te mostramos una
            selección de trabajos del taller.
          </p>
        )}
      </div>

      <ProyectoModal proyecto={selected} onClose={() => setSelected(null)} />
    </section>
  );
}
