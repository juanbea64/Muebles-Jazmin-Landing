/**
 * Admin Nuevo Proyecto
 */

import Link from 'next/link';
import { ProyectoForm } from '@/components/features/admin/ProyectoForm';

export default function AdminNuevoProyectoPage() {
  return (
    <div className="admin-page">
      <header className="admin-page-header">
        <div>
          <p className="admin-eyebrow">Portafolio</p>
          <h1 className="admin-page-title">Nuevo proyecto</h1>
        </div>
        <Link href="/admin/proyectos" className="admin-btn-secondary">
          Volver al listado
        </Link>
      </header>
      <ProyectoForm />
    </div>
  );
}
