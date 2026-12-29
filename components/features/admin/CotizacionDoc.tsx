/**
 * CotizacionDoc
 * Documento imprimible de cotización (también se usa como vista previa en pantalla).
 * El PDF se genera con el diálogo de impresión del navegador (Guardar como PDF).
 */

import type { Cotizacion } from '@/lib/types';
import { formatCOP, formatDateCO, QUOTE_STATUS_LABELS } from '@/lib/format';
import { BUSINESS_ADDRESS, BUSINESS_NAME, WHATSAPP_NUMBER } from '@/lib/constants';

interface CotizacionDocProps {
  cotizacion: Pick<
    Cotizacion,
    | 'id'
    | 'customerName'
    | 'customerEmail'
    | 'customerWhatsapp'
    | 'items'
    | 'subtotal'
    | 'tax'
    | 'total'
    | 'status'
    | 'createdAt'
  >;
}

const PHONE_DISPLAY = `+57 ${WHATSAPP_NUMBER.slice(2, 5)} ${WHATSAPP_NUMBER.slice(5)}`;

export function CotizacionDoc({ cotizacion }: CotizacionDocProps) {
  const isDraft = cotizacion.id === 'nueva';
  const code = isDraft ? 'Borrador' : `COT-${cotizacion.id.slice(0, 8).toUpperCase()}`;

  return (
    <article className="admin-doc admin-print-area" aria-label="Documento de cotización">
      <header className="admin-doc-head">
        <div>
          <p className="admin-doc-brand">{BUSINESS_NAME}</p>
          <p className="admin-doc-tagline">Muebles a medida · Taller de carpintería</p>
        </div>
        <div className="admin-doc-meta">
          <p className="admin-doc-code">Cotización {code}</p>
          <p>Fecha: {formatDateCO(cotizacion.createdAt)}</p>
          <p>Estado: {QUOTE_STATUS_LABELS[cotizacion.status] ?? cotizacion.status}</p>
        </div>
      </header>

      <section className="admin-doc-client">
        <div>
          <p className="admin-doc-label">Cliente</p>
          <p className="admin-doc-strong">{cotizacion.customerName || 'Sin nombre'}</p>
        </div>
        <div>
          <p className="admin-doc-label">WhatsApp</p>
          <p>{cotizacion.customerWhatsapp || '—'}</p>
        </div>
        <div>
          <p className="admin-doc-label">Correo</p>
          <p>{cotizacion.customerEmail || '—'}</p>
        </div>
      </section>

      <table className="admin-doc-table">
        <thead>
          <tr>
            <th>Descripción</th>
            <th>Categoría</th>
            <th className="num">Cant.</th>
            <th className="num">Valor unitario</th>
            <th className="num">Subtotal</th>
          </tr>
        </thead>
        <tbody>
          {cotizacion.items.length === 0 ? (
            <tr>
              <td colSpan={5} className="admin-doc-empty">
                Sin ítems todavía.
              </td>
            </tr>
          ) : (
            cotizacion.items.map((item) => (
              <tr key={item.id}>
                <td>{item.description}</td>
                <td>{item.category}</td>
                <td className="num">{item.quantity}</td>
                <td className="num">{formatCOP(item.unitPrice)}</td>
                <td className="num">{formatCOP(item.subtotal)}</td>
              </tr>
            ))
          )}
        </tbody>
      </table>

      <section className="admin-doc-totals">
        <div>
          <p className="admin-doc-label">Notas</p>
          <p className="admin-doc-note">
            Precios sujetos a cambios según medidas finales y disponibilidad de materiales.
            Vigencia de la cotización: 15 días calendario.
          </p>
        </div>
        <div className="admin-doc-totals-box">
          <div>
            <span>Subtotal</span>
            <span>{formatCOP(cotizacion.subtotal)}</span>
          </div>
          <div>
            <span>IVA (19%)</span>
            <span>{formatCOP(cotizacion.tax)}</span>
          </div>
          <div className="admin-doc-total">
            <span>Total</span>
            <span>{formatCOP(cotizacion.total)}</span>
          </div>
        </div>
      </section>

      <footer className="admin-doc-foot">
        <p>{BUSINESS_NAME} · {BUSINESS_ADDRESS} · Bogotá, Colombia</p>
        <p>WhatsApp / Teléfono: {PHONE_DISPLAY}</p>
      </footer>
    </article>
  );
}
