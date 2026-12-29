'use client';

/**
 * MobileMenu
 * Menú de pantalla completa en tinta, con enlaces grandes en serif y contacto directo.
 */

import { useEffect } from 'react';
import Link from 'next/link';
import {
  NAV_LINKS,
  WHATSAPP_DEFAULT_MESSAGE,
  WHATSAPP_DISPLAY,
  BUSINESS_COVERAGE,
} from '@/lib/constants';
import { generateWhatsAppURL } from '@/lib/whatsapp';
import styles from './MobileMenu.module.css';

interface MobileMenuProps {
  isOpen: boolean;
  onClose: () => void;
}

export function MobileMenu({ isOpen, onClose }: MobileMenuProps) {
  useEffect(() => {
    if (!isOpen) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [isOpen, onClose]);

  const waUrl = generateWhatsAppURL(WHATSAPP_DEFAULT_MESSAGE);

  return (
    <div
      id="mobile-menu"
      className={`${styles.overlay} ${isOpen ? styles.open : ''}`}
      aria-hidden={!isOpen}
      role="dialog"
      aria-modal="true"
      aria-label="Menú de navegación"
    >
      <div className={styles.top}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/images/logo-jazmin-light.png"
          alt="Muebles Jazmín"
          width={520}
          height={142}
          className={styles.brandLogo}
        />
        <button type="button" className={styles.close} onClick={onClose} aria-label="Cerrar menú">
          Cerrar <span aria-hidden="true">✕</span>
        </button>
      </div>

      <nav className={styles.nav} aria-label="Navegación móvil">
        {NAV_LINKS.map((link, i) => (
          <Link
            key={link.href}
            href={link.href}
            className={styles.link}
            onClick={onClose}
            tabIndex={isOpen ? 0 : -1}
          >
            <span className={styles.linkIndex}>0{i + 1}</span>
            <span className={styles.linkLabel}>{link.label}</span>
            <span className={styles.linkArrow} aria-hidden="true">
              →
            </span>
          </Link>
        ))}
      </nav>

      <div className={styles.footer}>
        <p className={styles.note}>{BUSINESS_COVERAGE}</p>
        <a
          href={waUrl}
          target="_blank"
          rel="noopener noreferrer"
          className={styles.wa}
          tabIndex={isOpen ? 0 : -1}
        >
          Cotizar por WhatsApp · {WHATSAPP_DISPLAY}
        </a>
      </div>
    </div>
  );
}
