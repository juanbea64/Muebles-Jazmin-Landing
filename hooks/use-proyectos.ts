'use client';

/**
 * Hooks para proyectos (portafolio público y CRUD del admin).
 * Todo el acceso a datos pasa por el cliente de navegador + RLS.
 */

import { useState, useCallback, useEffect } from 'react';
import type { Proyecto, PortafolioFiltros, PaginatedResponse } from '@/lib/types';
import {
  getProyectos,
  getProyectoById,
  createProyecto,
  updateProyecto,
  deleteProyecto,
} from '@/lib/services/supabase-proyectos.service';

function getErrorMessage(err: unknown, fallback: string): string {
  if (err instanceof Error && err.message) return err.message;
  return fallback;
}

export type NuevoProyectoInput = Omit<Proyecto, 'id' | 'createdAt' | 'updatedAt'>;

export function useProyectos({
  page = 1,
  pageSize = 12,
  filtros,
  soloPublicados = true,
}: {
  page?: number;
  pageSize?: number;
  filtros?: PortafolioFiltros;
  soloPublicados?: boolean;
} = {}) {
  const [data, setData] = useState<Proyecto[]>([]);
  const [total, setTotal] = useState(0);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [hasMore, setHasMore] = useState(false);
  const [reloadToken, setReloadToken] = useState(0);

  // Depender de primitivos evita bucles cuando el llamador pasa un objeto nuevo en cada render.
  const category = filtros?.category;
  const search = filtros?.search;

  useEffect(() => {
    let cancelled = false;

    async function load() {
      setLoading(true);
      setError(null);
      try {
        const result: PaginatedResponse<Proyecto> = await getProyectos({
          page,
          pageSize,
          filtros: { category, search },
          soloPublicados,
        });
        if (cancelled) return;
        setData(result.data);
        setTotal(result.total);
        setHasMore(result.hasMore);
      } catch (err: unknown) {
        if (cancelled) return;
        setError(getErrorMessage(err, 'Error al cargar proyectos'));
      } finally {
        if (!cancelled) setLoading(false);
      }
    }

    load();
    return () => {
      cancelled = true;
    };
  }, [page, pageSize, category, search, soloPublicados, reloadToken]);

  const refetch = useCallback(() => {
    setReloadToken((t) => t + 1);
  }, []);

  return { data, total, loading, error, hasMore, refetch };
}

export function useProyecto(id: string | null) {
  const [proyecto, setProyecto] = useState<Proyecto | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let cancelled = false;

    if (!id) {
      setProyecto(null);
      setLoading(false);
      return;
    }

    setLoading(true);
    setError(null);
    getProyectoById(id)
      .then((p) => {
        if (!cancelled) setProyecto(p);
      })
      .catch((err: unknown) => {
        if (!cancelled) setError(getErrorMessage(err, 'Error al cargar proyecto'));
      })
      .finally(() => {
        if (!cancelled) setLoading(false);
      });

    return () => {
      cancelled = true;
    };
  }, [id]);

  return { proyecto, loading, error };
}

export function useCreateProyecto() {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const create = useCallback(async (proyecto: NuevoProyectoInput) => {
    setLoading(true);
    setError(null);
    try {
      const created = await createProyecto(proyecto);
      return { success: true as const, data: created };
    } catch (err: unknown) {
      const msg = getErrorMessage(err, 'Error al crear proyecto');
      setError(msg);
      return { success: false as const, error: msg };
    } finally {
      setLoading(false);
    }
  }, []);

  return { create, loading, error };
}

export function useUpdateProyecto(id: string) {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const update = useCallback(
    async (proyecto: Partial<NuevoProyectoInput>) => {
      setLoading(true);
      setError(null);
      try {
        const updated = await updateProyecto(id, proyecto);
        return { success: true as const, data: updated };
      } catch (err: unknown) {
        const msg = getErrorMessage(err, 'Error al actualizar proyecto');
        setError(msg);
        return { success: false as const, error: msg };
      } finally {
        setLoading(false);
      }
    },
    [id]
  );

  return { update, loading, error };
}

export function useDeleteProyecto() {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const remove = useCallback(async (id: string) => {
    setLoading(true);
    setError(null);
    try {
      await deleteProyecto(id);
      return { success: true as const };
    } catch (err: unknown) {
      const msg = getErrorMessage(err, 'Error al eliminar proyecto');
      setError(msg);
      return { success: false as const, error: msg };
    } finally {
      setLoading(false);
    }
  }, []);

  return { remove, loading, error };
}
