/**
 * Validación de cotizaciones (tabla `quotes`).
 * Dominio en inglés; el PDF y la interfaz se muestran en español.
 */

import { z } from 'zod';

export const cotizacionItemSchema = z.object({
  id: z.string().min(1),
  description: z.string().trim().min(1, 'La descripción es requerida'),
  category: z.string().trim().min(1, 'La categoría es requerida'),
  quantity: z.number().positive('La cantidad debe ser mayor a 0'),
  unitPrice: z.number().nonnegative('El precio no puede ser negativo'),
  subtotal: z.number().nonnegative('El subtotal no puede ser negativo'),
});

export const cotizacionSchema = z.object({
  customerName: z
    .string()
    .trim()
    .min(3, 'El nombre del cliente es requerido')
    .max(100),
  customerEmail: z
    .string()
    .trim()
    .email('Correo electrónico inválido')
    .optional()
    .or(z.literal('')),
  customerWhatsapp: z
    .string()
    .trim()
    .min(7, 'El WhatsApp es requerido')
    .max(20),
  items: z.array(cotizacionItemSchema).min(1, 'Agrega al menos un ítem'),
  subtotal: z.number().nonnegative(),
  tax: z.number().nonnegative(),
  total: z.number().nonnegative(),
  status: z.enum(['draft', 'sent', 'accepted', 'rejected']).default('draft'),
});

export type CotizacionFormData = z.infer<typeof cotizacionSchema>;
