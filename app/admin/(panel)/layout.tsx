'use client';

/**
 * Panel protegido
 * Guard de sesión en cliente (compatible con export estático).
 * Mientras no haya sesión redirige a /admin/login.
 */

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { useAuth } from '@/hooks/use-auth';

const NAV = [
  { href: '/admin/proyectos', label: 'Proyectos' },
  { href: '/admin/cotizaciones', label: 'Cotizaciones' },
];

export default function AdminPanelLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  const { user, loading, signOut } = useAuth();
  const router = useRouter();
  const pathname = usePathname();
  const [closing, setClosing] = useState(false);

  useEffect(() => {
    if (!loading && !user) {
      router.replace('/admin/login');
    }
  }, [loading, user, router]);

  const handleSignOut = async () => {
    setClosing(true);
    await signOut();
    router.replace('/admin/login');
  };

  if (loading || !user) {
    return (
      <div className="admin-guard" role="status">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/images/logo-jazmin-mark.png"
          alt=""
          width={48}
          height={48}
          className="admin-guard-mark"
        />
        <p>Verificando sesión…</p>
      </div>
    );
  }

  return (
    <div className="admin-layout">
      <aside className="admin-sidebar">
        <div className="admin-brand">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/images/logo-jazmin-light.png"
            alt="Muebles Jazmín"
            width={520}
            height={142}
            className="admin-brand-logo"
          />
          <small>Panel administrativo</small>
        </div>

        <nav className="admin-nav" aria-label="Navegación del panel">
          {NAV.map((item) => {
            const active = pathname === item.href || pathname.startsWith(`${item.href}/`);
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`admin-nav-link ${active ? 'admin-nav-link-active' : ''}`}
              >
                {item.label}
              </Link>
            );
          })}
          <Link href="/" className="admin-nav-link" target="_blank" rel="noopener noreferrer">
            Ver sitio ↗
          </Link>
        </nav>

        <div className="admin-user">
          <p className="admin-user-email" title={user.email ?? ''}>
            {user.email}
          </p>
          <button
            type="button"
            className="admin-logout"
            onClick={handleSignOut}
            disabled={closing}
          >
            {closing ? 'Cerrando…' : 'Cerrar sesión'}
          </button>
        </div>
      </aside>

      <main className="admin-main">{children}</main>
    </div>
  );
}
