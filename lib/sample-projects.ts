/**
 * Proyectos de muestra (fotos reales del taller).
 * Se usan como respaldo cuando Supabase no tiene proyectos publicados todavía
 * o cuando falla la conexión, para que el portafolio nunca se vea vacío.
 * El admin reemplaza estos trabajos con los proyectos reales cargados en la tabla `projects`.
 */

import type { Proyecto } from './types';

export const SAMPLE_PROJECTS: Proyecto[] = [
  {
    id: 'sample-1',
    title: 'Cocina integral con isla en azul petróleo',
    description:
      'Cocina integral a medida con puertas en azul petróleo, isla con cubierta tipo mármol, listones en madera natural e iluminación cálida en línea. Diseñada para aprovechar cada centímetro y convertir la cocina en el centro de la casa.',
    category: 'Cocinas integrales',
    location: 'Bogotá',
    images: ['/images/img3.jpeg', '/images/bg.webp'],
    sketches: [],
    createdAt: '2025-11-20T10:00:00.000Z',
    updatedAt: '2025-11-20T10:00:00.000Z',
    published: true,
  },
  {
    id: 'sample-2',
    title: 'Cocina integral en tonos arena',
    description:
      'Cocina en L con acabado brillante tono arena, cubierta y salpicadero en cuarzo blanco, torre de hornos y microondas, y un panel de listones que integra la nevera con el resto del diseño.',
    category: 'Cocinas integrales',
    location: 'Bogotá',
    images: ['/images/img2.jpeg'],
    sketches: [],
    createdAt: '2025-10-12T10:00:00.000Z',
    updatedAt: '2025-10-12T10:00:00.000Z',
    published: true,
  },
  {
    id: 'sample-3',
    title: 'Muro de TV con chimenea y repisas iluminadas',
    description:
      'Muro de televisor enchapado en listones, chimenea eléctrica empotrada, mueble bajo de líneas limpias y estantería iluminada. Un solo mueble que resuelve almacenamiento, iluminación y el punto focal de la sala.',
    category: 'Muros y muebles de TV',
    location: 'Bogotá',
    images: ['/images/img4.jpeg'],
    sketches: [],
    createdAt: '2025-09-28T10:00:00.000Z',
    updatedAt: '2025-09-28T10:00:00.000Z',
    published: true,
  },
  {
    id: 'sample-4',
    title: 'Cocina integral en blanco y gris',
    description:
      'Cocina en L con muebles altos en blanco brillante, bajos en gris y iluminación LED bajo muebles. Aprovechamiento máximo en un espacio compacto con integración de nevera y torre de hornos.',
    category: 'Cocinas integrales',
    location: 'Bogotá',
    images: ['/images/img5.jpeg'],
    sketches: [],
    createdAt: '2025-09-05T10:00:00.000Z',
    updatedAt: '2025-09-05T10:00:00.000Z',
    published: true,
  },
  {
    id: 'sample-5',
    title: 'Panel de TV en madera y consola flotante',
    description:
      'Panel de televisor con listones en madera, repisa flotante y consola suspendida. Un diseño sobrio que ordena los cables y le da calidez a la sala sin recargar la pared.',
    category: 'Muros y muebles de TV',
    location: 'Bogotá',
    images: ['/images/img6.jpeg'],
    sketches: [],
    createdAt: '2025-08-18T10:00:00.000Z',
    updatedAt: '2025-08-18T10:00:00.000Z',
    published: true,
  },
  {
    id: 'sample-6',
    title: 'Closet empotrado con puertas corredizas',
    description:
      'Closet de piso a techo con puertas corredizas en acabado madera, entrepaños internos, cajonera y espacio para colgar. Fabricado a la medida exacta del muro, sin marcos innecesarios.',
    category: 'Closets',
    location: 'Bogotá',
    images: ['/images/img7.jpeg'],
    sketches: [],
    createdAt: '2025-08-02T10:00:00.000Z',
    updatedAt: '2025-08-02T10:00:00.000Z',
    published: true,
  },
  {
    id: 'sample-7',
    title: 'Zona de estudio y trabajo empotrada',
    description:
      'Escritorio fijo con cajonera y pasacables, muebles altos de almacenamiento y repisas abiertas. Pensado para trabajar en casa sin robarle espacio al resto del ambiente.',
    category: 'Estudios y oficinas',
    location: 'Bogotá',
    images: ['/images/img1.jpeg'],
    sketches: [],
    createdAt: '2025-07-15T10:00:00.000Z',
    updatedAt: '2025-07-15T10:00:00.000Z',
    published: true,
  },
  {
    id: 'sample-8',
    title: 'Renovación de cocina en gris grafito',
    description:
      'Transformación completa de una cocina tradicional: muebles en gris grafito con acabado brillante, salpicadero tipo mármol, iluminación cálida bajo muebles altos y nueva distribución de cajones y despensero.',
    category: 'Cocinas integrales',
    location: 'Bogotá',
    images: ['/images/despues1.jpg', '/images/img8.jpeg', '/images/antes1.jpg'],
    sketches: [],
    createdAt: '2025-06-20T10:00:00.000Z',
    updatedAt: '2025-06-20T10:00:00.000Z',
    published: true,
  },
];
