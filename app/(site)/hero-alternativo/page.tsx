import type { Metadata } from 'next';
import { HeroPanoramico } from '@/components/site/home/HeroPanoramico';

export const metadata: Metadata = {
  title: 'Previsualización del hero panorámico | Muebles Jazmín',
  description: 'Previsualización local del hero panorámico alternativo de Muebles Jazmín.',
  robots: { index: false, follow: false },
};

export default function HeroAlternativoPage() {
  return <HeroPanoramico />;
}
