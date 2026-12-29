/**
 * CtaBand
 * Banda de cierre reutilizable (home, portafolio, materiales): terracota, titular serif y WhatsApp.
 */

import Link from 'next/link';
import { WHATSAPP_DEFAULT_MESSAGE, WHATSAPP_DISPLAY } from '@/lib/constants';
import { generateWhatsAppURL } from '@/lib/whatsapp';
import { Reveal } from '@/components/site/Reveal';
import styles from './CtaBand.module.css';

interface CtaBandProps {
  title: React.ReactNode;
  text: string;
  whatsappMessage?: string;
  secondaryHref?: string;
  secondaryLabel?: string;
}

export function CtaBand({
  title,
  text,
  whatsappMessage = WHATSAPP_DEFAULT_MESSAGE,
  secondaryHref,
  secondaryLabel,
}: CtaBandProps) {
  const waUrl = generateWhatsAppURL(whatsappMessage);

  return (
    <section className={styles.band} aria-label="Cotiza tu proyecto">
      <div className={`container ${styles.inner}`}>
        <Reveal className={styles.copy}>
          <p className={styles.eyebrow}>Hablemos de tu proyecto</p>
          <h2 className={styles.title}>{title}</h2>
          <p className={styles.text}>{text}</p>
        </Reveal>

        <Reveal delay={0.12} className={styles.actions}>
          <a
            href={waUrl}
            target="_blank"
            rel="noopener noreferrer"
            className={styles.primary}
          >
            Escribir por WhatsApp <span aria-hidden="true">↗</span>
          </a>
          {secondaryHref && secondaryLabel && (
            <Link href={secondaryHref} className={styles.secondary}>
              {secondaryLabel} <span aria-hidden="true">→</span>
            </Link>
          )}
          <p className={styles.phone}>{WHATSAPP_DISPLAY} · Respuesta el mismo día hábil</p>
        </Reveal>
      </div>
    </section>
  );
}
