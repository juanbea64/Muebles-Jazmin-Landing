/**
 * Contacto · Muebles Jazmín
 * Datos del taller + formulario que arma el mensaje y abre WhatsApp.
 */

import { generatePageMetadata } from '@/lib/seo';
import { ContactSection } from '@/components/site/ContactSection';

export const metadata = generatePageMetadata({
  title: 'Contacto y cotizaciones',
  description:
    'Escríbenos por WhatsApp o deja tus datos para cotizar cocinas integrales, closets, muros de TV y muebles a medida en Bogotá. Respuesta el mismo día hábil.',
  path: '/contacto',
  keywords: ['contacto muebles a medida', 'cotizar muebles Bogotá', 'WhatsApp muebles'],
});

export default function ContactPage() {
  return <ContactSection />;
}
