/**
 * SectionContainer
 * Shared layout component: consistent max-width and padding per section
 */

import styles from './SectionContainer.module.css';

interface SectionContainerProps {
  children: React.ReactNode;
  size?: 'sm' | 'md' | 'lg';
  className?: string;
}

export function SectionContainer({
  children,
  size = 'md',
  className = '',
}: SectionContainerProps) {
  return (
    <section className={`${styles.section} ${styles[size]} ${className}`}>
      {children}
    </section>
  );
}
