/**
 * CotizacionForm
 * Formulario para agregar ítems a una cotización y listar los existentes.
 */

'use client';

import { useState } from 'react';
import styles from './CotizacionForm.module.css';
import type { ItemCotizacion } from '@/lib/types';
import { formatCOP } from '@/lib/format';

interface CotizacionFormProps {
  items: ItemCotizacion[];
  onAdd: (item: ItemCotizacion) => void;
  onRemove: (id: string) => void;
}

interface FormValues {
  description: string;
  category: string;
  quantity: string;
  unitPrice: string;
}

const EMPTY_FORM: FormValues = {
  description: '',
  category: '',
  quantity: '1',
  unitPrice: '',
};

export function CotizacionForm({ items, onAdd, onRemove }: CotizacionFormProps) {
  const [form, setForm] = useState<FormValues>(EMPTY_FORM);
  const [formError, setFormError] = useState<string | null>(null);

  const quantity = Number(form.quantity);
  const unitPrice = Number(form.unitPrice);
  const canSubmit =
    form.description.trim().length > 0 &&
    form.category.trim().length > 0 &&
    Number.isFinite(quantity) &&
    quantity > 0 &&
    Number.isFinite(unitPrice) &&
    unitPrice >= 0 &&
    form.unitPrice !== '';

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!canSubmit) {
      setFormError('Completa descripción, categoría, cantidad y precio unitario.');
      return;
    }

    onAdd({
      id: crypto.randomUUID(),
      description: form.description.trim(),
      category: form.category.trim(),
      quantity,
      unitPrice,
      subtotal: Math.round(quantity * unitPrice),
    });

    setForm(EMPTY_FORM);
    setFormError(null);
  };

  return (
    <div className={styles.formContainer}>
      <form className={styles.form} onSubmit={handleSubmit} noValidate>
        <div className={styles.row}>
          <div className={styles.field}>
            <label className={styles.label} htmlFor="item-description">
              Descripción
            </label>
            <input
              id="item-description"
              className={styles.input}
              type="text"
              placeholder="Ej: Comedor de roble 6 sillas"
              value={form.description}
              onChange={(e) => setForm({ ...form, description: e.target.value })}
              required
            />
          </div>
          <div className={styles.field}>
            <label className={styles.label} htmlFor="item-category">
              Categoría
            </label>
            <input
              id="item-category"
              className={styles.input}
              type="text"
              placeholder="Ej: Comedor"
              value={form.category}
              onChange={(e) => setForm({ ...form, category: e.target.value })}
              required
            />
          </div>
        </div>

        <div className={styles.row}>
          <div className={styles.field}>
            <label className={styles.label} htmlFor="item-quantity">
              Cantidad
            </label>
            <input
              id="item-quantity"
              className={styles.input}
              type="number"
              min="1"
              step="1"
              value={form.quantity}
              onChange={(e) => setForm({ ...form, quantity: e.target.value })}
              required
            />
          </div>
          <div className={styles.field}>
            <label className={styles.label} htmlFor="item-unit-price">
              Precio unitario (COP)
            </label>
            <input
              id="item-unit-price"
              className={styles.input}
              type="number"
              min="0"
              step="1000"
              placeholder="0"
              value={form.unitPrice}
              onChange={(e) => setForm({ ...form, unitPrice: e.target.value })}
              required
            />
          </div>
          <button type="submit" className={styles.btnAdd} disabled={!canSubmit}>
            Agregar ítem
          </button>
        </div>

        {formError && (
          <p className={styles.formError} role="alert">
            {formError}
          </p>
        )}
      </form>

      {items.length > 0 && (
        <div className={styles.itemsList}>
          <h3 className={styles.itemsTitle}>Ítems de la cotización</h3>
          <ul className={styles.itemsUl}>
            {items.map((item) => (
              <li key={item.id} className={styles.itemLi}>
                <span className={styles.itemDesc}>
                  <strong>{item.description}</strong>
                  <span className={styles.itemMeta}>
                    {item.category} · {item.quantity} × {formatCOP(item.unitPrice)}
                  </span>
                </span>
                <span className={styles.itemSubtotal}>{formatCOP(item.subtotal)}</span>
                <div className={styles.itemActions}>
                  <button
                    type="button"
                    className={styles.btnRemove}
                    onClick={() => onRemove(item.id)}
                    aria-label={`Eliminar ítem ${item.description}`}
                  >
                    ×
                  </button>
                </div>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}
