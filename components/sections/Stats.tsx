'use client';

/**
 * Stats Section Component
 * Displays business statistics with animated numbers
 * Client Component (uses animations)
 */

import { motion } from 'framer-motion';
import type { Stat } from '@/lib/types';
import { FadeIn, Counter } from '@/components/animations';
import styles from './Stats.module.css';

interface StatsProps {
  stats: Stat[];
  title?: string;
}

export function Stats({
  stats,
  title = 'Transformamos tus espacios por completo',
}: StatsProps) {
  // Parse stat number for animation
  const parseStatNumber = (numStr: string) => {
    const hasPlus = numStr.includes('+');
    const hasPercent = numStr.includes('%');
    const num = parseInt(numStr.replace(/[^0-9]/g, ''), 10);
    return { num, prefix: hasPlus ? '+' : '', suffix: hasPercent ? '%' : '' };
  };

  return (
    <section className={styles.stats} aria-label="Estadísticas de la empresa">
      <div className={styles.container}>
        <FadeIn direction="left" className={styles.left}>
          <h2 className={styles.title}>{title}</h2>
        </FadeIn>
        <div className={styles.right} role="list">
          {stats.map((stat, index) => {
            const { num, prefix, suffix } = parseStatNumber(stat.number);
            return (
              <motion.div
                key={index}
                className={styles.stat}
                role="listitem"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                whileHover={{ scale: 1.05 }}
              >
                <div className={styles.number}>
                  <Counter value={num} prefix={prefix} suffix={suffix} duration={2} />
                </div>
                <div className={styles.label}>{stat.label}</div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
