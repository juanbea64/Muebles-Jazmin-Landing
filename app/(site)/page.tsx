/**
 * Home · Muebles Jazmín
 * Landing "Taller Abierto": hero editorial, servicios, portafolio dinámico,
 * proceso, antes/después, materiales y cierre por WhatsApp.
 */

import { generatePageMetadata } from '@/lib/seo';
import { HeroHome } from '@/components/site/home/HeroHome';
import { HeroPanoramico } from '@/components/site/home/HeroPanoramico';
import { ServicesSection } from '@/components/site/home/ServicesSection';
import { FeaturedProjects } from '@/components/site/home/FeaturedProjects';
import { ProcessSection } from '@/components/site/home/ProcessSection';
import { TransformationSection } from '@/components/site/home/TransformationSection';
import { MaterialsSection } from '@/components/site/home/MaterialsSection';
import { CtaBand } from '@/components/site/CtaBand';

export const metadata = generatePageMetadata({
  title: 'Muebles a medida en Bogotá',
  description:
    'Muebles a medida artesanales en Bogotá: cocinas integrales, closets, muros de TV, comedores y camas. Más de 20 años de oficio y envíos a toda Colombia.',
  path: '/',
  keywords: [
    'muebles a medida Bogotá',
    'cocinas integrales Bogotá',
    'closets a medida',
    'muebles artesanales',
  ],
});

export default function HomePage() {
  return (
    <>
      <HeroHome />
      <HeroPanoramico />
      <ServicesSection />
      <FeaturedProjects />
      <ProcessSection />
      <TransformationSection />
      <MaterialsSection />
      <CtaBand
        title={
          <>
            ¿Tienes una idea en mente?
            <br />
            <em>La hacemos mueble.</em>
          </>
        }
        text="Escríbenos con una foto o las medidas aproximadas de tu espacio. Te orientamos sin compromiso y te enviamos una cotización clara, ítem por ítem."
        secondaryHref="/contacto"
        secondaryLabel="Prefiero dejar mis datos"
      />
    </>
  );
}
