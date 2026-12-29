/**
 * ProyectoFilters
 * Filtros del portafolio: categorías derivadas de los datos (texto libre) + búsqueda.
 */

'use client';

import styles from './ProyectoFilters.module.css';

interface ProyectoFiltersProps {
  categories: string[];
  selectedCategory: string | null;
  onSelectCategory: (category: string | null) => void;
  search: string;
  onSearchChange: (value: string) => void;
  total: number;
}

export function ProyectoFilters({
  categories,
  selectedCategory,
  onSelectCategory,
  search,
  onSearchChange,
  total,
}: ProyectoFiltersProps) {
  return (
    <div className={styles.wrap}>
      <div className={styles.row}>
        <div className={styles.filters} role="group" aria-label="Filtrar proyectos por categoría">
          <button
            type="button"
            className={`${styles.chip} ${selectedCategory === null ? styles.active : ''}`}
            onClick={() => onSelectCategory(null)}
            aria-pressed={selectedCategory === null}
          >
            Todos
          </button>
          {categories.map((category) => (
            <button
              key={category}
              type="button"
              className={`${styles.chip} ${selectedCategory === category ? styles.active : ''}`}
              onClick={() => onSelectCategory(category)}
              aria-pressed={selectedCategory === category}
            >
              {category}
            </button>
          ))}
        </div>

        <label className={styles.searchField}>
          <span className={styles.srOnly}>Buscar proyecto</span>
          <input
            type="search"
            className={styles.search}
            placeholder="Buscar por nombre…"
            value={search}
            onChange={(e) => onSearchChange(e.target.value)}
          />
        </label>
      </div>

      <p className={styles.count} aria-live="polite">
        {total} {total === 1 ? 'proyecto' : 'proyectos'}
      </p>
    </div>
  );
}
