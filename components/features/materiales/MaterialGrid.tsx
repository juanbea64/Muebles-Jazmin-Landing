/**
 * MaterialGrid
 * Feature component: materials gallery (triplex, MDF, herrajes, etc.)
 */

import styles from './MaterialGrid.module.css';
import type { Material } from '@/lib/types';

interface MaterialGridProps {
  materiales: Material[];
}

export function MaterialGrid({ materiales }: MaterialGridProps) {
  return (
    <div className={styles.grid}>
      {materiales.map((material) => (
        <div key={material.id} className={styles.item}>
          <div className={styles.iconWrapper}>
            <img src={material.icon} alt={material.name} loading="lazy" />
          </div>
          <p className={styles.name}>{material.name}</p>
          {material.description && (
            <p className={styles.description}>{material.description}</p>
          )}
        </div>
      ))}
    </div>
  );
}
