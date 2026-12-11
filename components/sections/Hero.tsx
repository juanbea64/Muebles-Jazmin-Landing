'use client';

/**
 * Hero Section Component
 * Main hero section with background image and CTA
 * Client Component (uses animations)
 */

import { motion } from 'framer-motion';
import { Button } from '@/components/ui/Button';
import { ShimmerButton } from '@/components/animations';
import styles from './Hero.module.css';

interface HeroProps {
  eyebrow?: string;
  title: React.ReactNode;
  subtitle?: string;
  ctaText?: string;
  ctaHref?: string;
}

export function Hero({
  eyebrow,
  title,
  subtitle,
  ctaText,
  ctaHref,
}: HeroProps) {
  return (
    <section className={styles.hero}>
      <div className={styles.heroOverlay} />
      <div className={styles.heroInner}>
        {eyebrow && (
          <motion.p
            className={styles.eyebrow}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            {eyebrow}
          </motion.p>
        )}
        <motion.h1
          className={styles.title}
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4, ease: [0.25, 0.4, 0.25, 1] }}
        >
          {title}
        </motion.h1>
        {subtitle && (
          <motion.p
            className={styles.subtitle}
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.6 }}
          >
            {subtitle}
          </motion.p>
        )}
        {ctaText && ctaHref && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.8 }}
          >
            <ShimmerButton>
              <Button href={ctaHref} variant="primary">
                {ctaText}
              </Button>
            </ShimmerButton>
          </motion.div>
        )}
      </div>
    </section>
  );
}
