/**
 * TransformationSection · "Del boceto a la realidad"
 * Sección estrella del home: comparador interactivo entre el boceto a lápiz y la cocina
 * terminada, los tres pasos del oficio, la línea de productos y las cifras del taller.
 */

import Link from 'next/link';
import { Reveal } from '@/components/site/Reveal';
import { STATS } from '@/lib/constants';
import { BocetoReveal } from './BocetoReveal';
import styles from './TransformationSection.module.css';

const STEPS = [
  {
    index: '01',
    title: 'El boceto',
    text: 'Nos cuentas cómo vives el espacio y lo dibujamos a mano: distribución, medidas y proporciones sobre tu cocina real.',
  },
  {
    index: '02',
    title: 'Los ajustes',
    text: 'Revisamos el dibujo contigo, afinamos materiales y acabados y lo cotizamos ítem por ítem. Nada se fabrica hasta que lo apruebas.',
  },
  {
    index: '03',
    title: 'La realidad',
    text: 'Cortamos, armamos e instalamos. Lo que aprobaste en el papel es lo que queda funcionando en tu casa.',
  },
];

const LINEAS = [
  'Cocinas integrales',
  'Closets y vestidores',
  'Muros y muebles de TV',
  'Comedores y camas',
  'Estudios y oficinas',
];

export function TransformationSection() {
  return (
    <section
      id="boceto-realidad"
      className={styles.section}
      aria-labelledby="transformation-title"
    >
      <div className="container">
        <div className={styles.head}>
          <Reveal>
            <p className="eyebrow">Del boceto a la realidad</p>
            <h2 id="transformation-title" className={styles.title}>
              Lo dibujamos. <em>Luego lo construimos.</em>
            </h2>
          </Reveal>
          <Reveal delay={0.1}>
            <p className={styles.lead}>
              Cada mueble a medida empieza con un lápiz, una medida y una buena conversación.
              Así se ve una cocina integral antes de existir: el boceto y la obra terminada,
              lado a lado. Desliza y compruébalo.
            </p>
          </Reveal>
        </div>

        <div className={styles.stage}>
          <Reveal className={styles.stageSlide}>
            <BocetoReveal />
          </Reveal>

          <Reveal delay={0.12} className={styles.side}>
            <ol className={styles.steps}>
              {STEPS.map((step) => (
                <li key={step.index} className={styles.step}>
                  <span className={styles.stepIndex}>{step.index}</span>
                  <div>
                    <h3 className={styles.stepTitle}>{step.title}</h3>
                    <p className={styles.stepText}>{step.text}</p>
                  </div>
                </li>
              ))}
            </ol>
            <Link href="/portafolio" className={styles.cta}>
              Ver la línea completa
              <span aria-hidden="true">→</span>
            </Link>
          </Reveal>
        </div>

        <Reveal delay={0.05}>
          <div className={styles.lineBar}>
            <span className={styles.lineLabel}>La línea del taller</span>
            <ul className={styles.lineList}>
              {LINEAS.map((linea) => (
                <li key={linea}>{linea}</li>
              ))}
            </ul>
          </div>
        </Reveal>

        <dl className={styles.stats}>
          {STATS.map((stat, i) => (
            <Reveal key={stat.label} delay={i * 0.07}>
              <div className={styles.stat}>
                <dt>{stat.number}</dt>
                <dd>{stat.label}</dd>
              </div>
            </Reveal>
          ))}
        </dl>
      </div>
    </section>
  );
}
