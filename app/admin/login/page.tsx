/**
 * Admin Login
 * Client Component: autenticación con Supabase Auth (cliente de navegador).
 */

'use client';

import { useEffect, useState, type FormEvent } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { useAuth } from '@/hooks/use-auth';

export default function AdminLoginPage() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [formError, setFormError] = useState<string | null>(null);
  const { user, loading, signIn } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (!loading && user) {
      router.replace('/admin/proyectos');
    }
  }, [loading, user, router]);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    setFormError(null);
    const result = await signIn(email.trim(), password);
    setSubmitting(false);
    if (result.success) {
      router.replace('/admin/proyectos');
    } else {
      setFormError(result.error ?? 'No fue posible iniciar sesión.');
    }
  };

  return (
    <div className="admin-login-page">
      <div className="admin-login-card">
        <Link href="/" className="admin-login-back">
          ← Volver al sitio
        </Link>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/images/logo-jazmin.png"
          alt="Muebles Jazmín"
          width={520}
          height={142}
          className="admin-login-logo"
        />
        <p className="admin-login-brand">Taller · Administración</p>
        <h1 className="admin-login-title">Panel administrativo</h1>
        <p className="admin-login-sub">
          Gestiona los proyectos del portafolio y las cotizaciones del taller.
        </p>

        {formError && (
          <div className="admin-login-error" role="alert">
            {formError}
          </div>
        )}

        <form onSubmit={handleSubmit} className="admin-login-form">
          <div className="admin-field">
            <label className="admin-label" htmlFor="login-email">
              Correo electrónico
            </label>
            <input
              id="login-email"
              className="admin-input"
              type="email"
              autoComplete="email"
              placeholder="admin@mueblesjazmin.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>
          <div className="admin-field">
            <label className="admin-label" htmlFor="login-password">
              Contraseña
            </label>
            <input
              id="login-password"
              className="admin-input"
              type="password"
              autoComplete="current-password"
              placeholder="••••••••"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
          </div>
          <button type="submit" className="admin-btn" disabled={submitting || loading}>
            {submitting ? 'Ingresando…' : 'Ingresar al panel'}
          </button>
        </form>

        <p className="admin-login-footer">
          El acceso está restringido al equipo del taller. Si necesitas una cuenta,
          contacta al administrador.
        </p>
      </div>
    </div>
  );
}
