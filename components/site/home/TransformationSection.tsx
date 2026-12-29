/**
 * TransformationSection · Galería de proyectos "Del boceto a la realidad".
 * Conserva la composición de tarjetas comparativas del concepto original y usa
 * tipografía, terracota y superficies del sistema visual actual.
 */

import { Reveal } from '@/components/site/Reveal';
import { TransformationGallery } from './TransformationGallery';
import styles from './TransformationSection.module.css';

export function TransformationSection() {
  return (
    <section
      id="boceto-realidad"
      className={styles.section}
      aria-labelledby="transformation-title"
    >
      <div className="container">
        <Reveal>
          <div className={styles.head}>
            <h2 id="transformation-title" className={styles.title}>
              Del boceto a la realidad
            </h2>
            <span className={styles.titleRule} aria-hidden="true" />
            <p className={styles.lead}>
              Primero lo dibujamos contigo; luego lo fabricamos tal cual lo imaginaste.
            </p>
          </div>
        </Reveal>

        <Reveal delay={0.1}>
          <TransformationGallery />
        </Reveal>
      </div>
    </section>
  );
}
