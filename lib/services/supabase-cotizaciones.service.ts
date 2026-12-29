/**
 * Cotización service (browser client + RLS)
 * Table: `quotes`
 * Columns: id, customer_name, customer_email, customer_whatsapp, items,
 *          subtotal, tax, total, status, created_at, pdf_url
 */

import { createClientBrowser } from '@/lib/supabase/client-browser';
import type { Cotizacion, CotizacionDTO, QuoteStatus } from '@/lib/types';

const TABLE = 'quotes';

export function mapperCotizacion(dto: CotizacionDTO): Cotizacion {
  return {
    id: dto.id,
    customerName: dto.customer_name,
    customerEmail: dto.customer_email ?? undefined,
    customerWhatsapp: dto.customer_whatsapp ?? undefined,
    items: dto.items ?? [],
    subtotal: Number(dto.subtotal ?? 0),
    tax: Number(dto.tax ?? 0),
    total: Number(dto.total ?? 0),
    status: dto.status,
    createdAt: dto.created_at,
    pdfUrl: dto.pdf_url ?? undefined,
  };
}

/**
 * Listar cotizaciones (requiere sesión autenticada)
 */
export async function getCotizaciones({
  page = 1,
  pageSize = 20,
  status,
}: {
  page?: number;
  pageSize?: number;
  status?: QuoteStatus;
} = {}): Promise<{ data: Cotizacion[]; total: number }> {
  const supabase = createClientBrowser();

  let query = supabase
    .from(TABLE)
    .select('*', { count: 'exact' })
    .order('created_at', { ascending: false });

  if (status) {
    query = query.eq('status', status);
  }

  const from = (page - 1) * pageSize;
  const to = from + pageSize - 1;
  query = query.range(from, to);

  const { data, error, count } = await query;

  if (error) throw new Error(error.message);

  return {
    data: ((data ?? []) as CotizacionDTO[]).map(mapperCotizacion),
    total: count ?? 0,
  };
}

/**
 * Obtener una cotización por ID
 */
export async function getCotizacionById(id: string): Promise<Cotizacion | null> {
  const supabase = createClientBrowser();
  const { data, error } = await supabase
    .from(TABLE)
    .select('*')
    .eq('id', id)
    .maybeSingle();

  if (error) throw new Error(error.message);
  if (!data) return null;

  return mapperCotizacion(data as CotizacionDTO);
}

/**
 * Crear una nueva cotización (requiere sesión autenticada)
 */
export async function createCotizacion(
  cotizacion: Omit<Cotizacion, 'id' | 'createdAt'>
): Promise<Cotizacion> {
  const supabase = createClientBrowser();

  const { data, error } = await supabase
    .from(TABLE)
    .insert([
      {
        customer_name: cotizacion.customerName,
        customer_email: cotizacion.customerEmail ?? null,
        customer_whatsapp: cotizacion.customerWhatsapp ?? null,
        items: cotizacion.items,
        subtotal: cotizacion.subtotal,
        tax: cotizacion.tax,
        total: cotizacion.total,
        status: cotizacion.status,
        pdf_url: cotizacion.pdfUrl ?? null,
      },
    ])
    .select()
    .single();

  if (error) throw new Error(error.message);

  return mapperCotizacion(data as CotizacionDTO);
}

/**
 * Actualizar el estado de una cotización
 */
export async function updateCotizacionEstado(
  id: string,
  status: QuoteStatus,
  pdfUrl?: string
): Promise<Cotizacion> {
  const supabase = createClientBrowser();

  const { data, error } = await supabase
    .from(TABLE)
    .update({
      status,
      ...(pdfUrl ? { pdf_url: pdfUrl } : {}),
    })
    .eq('id', id)
    .select()
    .single();

  if (error) throw new Error(error.message);

  return mapperCotizacion(data as CotizacionDTO);
}

/**
 * Eliminar una cotización
 */
export async function deleteCotizacion(id: string): Promise<void> {
  const supabase = createClientBrowser();
  const { error } = await supabase.from(TABLE).delete().eq('id', id);

  if (error) throw new Error(error.message);
}
