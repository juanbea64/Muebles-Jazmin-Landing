/**
 * Admin Editar Proyecto
 * Página estática que lee ?id= en cliente (compatible con export estático).
 */

import { Suspense } from 'react';
import { ProyectoEditor } from '@/components/features/admin/ProyectoEditor';

export default function AdminEditarProyectoPage() {
  return (
    <Suspense
      fallback={
        <div className="admin-page">
          <p className="admin-hint">Cargando proyecto…</p>
        </div>
      }
    >
      <ProyectoEditor />
    </Suspense>
  );
}
