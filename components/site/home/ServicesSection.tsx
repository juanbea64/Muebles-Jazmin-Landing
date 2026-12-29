/**
 * ServicesSection
 * Qué hace el taller: cuatro líneas de trabajo en columnas editoriales con línea superior.
 */

import { Reveal } from '@/components/site/Reveal';
import { generateWhatsAppURL } from '@/lib/whatsapp';
import styles from './ServicesSection.module.css';

const SERVICES = [
  {
    index: '01',
    title: 'Cocinas integrales',
    text: 'Muebles altos y bajos, islas, torres de hornos y despenseros. Distribución pensada para cocinar cómodo y aprovechar cada rincón.',
  },
  {
    index: '02',
    title: 'Closets y vestidores',
    text: 'Closets empotrados de piso a techo, con puertas corredizas o batientes, cajoneras y entrepaños a la medida de tu ropa.',
  },
  {
    index: '03',
    title: 'Muros de TV y muebles fijos',
    text: 'Paneles en listones, chimeneas empotradas, repisas iluminadas y muebles flotantes que ordenan la sala y le dan carácter.',
  },
  {
    index: '04',
    title: 'Comedores, camas y estudios',
    text: 'Mesas, camas, cabeceros, escritorios y muebles auxiliares fabricados pieza por pieza en nuestro taller.',
  },
];

export function ServicesSection() {
  return (
    <section className={styles.section} aria-labelledby="services-title">
      <div className="container">
        <div className={styles.head}>
          <Reveal>
            <p className="eyebrow">Qué hacemos</p>
            <h2 id="services-title" className={styles.title}>
              Piezas hechas para <em>quedarse</em>.
            </h2>
          </Reveal>
          <Reveal delay={0.1}>
            <p className={styles.headText}>
              No vendemos muebles en serie. Cada proyecto se diseña desde cero con tus
              medidas, tus materiales y tu forma de vivir el espacio.
            </p>
          </Reveal>
        </div>

        <div className={styles.grid}>
          {SERVICES.map((service, i) => (
            <Reveal key={service.index} delay={i * 0.08} className={styles.cell}>
              <article className={styles.item}>
                <span className={styles.index}>{service.index}</span>
                <h3 className={styles.itemTitle}>{service.title}</h3>
                <p className={styles.itemText}>{service.text}</p>
                <a
                  href={generateWhatsAppURL(
                    `Hola, quiero cotizar ${service.title.toLowerCase()} a medida.`
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={styles.itemLink}
                >
                  Cotizar <span aria-hidden="true">↗</span>
                </a>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
