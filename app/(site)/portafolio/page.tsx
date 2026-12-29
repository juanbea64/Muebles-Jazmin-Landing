/**
 * Portafolio
 * Galería dinámica de proyectos (Supabase `projects`, publicados) con filtros y modal de detalle.
 */

import { generatePageMetadata } from '@/lib/seo';
import { PageHero } from '@/components/site/PageHero';
import { PortafolioExplorer } from '@/components/site/PortafolioExplorer';
import { CtaBand } from '@/components/site/CtaBand';
import styles from './portafolio.module.css';

export const metadata = generatePageMetadata({
  title: 'Portafolio de proyectos',
  description:
    'Explora cocinas integrales, closets, muros de TV y muebles a medida fabricados por Muebles Jazmín en Bogotá. Fotos reales, bocetos y detalles de cada proyecto.',
  path: '/portafolio',
  keywords: ['portafolio muebles a medida', 'cocinas integrales Bogotá', 'closets a medida'],
});

export default function PortafolioPage() {
  return (
    <>
      <PageHero
        eyebrow="Trabajos del taller"
        title={
          <>
            Proyectos hechos <em>a la medida</em>.
          </>
        }
        lead="Cada proyecto empieza con una conversación y termina instalado en tu espacio. Explora trabajos reales del taller, con fotos, bocetos y detalles de materiales. Toca cualquier proyecto para verlo completo."
      />

      <section className={styles.explorer}>
        <div className="container">
          <PortafolioExplorer />
        </div>
      </section>

      <CtaBand
        title={
          <>
            ¿Te gusta algún proyecto?
            <br />
            <em>Lo hacemos para tu espacio.</em>
          </>
        }
        text="Las medidas, materiales y acabados se ajustan a lo que necesitas. Envíanos una foto del ambiente o del proyecto que te gustó y te cotizamos."
        whatsappMessage="Hola, vi el portafolio de Muebles Jazmín y quiero cotizar un mueble a medida parecido a uno de sus proyectos."
        secondaryHref="/contacto"
        secondaryLabel="Dejar mis datos"
      />
    </>
  );
}
