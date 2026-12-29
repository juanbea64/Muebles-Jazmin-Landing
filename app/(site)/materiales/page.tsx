/**
 * Materiales · Muebles Jazmín
 * Página editorial sobre los materiales del taller: qué usamos, por qué y cómo elegir.
 */

import { generatePageMetadata } from '@/lib/seo';
import { MATERIALS } from '@/lib/constants';
import { PageHero } from '@/components/site/PageHero';
import { CtaBand } from '@/components/site/CtaBand';
import { Reveal } from '@/components/site/Reveal';
import styles from './materiales.module.css';

export const metadata = generatePageMetadata({
  title: 'Materiales y acabados',
  description:
    'Trabajamos con Triplex, MDF, melamina y herrajes de calidad seleccionados según el uso, el presupuesto y el acabado que buscas. Te asesoramos para elegir bien.',
  path: '/materiales',
  keywords: [
    'materiales muebles a medida',
    'MDF',
    'melamina',
    'triplex',
    'herrajes',
    'acabados muebles Bogotá',
  ],
});

const BENEFITS = [
  {
    number: '01',
    title: 'Durabilidad real',
    description:
      'Elegimos el tablero y el herraje según el uso de cada mueble: no es lo mismo una repisa de exhibición que la puerta de una cocina que abres diez veces al día.',
  },
  {
    number: '02',
    title: 'Acabados que combinan',
    description:
      'Te mostramos muestras físicas de texturas, colores y cantos para que el mueble dialogue con el piso, las paredes y el resto de tu casa.',
  },
  {
    number: '03',
    title: 'Personalización total',
    description:
      'Medidas, distribución, espesores, iluminación y herrajes se definen contigo. Si algo no existe en el mercado, lo resolvemos en el taller.',
  },
  {
    number: '04',
    title: 'Proveedores de confianza',
    description:
      'Compramos a distribuidores locales reconocidos, con reposición de referencias para que puedas ampliar o reparar tu mueble más adelante.',
  },
];

const GUIDANCE = [
  {
    step: 'Uso',
    title: '¿Dónde va el mueble?',
    text: 'Cocina, baño, exterior o habitación. La humedad y el roce definen el tipo de tablero y el sello de los cantos.',
  },
  {
    step: 'Presupuesto',
    title: '¿Cuánto quieres invertir?',
    text: 'Melamina, MDF o madera: te mostramos alternativas en distintos rangos sin sacrificar la estructura.',
  },
  {
    step: 'Acabado',
    title: '¿Qué lenguaje quieres?',
    text: 'Mate, brillante, texturado o madera natural. Llevamos muestras para que decidas viendo y tocando.',
  },
];

export default function MaterialesPage() {
  return (
    <>
      <PageHero
        eyebrow="Materiales y acabados"
        title={
          <>
            Buena madera, <em>buen mueble</em>.
          </>
        }
        lead="Un mueble dura lo que duran sus materiales y su armado. Por eso elegimos tableros, cantos y herrajes con criterio técnico, y te explicamos cada opción antes de fabricar."
      />

      <section className={styles.materials} aria-labelledby="materials-title">
        <div className="container">
          <div className={styles.materialsHead}>
            <Reveal>
              <p className="eyebrow">Con qué trabajamos</p>
              <h2 id="materials-title" className={styles.h2}>
                Cuatro bases, <em>infinitas combinaciones</em>.
              </h2>
            </Reveal>
            <Reveal delay={0.1}>
              <p className={styles.headText}>
                Estos son los materiales que más usamos en el taller. La elección final
                depende del mueble, del ambiente y del acabado que quieras ver todos los días.
              </p>
            </Reveal>
          </div>

          <div className={styles.grid}>
            {MATERIALS.map((material, index) => (
              <Reveal key={material.id} delay={index * 0.07}>
                <article className={styles.item}>
                  <div className={styles.itemTop}>
                    <span className={styles.index}>0{index + 1}</span>
                    <div className={styles.imageBox}>
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={material.icon}
                        alt={material.name}
                        loading="lazy"
                        className={styles.image}
                      />
                    </div>
                  </div>
                  <h3 className={styles.itemTitle}>{material.name}</h3>
                  {material.description && (
                    <p className={styles.itemText}>{material.description}</p>
                  )}
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className={styles.guidance} aria-labelledby="guidance-title">
        <div className="container">
          <div className={styles.guidanceHead}>
            <Reveal>
              <p className="eyebrow">Cómo te ayudamos a elegir</p>
              <h2 id="guidance-title" className={styles.h2Light}>
                Tres preguntas y <em>listo</em>.
              </h2>
            </Reveal>
            <Reveal delay={0.1}>
              <p className={styles.guidanceLead}>
                No necesitas llegar con la decisión tomada. En la visita o por WhatsApp te
                guiamos con preguntas sencillas y te enviamos opciones con precio.
              </p>
            </Reveal>
          </div>

          <div className={styles.steps}>
            {GUIDANCE.map((item, i) => (
              <Reveal key={item.step} delay={i * 0.08}>
                <article className={styles.step}>
                  <span className={styles.stepTag}>{item.step}</span>
                  <h3 className={styles.stepTitle}>{item.title}</h3>
                  <p className={styles.stepText}>{item.text}</p>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className={styles.benefits} aria-labelledby="benefits-title">
        <div className="container">
          <div className={styles.benefitsHead}>
            <Reveal>
              <p className="eyebrow">Por qué importa</p>
              <h2 id="benefits-title" className={styles.h2}>
                Lo que no se ve, <em>también cuenta</em>.
              </h2>
            </Reveal>
          </div>

          <div className={styles.benefitsGrid}>
            {BENEFITS.map((benefit, i) => (
              <Reveal key={benefit.number} delay={i * 0.07}>
                <article className={styles.benefit}>
                  <span className={styles.benefitNumber}>{benefit.number}</span>
                  <div>
                    <h3 className={styles.benefitTitle}>{benefit.title}</h3>
                    <p className={styles.benefitText}>{benefit.description}</p>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <CtaBand
        title={
          <>
            ¿Dudas con el material?
            <br />
            <em>Te asesoramos sin costo.</em>
          </>
        }
        text="Cuéntanos qué mueble necesitas y te recomendamos la mejor combinación de tablero, acabado y herrajes para tu presupuesto."
        whatsappMessage="Hola, quiero asesoría sobre materiales y acabados para un mueble a medida."
        secondaryHref="/portafolio"
        secondaryLabel="Ver proyectos terminados"
      />
    </>
  );
}
