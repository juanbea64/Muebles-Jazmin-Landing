/**
 * CotizacionResumen
 * Resumen de cotización (subtotal, IVA/impuesto, total y estado).
 */

import styles from './CotizacionResumen.module.css';
import type { Cotizacion } from '@/lib/types';
import { formatCOP, QUOTE_STATUS_LABELS } from '@/lib/format';

interface CotizacionResumenProps {
  cotizacion: Pick<Cotizacion, 'subtotal' | 'tax' | 'total' | 'status'>;
}

export function CotizacionResumen({ cotizacion }: CotizacionResumenProps) {
  return (
    <div className={styles.resumen}>
      <div className={styles.row}>
        <span className={styles.label}>Subtotal</span>
        <span className={styles.value}>{formatCOP(cotizacion.subtotal)}</span>
      </div>
      <div className={styles.row}>
        <span className={styles.label}>IVA (19%)</span>
        <span className={styles.value}>{formatCOP(cotizacion.tax)}</span>
      </div>
      <div className={`${styles.row} ${styles.total}`}>
        <span className={styles.label}>Total</span>
        <span className={`${styles.value} ${styles.totalValue}`}>
          {formatCOP(cotizacion.total)}
        </span>
      </div>
      <div className={styles.estado}>
        <span className={styles.labelEstado}>Estado</span>
        <span className={styles.badgeEstado}>
          {QUOTE_STATUS_LABELS[cotizacion.status] ?? cotizacion.status}
        </span>
      </div>
    </div>
  );
}
