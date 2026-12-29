'use client';

/**
 * ProyectoEditor
 * Carga un proyecto por `?id=` y muestra el formulario de edición.
 */

import Link from 'next/link';
import { useSearchParams } from 'next/navigation';
import { useProyecto } from '@/hooks/use-proyectos';
import { ProyectoForm } from './ProyectoForm';

export function ProyectoEditor() {
  const searchParams = useSearchParams();
  const id = searchParams.get('id');
  const { proyecto, loading, error } = useProyecto(id);

  if (!id) {
    return (
      <div className="admin-page">
        <div className="admin-error">Falta el identificador del proyecto.</div>
        <Link href="/admin/proyectos" className="admin-btn-secondary">
          Volver al listado
        </Link>
      </div>
    );
  }

  if (loading) {
    return (
      <div className="admin-page">
        <p className="admin-hint">Cargando proyecto…</p>
      </div>
    );
  }

  if (error || !proyecto) {
    return (
      <div className="admin-page">
        <div className="admin-error">{error ?? 'Proyecto no encontrado.'}</div>
        <Link href="/admin/proyectos" className="admin-btn-secondary">
          Volver al listado
        </Link>
      </div>
    );
  }

  return (
    <div className="admin-page">
      <header className="admin-page-header">
        <div>
          <p className="admin-eyebrow">Portafolio</p>
          <h1 className="admin-page-title">Editar proyecto</h1>
        </div>
        <Link href="/admin/proyectos" className="admin-btn-secondary">
          Volver al listado
        </Link>
      </header>
      <ProyectoForm initial={proyecto} />
    </div>
  );
}
