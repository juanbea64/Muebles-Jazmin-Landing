'use client';

/**
 * Hooks para cotizaciones (admin).
 * Todo el acceso a datos pasa por el cliente de navegador + RLS.
 */

import { useState, useCallback, useEffect } from 'react';
import type { Cotizacion, QuoteStatus } from '@/lib/types';
import {
  getCotizaciones,
  getCotizacionById,
  createCotizacion,
  updateCotizacionEstado,
  deleteCotizacion,
} from '@/lib/services/supabase-cotizaciones.service';

function getErrorMessage(err: unknown, fallback: string): string {
  if (err instanceof Error && err.message) return err.message;
  return fallback;
}

export type NuevaCotizacionInput = Omit<Cotizacion, 'id' | 'createdAt'>;

export function useCotizaciones({
  page = 1,
  pageSize = 20,
  status,
}: {
  page?: number;
  pageSize?: number;
  status?: QuoteStatus;
} = {}) {
  const [data, setData] = useState<Cotizacion[]>([]);
  const [total, setTotal] = useState(0);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [reloadToken, setReloadToken] = useState(0);

  useEffect(() => {
    let cancelled = false;

    async function load() {
      setLoading(true);
      setError(null);
      try {
        const result = await getCotizaciones({ page, pageSize, status });
        if (cancelled) return;
        setData(result.data);
        setTotal(result.total);
      } catch (err: unknown) {
        if (cancelled) return;
        setError(getErrorMessage(err, 'Error al cargar cotizaciones'));
      } finally {
        if (!cancelled) setLoading(false);
      }
    }

    load();
    return () => {
      cancelled = true;
    };
  }, [page, pageSize, status, reloadToken]);

  const refetch = useCallback(() => {
    setReloadToken((t) => t + 1);
  }, []);

  return { data, total, loading, error, refetch };
}

export function useCotizacion(id: string | null) {
  const [cotizacion, setCotizacion] = useState<Cotizacion | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let cancelled = false;

    if (!id) {
      setCotizacion(null);
      setLoading(false);
      return;
    }

    setLoading(true);
    setError(null);
    getCotizacionById(id)
      .then((c) => {
        if (!cancelled) setCotizacion(c);
      })
      .catch((err: unknown) => {
        if (!cancelled) setError(getErrorMessage(err, 'Error al cargar cotización'));
      })
      .finally(() => {
        if (!cancelled) setLoading(false);
      });

    return () => {
      cancelled = true;
    };
  }, [id]);

  return { cotizacion, loading, error };
}

export function useCreateCotizacion() {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const create = useCallback(async (cotizacion: NuevaCotizacionInput) => {
    setLoading(true);
    setError(null);
    try {
      const created = await createCotizacion(cotizacion);
      return { success: true as const, data: created };
    } catch (err: unknown) {
      const msg = getErrorMessage(err, 'Error al crear cotización');
      setError(msg);
      return { success: false as const, error: msg };
    } finally {
      setLoading(false);
    }
  }, []);

  return { create, loading, error };
}

export function useUpdateCotizacionEstado() {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const update = useCallback(
    async (id: string, status: QuoteStatus, pdfUrl?: string) => {
      setLoading(true);
      setError(null);
      try {
        const updated = await updateCotizacionEstado(id, status, pdfUrl);
        return { success: true as const, data: updated };
      } catch (err: unknown) {
        const msg = getErrorMessage(err, 'Error al actualizar cotización');
        setError(msg);
        return { success: false as const, error: msg };
      } finally {
        setLoading(false);
      }
    },
    []
  );

  return { update, loading, error };
}

export function useDeleteCotizacion() {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const remove = useCallback(async (id: string) => {
    setLoading(true);
    setError(null);
    try {
      await deleteCotizacion(id);
      return { success: true as const };
    } catch (err: unknown) {
      const msg = getErrorMessage(err, 'Error al eliminar cotización');
      setError(msg);
      return { success: false as const, error: msg };
    } finally {
      setLoading(false);
    }
  }, []);

  return { remove, loading, error };
}
