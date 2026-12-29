'use client';

/**
 * Admin Cotizaciones
 * Listado de cotizaciones con filtro por estado y acciones.
 */

import { useState } from 'react';
import Link from 'next/link';
import { useCotizaciones } from '@/hooks/use-cotizaciones';
import { deleteCotizacion } from '@/lib/services/supabase-cotizaciones.service';
import { formatCOP, formatDateCO, QUOTE_STATUS_LABELS } from '@/lib/format';
import type { Cotizacion, QuoteStatus } from '@/lib/types';

const FILTERS: Array<{ value: QuoteStatus | 'all'; label: string }> = [
  { value: 'all', label: 'Todas' },
  { value: 'draft', label: 'Borradores' },
  { value: 'sent', label: 'Enviadas' },
  { value: 'accepted', label: 'Aceptadas' },
  { value: 'rejected', label: 'Rechazadas' },
];

const STATUS_CLASS: Record<QuoteStatus, string> = {
  draft: 'admin-badge-inactive',
  sent: 'admin-badge-info',
  accepted: 'admin-badge-active',
  rejected: 'admin-badge-danger',
};

export default function AdminCotizacionesPage() {
  const [filter, setFilter] = useState<QuoteStatus | 'all'>('all');
  const { data: cotizaciones, loading, error, refetch } = useCotizaciones({
    page: 1,
    pageSize: 100,
    status: filter === 'all' ? undefined : filter,
  });
  const [busyId, setBusyId] = useState<string | null>(null);
  const [actionError, setActionError] = useState<string | null>(null);

  const handleDelete = async (cotizacion: Cotizacion) => {
    const ok = window.confirm(
      `¿Eliminar la cotización de "${cotizacion.customerName}"? Esta acción no se puede deshacer.`
    );
    if (!ok) return;

    setBusyId(cotizacion.id);
    setActionError(null);
    try {
      await deleteCotizacion(cotizacion.id);
      refetch();
    } catch (err: unknown) {
      setActionError(err instanceof Error ? err.message : 'No se pudo eliminar la cotización.');
    } finally {
      setBusyId(null);
    }
  };

  return (
    <div className="admin-page">
      <header className="admin-page-header">
        <div>
          <p className="admin-eyebrow">Cotizador</p>
          <h1 className="admin-page-title">Cotizaciones</h1>
        </div>
        <Link href="/admin/cotizaciones/nueva" className="admin-btn-primary">
          + Nueva cotización
        </Link>
      </header>

      <div className="admin-filters" role="group" aria-label="Filtrar cotizaciones por estado">
        {FILTERS.map((f) => (
          <button
            key={f.value}
            type="button"
            className={`admin-filter-btn ${filter === f.value ? 'admin-filter-active' : ''}`}
            onClick={() => setFilter(f.value)}
            aria-pressed={filter === f.value}
          >
            {f.label}
          </button>
        ))}
      </div>

      {actionError && (
        <div className="admin-error" role="alert">
          {actionError}
        </div>
      )}

      {loading ? (
        <p className="admin-hint">Cargando cotizaciones…</p>
      ) : error ? (
        <div className="admin-error" role="alert">
          Error al cargar cotizaciones: {error}
          <button type="button" className="admin-btn-secondary" onClick={refetch}>
            Reintentar
          </button>
        </div>
      ) : cotizaciones.length === 0 ? (
        <div className="admin-empty">
          <p>No hay cotizaciones {filter === 'all' ? 'registradas' : 'con este estado'}.</p>
          <Link href="/admin/cotizaciones/nueva" className="admin-btn-primary">
            Crear una cotización
          </Link>
        </div>
      ) : (
        <div className="admin-table-wrap">
          <table className="admin-table">
            <thead>
              <tr>
                <th>Cliente</th>
                <th>WhatsApp</th>
                <th>Ítems</th>
                <th>Total</th>
                <th>Estado</th>
                <th>Fecha</th>
                <th>Acciones</th>
              </tr>
            </thead>
            <tbody>
              {cotizaciones.map((c) => {
                const busy = busyId === c.id;
                return (
                  <tr key={c.id}>
                    <td className="admin-cell">
                      <span className="admin-cell-strong">{c.customerName}</span>
                      {c.customerEmail && (
                        <span className="admin-cell-sub">{c.customerEmail}</span>
                      )}
                    </td>
                    <td className="admin-cell">{c.customerWhatsapp || '—'}</td>
                    <td className="admin-cell">{c.items.length}</td>
                    <td className="admin-cell admin-cell-strong">{formatCOP(c.total)}</td>
                    <td className="admin-cell">
                      <span className={`admin-badge ${STATUS_CLASS[c.status] ?? 'admin-badge-inactive'}`}>
                        {QUOTE_STATUS_LABELS[c.status] ?? c.status}
                      </span>
                    </td>
                    <td className="admin-cell">{formatDateCO(c.createdAt)}</td>
                    <td className="admin-cell admin-actions-cell">
                      <Link href={`/admin/cotizaciones/ver?id=${c.id}`} className="admin-btn-edit">
                        Ver / PDF
                      </Link>
                      <button
                        type="button"
                        className="admin-btn-delete"
                        onClick={() => handleDelete(c)}
                        disabled={busy}
                      >
                        {busy ? '…' : 'Eliminar'}
                      </button>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
