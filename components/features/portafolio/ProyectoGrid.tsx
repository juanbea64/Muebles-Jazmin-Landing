/**
 * ProyectoGrid
 * Grilla responsive de proyectos (1 / 2 / 3 columnas).
 */

import styles from './ProyectoGrid.module.css';
import { ProyectoCard } from './ProyectoCard';
import type { Proyecto } from '@/lib/types';

interface ProyectoGridProps {
  proyectos: Proyecto[];
  onOpen: (proyecto: Proyecto) => void;
}

export function ProyectoGrid({ proyectos, onOpen }: ProyectoGridProps) {
  return (
    <div className={styles.grid}>
      {proyectos.map((proyecto, index) => (
        <ProyectoCard
          key={proyecto.id}
          proyecto={proyecto}
          index={index}
          priority={index < 3}
          onOpen={onOpen}
        />
      ))}
    </div>
  );
}
