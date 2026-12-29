/**
 * Admin root layout
 * No incluye el header/footer público. Cada página del panel protegido
 * vive bajo (panel) y comparte el guard de sesión en cliente.
 */

import type { Metadata } from 'next';
import './admin.css';

export const metadata: Metadata = {
  title: {
    default: 'Panel administrativo',
    template: '%s | Admin · Muebles Jazmín',
  },
  robots: {
    index: false,
    follow: false,
  },
};

export default function AdminRootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return <div className="admin-root">{children}</div>;
}
