'use client';

/**
 * Admin Proyectos
 * Listado de todos los proyectos (publicados y borradores) con acciones de publicar y eliminar.
 */

import { useState } from 'react';
import Link from 'next/link';
import { useProyectos } from '@/hooks/use-proyectos';
import { updateProyecto, deleteProyecto } from '@/lib/services/supabase-proyectos.service';
import { formatDateCO } from '@/lib/format';
import type { Proyecto } from '@/lib/types';

export default function AdminProyectosPage() {
  const { data: proyectos, loading, error, refetch } = useProyectos({
    page: 1,
    pageSize: 100,
    soloPublicados: false,
  });
  const [busyId, setBusyId] = useState<string | null>(null);
  const [actionError, setActionError] = useState<string | null>(null);

  const handleTogglePublish = async (proyecto: Proyecto) => {
    setBusyId(proyecto.id);
    setActionError(null);
    try {
      await updateProyecto(proyecto.id, { published: !proyecto.published });
      refetch();
    } catch (err: unknown) {
      setActionError(err instanceof Error ? err.message : 'No se pudo actualizar el proyecto.');
    } finally {
      setBusyId(null);
    }
  };

  const handleDelete = async (proyecto: Proyecto) => {
    const ok = window.confirm(
      `¿Eliminar el proyecto "${proyecto.title}"? Esta acción no se puede deshacer.`
    );
    if (!ok) return;

    setBusyId(proyecto.id);
    setActionError(null);
    try {
      await deleteProyecto(proyecto.id);
      refetch();
    } catch (err: unknown) {
      setActionError(err instanceof Error ? err.message : 'No se pudo eliminar el proyecto.');
    } finally {
      setBusyId(null);
    }
  };

  return (
    <div className="admin-page">
      <header className="admin-page-header">
        <div>
          <p className="admin-eyebrow">Portafolio</p>
          <h1 className="admin-page-title">Proyectos</h1>
        </div>
        <Link href="/admin/proyectos/nuevo" className="admin-btn-primary">
          + Nuevo proyecto
        </Link>
      </header>

      {actionError && (
        <div className="admin-error" role="alert">
          {actionError}
        </div>
      )}

      {loading ? (
        <p className="admin-hint">Cargando proyectos…</p>
      ) : error ? (
        <div className="admin-error" role="alert">
          {error.toLowerCase().includes('permission denied for table projects') ? (
            <div>
              <strong>Supabase no está dando permiso para leer los proyectos.</strong>
              <p>
                En Supabase, abre <strong>SQL Editor</strong>, ejecuta el contenido de{' '}
                <code>supabase/setup.sql</code> y luego vuelve a intentar. Esto configura los
                permisos de lectura y edición para los roles públicos y autenticados.
              </p>
            </div>
          ) : (
            <>Error al cargar proyectos: {error}</>
          )}
          <button type="button" className="admin-btn-secondary" onClick={refetch}>
            Reintentar
          </button>
        </div>
      ) : proyectos.length === 0 ? (
        <div className="admin-empty">
          <p>Todavía no hay proyectos.</p>
          <Link href="/admin/proyectos/nuevo" className="admin-btn-primary">
            Crear el primer proyecto
          </Link>
        </div>
      ) : (
        <div className="admin-table-wrap">
          <table className="admin-table">
            <thead>
              <tr>
                <th>Portada</th>
                <th>Título</th>
                <th>Categoría</th>
                <th>Ubicación</th>
                <th>Estado</th>
                <th>Fecha</th>
                <th>Acciones</th>
              </tr>
            </thead>
            <tbody>
              {proyectos.map((p) => {
                const busy = busyId === p.id;
                return (
                  <tr key={p.id}>
                    <td className="admin-cell-img">
                      {p.images[0] ? (
                        // eslint-disable-next-line @next/next/no-img-element
                        <img src={p.images[0]} alt={p.title} className="admin-thumb" />
                      ) : (
                        <div className="admin-thumb admin-thumb-empty">Sin foto</div>
                      )}
                    </td>
                    <td className="admin-cell">
                      <span className="admin-cell-strong">{p.title}</span>
                      <span className="admin-cell-sub">{p.images.length} fotos</span>
                    </td>
                    <td className="admin-cell">
                      <span className="admin-chip">{p.category}</span>
                    </td>
                    <td className="admin-cell">{p.location}</td>
                    <td className="admin-cell">
                      <span
                        className={`admin-badge ${
                          p.published ? 'admin-badge-active' : 'admin-badge-inactive'
                        }`}
                      >
                        {p.published ? 'Publicado' : 'Borrador'}
                      </span>
                    </td>
                    <td className="admin-cell">{formatDateCO(p.createdAt)}</td>
                    <td className="admin-cell admin-actions-cell">
                      <Link
                        href={`/admin/proyectos/editar?id=${p.id}`}
                        className="admin-btn-edit"
                      >
                        Editar
                      </Link>
                      <button
                        type="button"
                        className="admin-btn-mini"
                        onClick={() => handleTogglePublish(p)}
                        disabled={busy}
                      >
                        {p.published ? 'Despublicar' : 'Publicar'}
                      </button>
                      <button
                        type="button"
                        className="admin-btn-delete"
                        onClick={() => handleDelete(p)}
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
