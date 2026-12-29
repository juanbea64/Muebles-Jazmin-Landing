'use client';

/**
 * Materials Section Component
 * Displays materials grid with icons
 * Client Component (uses animations)
 */

import Image from 'next/image';
import { motion } from 'framer-motion';
import type { Material } from '@/lib/types';
import { FadeIn, StaggerContainer, StaggerItem } from '@/components/animations';
import styles from './Materials.module.css';

interface MaterialsProps {
  materials: Material[];
  title?: string;
  showDescription?: boolean;
  variant?: 'dark' | 'light';
}

export function Materials({
  materials,
  title = 'Materiales de Fabricación',
  showDescription = false,
  variant = 'dark',
}: MaterialsProps) {
  const sectionClass = variant === 'light' 
    ? `${styles.materials} ${styles.materialsLight}` 
    : styles.materials;

  return (
    <section className={sectionClass}>
      {title && (
        <FadeIn>
          <h2 className={styles.title}>{title}</h2>
        </FadeIn>
      )}
      <StaggerContainer staggerDelay={0.15} className={styles.grid}>
        {materials.map((material) => (
          <StaggerItem key={material.id}>
            <motion.div
              className={styles.materialItem}
              whileHover={{ y: -10, transition: { duration: 0.3 } }}
            >
              <motion.div
                className={styles.iconCircle}
                whileHover={{ scale: 1.1, rotate: 5 }}
                transition={{ type: 'spring', stiffness: 300 }}
              >
                <Image
                  src={material.icon}
                  alt={material.name}
                  width={60}
                  height={60}
                />
              </motion.div>
              <p className={styles.name}>{material.name}</p>
              {showDescription && material.description && (
                <p className={styles.description}>{material.description}</p>
              )}
            </motion.div>
          </StaggerItem>
        ))}
      </StaggerContainer>
    </section>
  );
}
