/**
 * Admin Ver Cotización
 * Página estática que lee ?id= en cliente (compatible con export estático).
 */

import { Suspense } from 'react';
import { CotizacionDetalle } from '@/components/features/admin/CotizacionDetalle';

export default function AdminVerCotizacionPage() {
  return (
    <Suspense
      fallback={
        <div className="admin-page">
          <p className="admin-hint">Cargando cotización…</p>
        </div>
      }
    >
      <CotizacionDetalle />
    </Suspense>
  );
}
