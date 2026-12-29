/**
 * Footer · Taller Abierto
 * Bloque de cierre en tinta: marca, navegación, servicios y contacto.
 */

import Link from 'next/link';
import {
  BUSINESS_ADDRESS,
  BUSINESS_CITY,
  BUSINESS_COVERAGE,
  BUSINESS_HOURS,
  BUSINESS_NAME,
  BUSINESS_YEAR,
  WHATSAPP_DEFAULT_MESSAGE,
  WHATSAPP_DISPLAY,
  WHATSAPP_NUMBER,
} from '@/lib/constants';
import { generateWhatsAppURL } from '@/lib/whatsapp';
import styles from './Footer.module.css';

const SERVICIOS = [
  'Cocinas integrales',
  'Closets y vestidores',
  'Muros y muebles de TV',
  'Comedores y mesas',
  'Camas y cabeceros',
  'Estudios y oficinas',
];

export function Footer() {
  const waUrl = generateWhatsAppURL(WHATSAPP_DEFAULT_MESSAGE);

  return (
    <footer className={styles.footer} role="contentinfo">
      <div className={`container ${styles.inner}`}>
        <div className={styles.top}>
          <div className={styles.brandCol}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/images/logo-jazmin-light.png"
              alt={BUSINESS_NAME}
              width={520}
              height={142}
              className={styles.brandLogo}
              loading="lazy"
            />
            <p className={styles.tagline}>
              Diseñamos y fabricamos muebles a medida. Un taller, un equipo y más de
              veinte años de oficio.
            </p>
            <a href={waUrl} target="_blank" rel="noopener noreferrer" className={styles.wa}>
              Escríbenos por WhatsApp <span aria-hidden="true">↗</span>
            </a>
          </div>

          <div className={styles.col}>
            <p className={styles.colTitle}>Explora</p>
            <ul className={styles.list}>
              <li>
                <Link href="/">Inicio</Link>
              </li>
              <li>
                <Link href="/portafolio">Portafolio</Link>
              </li>
              <li>
                <Link href="/materiales">Materiales</Link>
              </li>
              <li>
                <Link href="/contacto">Contacto</Link>
              </li>
            </ul>
          </div>

          <div className={styles.col}>
            <p className={styles.colTitle}>Hacemos</p>
            <ul className={styles.list}>
              {SERVICIOS.map((servicio) => (
                <li key={servicio}>{servicio}</li>
              ))}
            </ul>
          </div>

          <div className={styles.col}>
            <p className={styles.colTitle}>Visítanos</p>
            <address className={styles.address}>
              <p>{BUSINESS_ADDRESS}</p>
              <p>{BUSINESS_CITY}</p>
            </address>
            <p className={styles.contactLine}>
              <a href={`tel:+${WHATSAPP_NUMBER}`}>{WHATSAPP_DISPLAY}</a>
            </p>
            <p className={styles.contactLine}>{BUSINESS_HOURS}</p>
            <p className={styles.contactLine}>{BUSINESS_COVERAGE}</p>
          </div>
        </div>

        <div className={styles.bottom}>
          <p>
            © {BUSINESS_YEAR} {BUSINESS_NAME} · Hecho en Bogotá, Colombia
          </p>
          <Link href="/admin/login" className={styles.adminLink}>
            Acceso administrador
          </Link>
        </div>
      </div>
    </footer>
  );
}
