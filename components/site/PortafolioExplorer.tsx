'use client';

/**
 * PortafolioExplorer
 * Carga los proyectos publicados (Supabase), permite filtrar por categoría libre y buscar,
 * y abre el detalle en modal. Si la base está vacía o falla, muestra los trabajos de muestra.
 */

import { useEffect, useMemo, useState } from 'react';
import { useProyectos } from '@/hooks/use-proyectos';
import { SAMPLE_PROJECTS } from '@/lib/sample-projects';
import { ProyectoFilters } from '@/components/features/portafolio/ProyectoFilters';
import { ProyectoGrid } from '@/components/features/portafolio/ProyectoGrid';
import { ProyectoModal } from '@/components/features/portafolio/ProyectoModal';
import type { Proyecto } from '@/lib/types';
import styles from './PortafolioExplorer.module.css';

function projectSlug(value: string): string {
  return value
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '');
}

export function PortafolioExplorer() {
  const { data, loading, error, refetch } = useProyectos({
    pageSize: 100,
    soloPublicados: true,
  });

  const [category, setCategory] = useState<string | null>(null);
  const [search, setSearch] = useState('');
  const [selected, setSelected] = useState<Proyecto | null>(null);
  const [requestedProjectSlug, setRequestedProjectSlug] = useState<string | null>(null);

  useEffect(() => {
    const slug = new URLSearchParams(window.location.search).get('proyecto');
    if (slug) setRequestedProjectSlug(slug);
  }, []);

  const usingFallback = !loading && (Boolean(error) || data.length === 0);
  const all = usingFallback ? SAMPLE_PROJECTS : data;

  useEffect(() => {
    if (!requestedProjectSlug || loading) return;

    const project = all.find((item) => projectSlug(item.title) === requestedProjectSlug);
    if (project) {
      setSelected(project);
    } else {
      setSearch(requestedProjectSlug.replace(/-/g, ' '));
    }
    setRequestedProjectSlug(null);
  }, [all, loading, requestedProjectSlug]);

  const closeProject = () => {
    setSelected(null);
    const url = new URL(window.location.href);
    url.searchParams.delete('proyecto');
    window.history.replaceState(window.history.state, '', `${url.pathname}${url.search}${url.hash}`);
  };

  const categories = useMemo(
    () => Array.from(new Set(all.map((p) => p.category))).sort((a, b) => a.localeCompare(b, 'es')),
    [all]
  );

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return all.filter((p) => {
      const matchCategory = !category || p.category === category;
      const matchSearch =
        !q ||
        [p.title, p.category, p.location, p.description].some((value) =>
          value.toLowerCase().includes(q)
        );
      return matchCategory && matchSearch;
    });
  }, [all, category, search]);

  const clearFilters = () => {
    setCategory(null);
    setSearch('');
  };

  if (loading) {
    return (
      <div className={styles.skeletonGrid} aria-label="Cargando proyectos">
        {Array.from({ length: 6 }).map((_, i) => (
          <div key={i} className={styles.skeleton} />
        ))}
      </div>
    );
  }

  return (
    <div>
      {usingFallback && error && (
        <div className={styles.notice} role="status">
          <span>
            No pudimos conectar con el portafolio en línea. Te mostramos una selección de
            trabajos del taller.
          </span>
          <button type="button" onClick={refetch} className={styles.retry}>
            Reintentar
          </button>
        </div>
      )}

      <ProyectoFilters
        categories={categories}
        selectedCategory={category}
        onSelectCategory={setCategory}
        search={search}
        onSearchChange={setSearch}
        total={filtered.length}
      />

      {filtered.length === 0 ? (
        <div className={styles.empty}>
          <p className={styles.emptyTitle}>No encontramos proyectos con esos filtros.</p>
          <p className={styles.emptyText}>
            Prueba con otra categoría o limpia la búsqueda para ver todo el portafolio.
          </p>
          <button type="button" className={styles.clear} onClick={clearFilters}>
            Limpiar filtros
          </button>
        </div>
      ) : (
        <ProyectoGrid proyectos={filtered} onOpen={setSelected} />
      )}

      <ProyectoModal proyecto={selected} onClose={closeProject} />
    </div>
  );
}
