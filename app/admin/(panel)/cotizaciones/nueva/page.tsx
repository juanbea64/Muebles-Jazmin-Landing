'use client';

/**
 * Admin Nueva Cotización
 * Formulario controlado: datos del cliente, ítems, IVA 19%, vista previa imprimible y guardado.
 */

import { useMemo, useState, type FormEvent } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { useCreateCotizacion } from '@/hooks/use-cotizaciones';
import { CotizacionForm } from '@/components/features/cotizacion/CotizacionForm';
import { PdfExport } from '@/components/features/cotizacion/PdfExport';
import { CotizacionDoc } from '@/components/features/admin/CotizacionDoc';
import { cotizacionSchema } from '@/lib/validations/cotizacion.schema';
import type { ItemCotizacion, QuoteStatus } from '@/lib/types';

const TAX_RATE = 0.19;

export default function AdminNuevaCotizacionPage() {
  const router = useRouter();
  const { create, loading } = useCreateCotizacion();

  const [customerName, setCustomerName] = useState('');
  const [customerEmail, setCustomerEmail] = useState('');
  const [customerWhatsapp, setCustomerWhatsapp] = useState('');
  const [status, setStatus] = useState<QuoteStatus>('draft');
  const [items, setItems] = useState<ItemCotizacion[]>([]);
  const [error, setError] = useState<string | null>(null);

  const subtotal = useMemo(() => items.reduce((sum, i) => sum + i.subtotal, 0), [items]);
  const tax = Math.round(subtotal * TAX_RATE);
  const total = subtotal + tax;

  const handleAdd = (item: ItemCotizacion) => {
    setItems((prev) => [...prev, item]);
  };

  const handleRemove = (id: string) => {
    setItems((prev) => prev.filter((i) => i.id !== id));
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setError(null);

    const parsed = cotizacionSchema.safeParse({
      customerName,
      customerEmail,
      customerWhatsapp,
      items,
      subtotal,
      tax,
      total,
      status,
    });

    if (!parsed.success) {
      setError(parsed.error.issues[0]?.message ?? 'Revisa los datos de la cotización.');
      return;
    }

    const result = await create(parsed.data);
    if (result.success) {
      router.push(`/admin/cotizaciones/ver?id=${result.data.id}`);
    } else {
      setError(result.error ?? 'No se pudo guardar la cotización.');
    }
  };

  const draftDoc = {
    id: 'nueva',
    customerName,
    customerEmail,
    customerWhatsapp,
    items,
    subtotal,
    tax,
    total,
    status,
    createdAt: new Date().toISOString(),
  };

  return (
    <div className="admin-page">
      <header className="admin-page-header admin-no-print">
        <div>
          <p className="admin-eyebrow">Cotizador</p>
          <h1 className="admin-page-title">Nueva cotización</h1>
        </div>
        <Link href="/admin/cotizaciones" className="admin-btn-secondary">
          Volver al listado
        </Link>
      </header>

      <div className="admin-cotizacion-wrap admin-no-print">
        <form onSubmit={handleSubmit} className="admin-form" noValidate>
          {error && (
            <div className="admin-error" role="alert">
              {error}
            </div>
          )}

          <div className="admin-form-grid">
            <div className="admin-field">
              <label className="admin-label" htmlFor="quote-customer">
                Nombre del cliente *
              </label>
              <input
                id="quote-customer"
                className="admin-input"
                type="text"
                placeholder="Ej: Laura Gómez"
                value={customerName}
                onChange={(e) => setCustomerName(e.target.value)}
                required
              />
            </div>
            <div className="admin-field">
              <label className="admin-label" htmlFor="quote-whatsapp">
                WhatsApp *
              </label>
              <input
                id="quote-whatsapp"
                className="admin-input"
                type="tel"
                placeholder="Ej: 314 000 0000"
                value={customerWhatsapp}
                onChange={(e) => setCustomerWhatsapp(e.target.value)}
                required
              />
            </div>
          </div>

          <div className="admin-form-grid">
            <div className="admin-field">
              <label className="admin-label" htmlFor="quote-email">
                Correo electrónico <small>(opcional)</small>
              </label>
              <input
                id="quote-email"
                className="admin-input"
                type="email"
                placeholder="cliente@correo.com"
                value={customerEmail}
                onChange={(e) => setCustomerEmail(e.target.value)}
              />
            </div>
            <div className="admin-field">
              <label className="admin-label" htmlFor="quote-status">
                Estado
              </label>
              <select
                id="quote-status"
                className="admin-input"
                value={status}
                onChange={(e) => setStatus(e.target.value as QuoteStatus)}
              >
                <option value="draft">Borrador</option>
                <option value="sent">Enviada</option>
                <option value="accepted">Aceptada</option>
                <option value="rejected">Rechazada</option>
              </select>
            </div>
          </div>

          <CotizacionForm items={items} onAdd={handleAdd} onRemove={handleRemove} />

          <div className="admin-form-actions">
            <button
              type="submit"
              className="admin-btn-primary"
              disabled={loading || items.length === 0}
            >
              {loading ? 'Guardando…' : 'Guardar cotización'}
            </button>
            <PdfExport
              onDownload={() => window.print()}
              disabled={items.length === 0}
              className="admin-btn-print-inline"
              label="Imprimir / PDF (sin guardar)"
            />
          </div>
        </form>

        <aside className="admin-doc-preview">
          <p className="admin-preview-label">Vista previa del documento</p>
          <CotizacionDoc cotizacion={draftDoc} />
        </aside>
      </div>
    </div>
  );
}
