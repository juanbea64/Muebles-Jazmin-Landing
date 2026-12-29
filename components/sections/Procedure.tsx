'use client';

/**
 * Procedure Section Component
 * Shows the step-by-step process with icons
 * Client Component (uses animations)
 */

import Image from 'next/image';
import { motion } from 'framer-motion';
import type { ProcedureStep } from '@/lib/types';
import { FadeIn, StaggerContainer, StaggerItem } from '@/components/animations';
import styles from './Procedure.module.css';

interface ProcedureProps {
  steps: ProcedureStep[];
  title?: string;
}

export function Procedure({
  steps,
  title = 'Nuestro procedimiento',
}: ProcedureProps) {
  return (
    <section className={styles.procedure}>
      <FadeIn>
        <h2 className={styles.title}>{title}</h2>
      </FadeIn>
      <StaggerContainer staggerDelay={0.2} className={styles.container}>
        {steps.map((step) => (
          <StaggerItem key={step.id}>
            <motion.div
              className={styles.step}
              whileHover={{ y: -8 }}
              transition={{ type: 'spring', stiffness: 300 }}
            >
              <motion.div
                className={`${styles.shapeWrapper} ${styles[step.shape]}`}
                whileHover={{ scale: 1.05 }}
                transition={{ type: 'spring', stiffness: 300 }}
              >
                <div className={styles.shapeBack} />
                <div className={styles.shapeFront}>
                  <Image
                    src={step.icon}
                    alt={step.title}
                    width={60}
                    height={60}
                  />
                </div>
              </motion.div>
              <h3 className={styles.stepTitle}>{step.title}</h3>
              <p className={styles.stepDescription}>{step.description}</p>
            </motion.div>
          </StaggerItem>
        ))}
      </StaggerContainer>
    </section>
  );
}
