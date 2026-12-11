'use client';

/**
 * Footer Component
 * Site footer with contact information and branding
 * Client Component (uses animations)
 */

import Link from 'next/link';
import Image from 'next/image';
import { motion } from 'framer-motion';
import { BUSINESS_NAME, BUSINESS_ADDRESS, BUSINESS_YEAR, WHATSAPP_NUMBER } from '@/lib/constants';
import styles from './Footer.module.css';

export function Footer() {
  const formattedPhone = `+57 ${WHATSAPP_NUMBER.slice(2, 5)} ${WHATSAPP_NUMBER.slice(5)}`;

  return (
    <motion.footer
      className={styles.footer}
      role="contentinfo"
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6 }}
    >
      <div className={styles.footerContainer}>
        <motion.div
          className={styles.footerLeft}
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.1 }}
        >
          <div className={styles.footerItem}>
            <div className={styles.label}>Estamos ubicados</div>
            <div className={styles.text}>{BUSINESS_ADDRESS}</div>
          </div>
        </motion.div>

        <motion.div
          className={styles.footerCenter}
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.2 }}
        >
          <Link href="/" className={styles.footerLogo} aria-label={BUSINESS_NAME}>
            <Image
              src="/images/logo.png"
              alt={BUSINESS_NAME}
              width={100}
              height={35}
            />
          </Link>
          <div className={styles.copyright}>
            © {BUSINESS_YEAR} {BUSINESS_NAME}
          </div>
        </motion.div>

        <motion.div
          className={styles.footerRight}
          initial={{ opacity: 0, x: 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.3 }}
        >
          <div className={styles.footerItem}>
            <div className={styles.label}>Contáctanos</div>
            <a
              href={`tel:${WHATSAPP_NUMBER}`}
              className={styles.text}
              aria-label="Llamar por teléfono"
            >
              {formattedPhone}
            </a>
          </div>
        </motion.div>
      </div>
    </motion.footer>
  );
}
