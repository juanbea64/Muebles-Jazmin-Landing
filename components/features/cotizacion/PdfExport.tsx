/**
 * PdfExport
 * Botón para imprimir / guardar la cotización como PDF (usa el diálogo de impresión del navegador).
 */

import styles from './PdfExport.module.css';

interface PdfExportProps {
  onDownload: () => void;
  disabled?: boolean;
  className?: string;
  label?: string;
}

export function PdfExport({
  onDownload,
  disabled = false,
  className = '',
  label = 'Descargar cotización PDF',
}: PdfExportProps) {
  return (
    <button
      type="button"
      className={`${styles.btn} ${disabled ? styles.disabled : ''} ${className}`}
      onClick={onDownload}
      disabled={disabled}
    >
      <span aria-hidden="true">↓</span> {label}
    </button>
  );
}
