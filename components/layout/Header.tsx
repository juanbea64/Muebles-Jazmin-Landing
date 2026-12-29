'use client';

/**
 * Header · Taller Abierto
 * Fijo en la parte superior. Transparente sobre el hero; al hacer scroll suma fondo papel y una línea fina.
 */

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { NAV_LINKS, WHATSAPP_DEFAULT_MESSAGE, WHATSAPP_DISPLAY } from '@/lib/constants';
import { generateWhatsAppURL } from '@/lib/whatsapp';
import { MobileMenu } from './MobileMenu';
import styles from './Header.module.css';

export function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 24);
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setIsMenuOpen(false);
  }, [pathname]);

  const waUrl = generateWhatsAppURL(WHATSAPP_DEFAULT_MESSAGE);

  const isActive = (href: string) =>
    href === '/' ? pathname === '/' : pathname.startsWith(href);

  return (
    <header
      className={`${styles.header} ${isScrolled ? styles.scrolled : ''} ${
        isMenuOpen ? styles.menuOpen : ''
      }`}
    >
      <div className={`container ${styles.inner}`}>
        <Link href="/" className={styles.brand} aria-label="Muebles Jazmín — Inicio">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/images/logo-jazmin.png"
            alt=""
            width={520}
            height={142}
            className={styles.brandLogo}
          />
          <span className={styles.brandTag}>Taller de muebles a medida</span>
        </Link>

        <nav className={styles.nav} aria-label="Navegación principal">
          {NAV_LINKS.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={`${styles.navLink} ${isActive(link.href) ? styles.navLinkActive : ''}`}
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <div className={styles.actions}>
          <a
            href={waUrl}
            target="_blank"
            rel="noopener noreferrer"
            className={styles.cta}
            aria-label={`Cotizar por WhatsApp al ${WHATSAPP_DISPLAY}`}
          >
            Cotizar por WhatsApp
            <span aria-hidden="true">↗</span>
          </a>

          <button
            type="button"
            className={styles.menuToggle}
            onClick={() => setIsMenuOpen(true)}
            aria-label="Abrir menú"
            aria-expanded={isMenuOpen}
            aria-controls="mobile-menu"
          >
            <span className={styles.menuLabel}>Menú</span>
            <span className={styles.menuLines} aria-hidden="true">
              <span />
              <span />
            </span>
          </button>
        </div>
      </div>

      <MobileMenu isOpen={isMenuOpen} onClose={() => setIsMenuOpen(false)} />
    </header>
  );
}
