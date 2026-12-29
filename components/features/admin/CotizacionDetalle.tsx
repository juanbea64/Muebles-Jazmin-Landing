'use client';

/**
 * CotizacionDetalle
 * Vista de una cotización guardada: cambio de estado, envío por WhatsApp, PDF e impresión.
 */

import { useState } from 'react';
import Link from 'next/link';
import { useRouter, useSearchParams } from 'next/navigation';
import { useCotizacion } from '@/hooks/use-cotizaciones';
import { PdfExport } from '@/components/features/cotizacion/PdfExport';
import { CotizacionDoc } from './CotizacionDoc';
import {
  deleteCotizacion,
  updateCotizacionEstado,
} from '@/lib/services/supabase-cotizaciones.service';
import { formatCOP, QUOTE_STATUS_LABELS } from '@/lib/format';
import type { Cotizacion, QuoteStatus } from '@/lib/types';

function normalizeColombianPhone(raw: string): string {
  const digits = raw.replace(/\D/g, '');
  if (!digits) return '';
  if (digits.startsWith('57') && digits.length >= 12) return digits;
  if (digits.length === 10) return `57${digits}`;
  return digits;
}

function buildQuoteMessage(cotizacion: Cotizacion): string {
  const code = `COT-${cotizacion.id.slice(0, 8).toUpperCase()}`;
  const lines = cotizacion.items.map(
    (item) =>
      `• ${item.description} (${item.category}) x${item.quantity}: ${formatCOP(item.subtotal)}`
  );
  return [
    `Hola ${cotizacion.customerName}, te compartimos la cotización ${code} de Muebles Jazmín:`,
    '',
    ...lines,
    '',
    `Subtotal: ${formatCOP(cotizacion.subtotal)}`,
    `IVA (19%): ${formatCOP(cotizacion.tax)}`,
    `Total: ${formatCOP(cotizacion.total)}`,
    '',
    'Quedamos atentos para ajustar medidas, materiales o acabados.',
  ].join('\n');
}

export function CotizacionDetalle() {
  const searchParams = useSearchParams();
  const id = searchParams.get('id');
  const router = useRouter();

  const { cotizacion: loaded, loading, error } = useCotizacion(id);
  const [updated, setUpdated] = useState<Cotizacion | null>(null);
  const [busy, setBusy] = useState(false);
  const [actionError, setActionError] = useState<string | null>(null);

  const cotizacion = updated && updated.id === loaded?.id ? updated : loaded;

  if (!id) {
    return (
      <div className="admin-page admin-no-print">
        <div className="admin-error">Falta el identificador de la cotización.</div>
        <Link href="/admin/cotizaciones" className="admin-btn-secondary">
          Volver al listado
        </Link>
      </div>
    );
  }

  if (loading) {
    return (
      <div className="admin-page admin-no-print">
        <p className="admin-hint">Cargando cotización…</p>
      </div>
    );
  }

  if (error || !cotizacion) {
    return (
      <div className="admin-page admin-no-print">
        <div className="admin-error">{error ?? 'Cotización no encontrada.'}</div>
        <Link href="/admin/cotizaciones" className="admin-btn-secondary">
          Volver al listado
        </Link>
      </div>
    );
  }

  const handleStatusChange = async (status: QuoteStatus) => {
    setBusy(true);
    setActionError(null);
    try {
      const result = await updateCotizacionEstado(cotizacion.id, status);
      setUpdated(result);
    } catch (err: unknown) {
      setActionError(err instanceof Error ? err.message : 'No se pudo actualizar el estado.');
    } finally {
      setBusy(false);
    }
  };

  const handleSendWhatsApp = () => {
    const phone = normalizeColombianPhone(cotizacion.customerWhatsapp ?? '');
    if (!phone) {
      setActionError('La cotización no tiene un número de WhatsApp válido.');
      return;
    }
    const url = `https://wa.me/${phone}?text=${encodeURIComponent(buildQuoteMessage(cotizacion))}`;
    window.open(url, '_blank', 'noopener,noreferrer');
  };

  const handleDelete = async () => {
    const ok = window.confirm('¿Eliminar esta cotización? Esta acción no se puede deshacer.');
    if (!ok) return;
    setBusy(true);
    setActionError(null);
    try {
      await deleteCotizacion(cotizacion.id);
      router.push('/admin/cotizaciones');
    } catch (err: unknown) {
      setActionError(err instanceof Error ? err.message : 'No se pudo eliminar la cotización.');
      setBusy(false);
    }
  };

  return (
    <div className="admin-page">
      <header className="admin-page-header admin-no-print">
        <div>
          <p className="admin-eyebrow">Cotizador</p>
          <h1 className="admin-page-title">Cotización de {cotizacion.customerName}</h1>
        </div>
        <Link href="/admin/cotizaciones" className="admin-btn-secondary">
          Volver al listado
        </Link>
      </header>

      {actionError && (
        <div className="admin-error admin-no-print" role="alert">
          {actionError}
        </div>
      )}

      <div className="admin-detail-grid admin-no-print">
        <div className="admin-field">
          <label className="admin-label" htmlFor="detail-status">
            Estado de la cotización
          </label>
          <select
            id="detail-status"
            className="admin-input"
            value={cotizacion.status}
            onChange={(e) => handleStatusChange(e.target.value as QuoteStatus)}
            disabled={busy}
          >
            {(Object.keys(QUOTE_STATUS_LABELS) as QuoteStatus[]).map((s) => (
              <option key={s} value={s}>
                {QUOTE_STATUS_LABELS[s]}
              </option>
            ))}
          </select>
        </div>

        <div className="admin-detail-actions">
          <PdfExport onDownload={() => window.print()} label="Descargar PDF" />
          <button type="button" className="admin-btn-whatsapp" onClick={handleSendWhatsApp}>
            Enviar por WhatsApp al cliente
          </button>
          <button
            type="button"
            className="admin-btn-delete-outline"
            onClick={handleDelete}
            disabled={busy}
          >
            Eliminar cotización
          </button>
        </div>
      </div>

      <CotizacionDoc cotizacion={cotizacion} />
    </div>
  );
}
