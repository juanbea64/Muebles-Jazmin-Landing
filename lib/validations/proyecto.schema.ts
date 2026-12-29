/**
 * Validación de proyectos (tabla `projects`).
 * Los campos del formulario coinciden con el dominio en inglés.
 * `category` es texto libre: no hay categorías fijas.
 */

import { z } from 'zod';

export const proyectoSchema = z.object({
  title: z
    .string()
    .trim()
    .min(3, 'El título debe tener al menos 3 caracteres')
    .max(100, 'Máximo 100 caracteres'),
  description: z
    .string()
    .trim()
    .min(10, 'La descripción debe tener al menos 10 caracteres')
    .max(2000, 'Máximo 2000 caracteres'),
  category: z
    .string()
    .trim()
    .min(2, 'La categoría es requerida')
    .max(60, 'Máximo 60 caracteres'),
  location: z
    .string()
    .trim()
    .min(2, 'La ubicación es requerida')
    .max(100, 'Máximo 100 caracteres'),
  images: z
    .array(z.string().url('Cada imagen debe ser una URL válida'))
    .min(1, 'Sube al menos una imagen del proyecto'),
  sketches: z
    .array(z.string().url('Cada boceto debe ser una URL válida'))
    .optional()
    .default([]),
  published: z.boolean().default(false),
});

export type ProyectoFormData = z.infer<typeof proyectoSchema>;
