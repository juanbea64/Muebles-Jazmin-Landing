/**
 * Core TypeScript types for the application
 * Defines interfaces for data structures used throughout the app
 */

/* ==========================================
   Tipos existentes de la landing estática
   ========================================== */

export interface Material {
  id: string;
  name: string;
  icon: string;
  description?: string;
}

export interface Stat {
  number: string;
  label: string;
}

export interface ProcedureStep {
  id: number;
  title: string;
  description: string;
  icon: string;
  shape: 'triangle' | 'circle' | 'square';
}

/** Proyecto estático de la página pública actual (datos locales) */
export interface Project {
  id: number;
  title: string;
  thumbnail: string;
  images: string[];
}

export interface CarouselSlide {
  id: number;
  image: string;
  alt: string;
}

export interface NavLink {
  href: string;
  label: string;
  variant?: 'default' | 'ghost';
}

export interface ContactFormData {
  nombre: string;
  email: string;
  telefono: string;
  mensaje: string;
}

/* ==========================================
   Dominio: Projects (tabla `projects`)
   Modelo de dominio (camelCase) vs DTO (snake_case de Supabase)
   ========================================== */

export interface Proyecto {
  id: string;
  title: string;
  description: string;
  /** Texto libre. No hay categorías fijas. */
  category: string;
  location: string;
  images: string[];
  sketches: string[];
  createdAt: string;
  updatedAt: string;
  published: boolean;
}

export interface ProyectoDTO {
  id: string;
  title: string;
  description: string;
  category: string;
  location: string;
  images: string[] | null;
  sketches: string[] | null;
  created_at: string;
  updated_at: string;
  published: boolean;
}

/* ==========================================
   Dominio: Quotes (tabla `quotes`)
   ========================================== */

export type QuoteStatus = 'draft' | 'sent' | 'accepted' | 'rejected';

export interface ItemCotizacion {
  id: string;
  description: string;
  category: string;
  quantity: number;
  unitPrice: number;
  subtotal: number;
}

export interface Cotizacion {
  id: string;
  customerName: string;
  customerEmail?: string;
  customerWhatsapp?: string;
  items: ItemCotizacion[];
  subtotal: number;
  tax: number;
  total: number;
  status: QuoteStatus;
  createdAt: string;
  pdfUrl?: string;
}

export interface CotizacionDTO {
  id: string;
  customer_name: string;
  customer_email: string | null;
  customer_whatsapp: string | null;
  items: ItemCotizacion[];
  subtotal: number;
  tax: number;
  total: number;
  status: QuoteStatus;
  created_at: string;
  pdf_url: string | null;
}

/* Filtros de portafolio */
export interface PortafolioFiltros {
  category?: string;
  search?: string;
}

/* Respuesta paginada */
export interface PaginatedResponse<T> {
  data: T[];
  total: number;
  page: number;
  pageSize: number;
  hasMore: boolean;
}
