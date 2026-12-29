/**
 * ProcessSection
 * Cómo trabaja el taller: pasos numerados sobre fondo papel, con columna izquierda fija.
 */

import { Reveal } from '@/components/site/Reveal';
import { generateWhatsAppURL } from '@/lib/whatsapp';
import styles from './ProcessSection.module.css';

const STEPS = [
  {
    index: '01',
    title: 'Escuchamos y medimos',
    text: 'Nos cuentas qué necesitas y cómo usas el espacio. Tomamos medidas en sitio o te guiamos para hacerlo por WhatsApp, con fotos y un video corto.',
    tag: 'Sin costo en Bogotá',
  },
  {
    index: '02',
    title: 'Diseñamos y cotizamos',
    text: 'Recibes una propuesta con distribución, materiales, acabados y un precio detallado por ítem. La ajustamos las veces necesarias hasta que encaje con tu presupuesto.',
    tag: 'Precio cerrado por escrito',
  },
  {
    index: '03',
    title: 'Fabricamos en taller',
    text: 'Cortamos, armamos y acabamos cada pieza en nuestro taller. Revisamos medidas, herrajes y terminados antes de empacar, para que nada falle al instalar.',
    tag: 'Control de calidad en cada etapa',
  },
  {
    index: '04',
    title: 'Instalamos y acompañamos',
    text: 'Llevamos e instalamos tu mueble en sitio, limpiamos y te explicamos los cuidados. Quedas con garantía y soporte directo con el equipo que hizo el trabajo.',
    tag: 'Garantía y seguimiento',
  },
];

export function ProcessSection() {
  const waUrl = generateWhatsAppURL(
    'Hola, quiero agendar una visita para medir mi espacio y cotizar un mueble a medida.'
  );

  return (
    <section className={styles.section} aria-labelledby="process-title">
      <div className={`container ${styles.inner}`}>
        <div className={styles.left}>
          <Reveal>
            <p className="eyebrow">El proceso</p>
            <h2 id="process-title" className={styles.title}>
              Del primer mensaje a la <em>instalación</em>.
            </h2>
            <p className={styles.lead}>
              Un solo equipo te acompaña de principio a fin. Sin intermediarios, sin
              sorpresas en el precio y con comunicación directa por WhatsApp.
            </p>
            <a href={waUrl} target="_blank" rel="noopener noreferrer" className={styles.cta}>
              Agendar visita de medidas <span aria-hidden="true">↗</span>
            </a>
          </Reveal>
        </div>

        <ol className={styles.steps}>
          {STEPS.map((step, i) => (
            <Reveal key={step.index} delay={i * 0.06}>
              <li className={styles.step}>
                <span className={styles.stepIndex}>{step.index}</span>
                <div className={styles.stepBody}>
                  <h3 className={styles.stepTitle}>{step.title}</h3>
                  <p className={styles.stepText}>{step.text}</p>
                  <span className={styles.stepTag}>{step.tag}</span>
                </div>
              </li>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}
