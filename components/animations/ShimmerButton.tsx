'use client';

/**
 * Shimmer Button Wrapper
 * Adds a shimmer/glow effect on hover
 */

import { motion } from 'framer-motion';
import { ReactNode } from 'react';
import styles from './ShimmerButton.module.css';

interface ShimmerButtonProps {
  children: ReactNode;
  className?: string;
}

export function ShimmerButton({ children, className = '' }: ShimmerButtonProps) {
  return (
    <motion.div
      className={`${styles.shimmerWrapper} ${className}`}
      whileHover="hover"
      initial="initial"
    >
      <motion.div
        className={styles.shimmer}
        variants={{
          initial: { x: '-100%' },
          hover: { x: '100%' },
        }}
        transition={{ duration: 0.6, ease: 'easeInOut' }}
      />
      <motion.div
        variants={{
          initial: { scale: 1 },
          hover: { scale: 1.02 },
        }}
        transition={{ duration: 0.2 }}
      >
        {children}
      </motion.div>
    </motion.div>
  );
}
