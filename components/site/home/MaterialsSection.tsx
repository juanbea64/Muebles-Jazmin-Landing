/**
 * MaterialsSection
 * Resumen de materiales del taller (enlaza a la página de Materiales).
 */

import Link from 'next/link';
import { MATERIALS } from '@/lib/constants';
import { Reveal } from '@/components/site/Reveal';
import styles from './MaterialsSection.module.css';

export function MaterialsSection() {
  return (
    <section className={styles.section} aria-labelledby="materials-home-title">
      <div className="container">
        <div className={styles.head}>
          <Reveal>
            <p className="eyebrow">Materiales</p>
            <h2 id="materials-home-title" className={styles.title}>
              La materia <em>importa</em>.
            </h2>
          </Reveal>
          <Reveal delay={0.1} className={styles.headSide}>
            <p className={styles.headText}>
              Trabajamos con tableros, maderas y herrajes que conocemos bien. Te ayudamos
              a elegir según el uso, el presupuesto y el acabado que quieres ver en casa.
            </p>
            <Link href="/materiales" className={styles.link}>
              Conocer materiales y acabados <span aria-hidden="true">→</span>
            </Link>
          </Reveal>
        </div>

        <div className={styles.grid}>
          {MATERIALS.map((material, i) => (
            <Reveal key={material.id} delay={i * 0.07}>
              <article className={styles.item}>
                <div className={styles.imageBox}>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={material.icon} alt={material.name} loading="lazy" />
                </div>
                <h3 className={styles.name}>{material.name}</h3>
                {material.description && <p className={styles.text}>{material.description}</p>}
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
