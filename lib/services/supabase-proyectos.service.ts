/**
 * Proyecto service (browser client + RLS)
 * Table: `projects`
 * Columns: id, title, description, category, location, images, sketches,
 *          created_at, updated_at, published
 */

import { createClientBrowser } from '@/lib/supabase/client-browser';
import type { Proyecto, ProyectoDTO, PaginatedResponse, PortafolioFiltros } from '@/lib/types';

const TABLE = 'projects';

export function mapperProyecto(dto: ProyectoDTO): Proyecto {
  return {
    id: dto.id,
    title: dto.title,
    description: dto.description,
    category: dto.category,
    location: dto.location,
    images: dto.images ?? [],
    sketches: dto.sketches ?? [],
    createdAt: dto.created_at,
    updatedAt: dto.updated_at,
    published: dto.published,
  };
}

/**
 * Listar proyectos publicados (público) o todos (admin autenticado)
 */
export async function getProyectos({
  page = 1,
  pageSize = 12,
  filtros,
  soloPublicados = true,
}: {
  page?: number;
  pageSize?: number;
  filtros?: PortafolioFiltros;
  soloPublicados?: boolean;
} = {}): Promise<PaginatedResponse<Proyecto>> {
  const supabase = createClientBrowser();

  let query = supabase.from(TABLE).select('*', { count: 'exact' });

  if (soloPublicados) {
    query = query.eq('published', true);
  }

  if (filtros?.category) {
    query = query.eq('category', filtros.category);
  }

  if (filtros?.search) {
    query = query.ilike('title', `%${filtros.search}%`);
  }

  const from = (page - 1) * pageSize;
  const to = from + pageSize - 1;
  query = query.range(from, to).order('created_at', { ascending: false });

  const { data, error, count } = await query;

  if (error) throw new Error(error.message);

  return {
    data: ((data ?? []) as ProyectoDTO[]).map(mapperProyecto),
    total: count ?? 0,
    page,
    pageSize,
    hasMore: (count ?? 0) > page * pageSize,
  };
}

/**
 * Obtener un proyecto por ID
 */
export async function getProyectoById(id: string): Promise<Proyecto | null> {
  const supabase = createClientBrowser();
  const { data, error } = await supabase
    .from(TABLE)
    .select('*')
    .eq('id', id)
    .maybeSingle();

  if (error) throw new Error(error.message);
  if (!data) return null;

  return mapperProyecto(data as ProyectoDTO);
}

/**
 * Crear un nuevo proyecto (requiere sesión autenticada)
 */
export async function createProyecto(
  proyecto: Omit<Proyecto, 'id' | 'createdAt' | 'updatedAt'>
): Promise<Proyecto> {
  const supabase = createClientBrowser();

  const { data, error } = await supabase
    .from(TABLE)
    .insert([
      {
        title: proyecto.title,
        description: proyecto.description,
        category: proyecto.category,
        location: proyecto.location,
        images: proyecto.images,
        sketches: proyecto.sketches,
        published: proyecto.published,
      },
    ])
    .select()
    .single();

  if (error) throw new Error(error.message);

  return mapperProyecto(data as ProyectoDTO);
}

/**
 * Actualizar un proyecto existente (requiere sesión autenticada)
 */
export async function updateProyecto(
  id: string,
  proyecto: Partial<Omit<Proyecto, 'id' | 'createdAt' | 'updatedAt'>>
): Promise<Proyecto> {
  const supabase = createClientBrowser();

  const { data, error } = await supabase
    .from(TABLE)
    .update({
      ...proyecto,
      updated_at: new Date().toISOString(),
    })
    .eq('id', id)
    .select()
    .single();

  if (error) throw new Error(error.message);

  return mapperProyecto(data as ProyectoDTO);
}

/**
 * Eliminar un proyecto (requiere sesión autenticada)
 */
export async function deleteProyecto(id: string): Promise<void> {
  const supabase = createClientBrowser();
  const { error } = await supabase.from(TABLE).delete().eq('id', id);

  if (error) throw new Error(error.message);
}
