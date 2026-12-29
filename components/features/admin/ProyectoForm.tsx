'use client';

/**
 * ProyectoForm
 * Formulario compartido para crear y editar proyectos (admin).
 * Sube imágenes a los buckets `projects` y `sketches` de Supabase Storage.
 */

import { useState, type ChangeEvent, type FormEvent } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import type { Proyecto } from '@/lib/types';
import { proyectoSchema } from '@/lib/validations/proyecto.schema';
import { uploadImage } from '@/lib/services/supabase-storage.service';
import { createProyecto, updateProyecto } from '@/lib/services/supabase-proyectos.service';

interface ProyectoFormProps {
  initial?: Proyecto;
}

const MAX_FILE_MB = 8;
const CATEGORY_SUGGESTIONS = [
  'Comedor',
  'Camas',
  'Cocinas integrales',
  'Closets',
  'Salas',
  'Oficinas',
  'Muebles de baño',
];

export function ProyectoForm({ initial }: ProyectoFormProps) {
  const router = useRouter();
  const isEdit = Boolean(initial);

  const [title, setTitle] = useState(initial?.title ?? '');
  const [description, setDescription] = useState(initial?.description ?? '');
  const [category, setCategory] = useState(initial?.category ?? '');
  const [location, setLocation] = useState(initial?.location ?? '');
  const [images, setImages] = useState<string[]>(initial?.images ?? []);
  const [sketches, setSketches] = useState<string[]>(initial?.sketches ?? []);
  const [published, setPublished] = useState(initial?.published ?? false);

  const [uploading, setUploading] = useState<'images' | 'sketches' | null>(null);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});

  const handleUpload = async (
    e: ChangeEvent<HTMLInputElement>,
    type: 'images' | 'sketches'
  ) => {
    const files = Array.from(e.target.files ?? []);
    e.target.value = '';
    if (files.length === 0) return;

    setError(null);
    setUploading(type);

    for (const file of files) {
      if (!file.type.startsWith('image/')) {
        setError(`"${file.name}" no es una imagen válida.`);
        continue;
      }
      if (file.size > MAX_FILE_MB * 1024 * 1024) {
        setError(`"${file.name}" supera el límite de ${MAX_FILE_MB} MB.`);
        continue;
      }

      const bucket = type === 'images' ? 'projects' : 'sketches';
      const result = await uploadImage(file, bucket, type === 'images' ? 'projects' : 'sketches');

      if (result.error || !result.url) {
        setError(
          result.error ??
            'No se pudo subir la imagen. Verifica que el bucket exista y que tu sesión esté activa.'
        );
        continue;
      }

      if (type === 'images') {
        setImages((prev) => [...prev, result.url]);
      } else {
        setSketches((prev) => [...prev, result.url]);
      }
    }

    setUploading(null);
  };

  const removeAt = (type: 'images' | 'sketches', index: number) => {
    if (type === 'images') {
      setImages((prev) => prev.filter((_, i) => i !== index));
    } else {
      setSketches((prev) => prev.filter((_, i) => i !== index));
    }
  };

  const makeCover = (index: number) => {
    setImages((prev) => {
      const next = [...prev];
      const [picked] = next.splice(index, 1);
      return [picked, ...next];
    });
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setError(null);

    const parsed = proyectoSchema.safeParse({
      title,
      description,
      category,
      location,
      images,
      sketches,
      published,
    });

    if (!parsed.success) {
      const errors: Record<string, string> = {};
      for (const issue of parsed.error.issues) {
        const key = String(issue.path[0] ?? 'form');
        if (!errors[key]) errors[key] = issue.message;
      }
      setFieldErrors(errors);
      setError('Revisa los campos marcados.');
      return;
    }

    setFieldErrors({});
    setSaving(true);

    try {
      if (isEdit && initial) {
        await updateProyecto(initial.id, parsed.data);
      } else {
        await createProyecto(parsed.data);
      }
      router.push('/admin/proyectos');
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : 'No se pudo guardar el proyecto.');
    } finally {
      setSaving(false);
    }
  };

  const busy = saving || uploading !== null;

  return (
    <form onSubmit={handleSubmit} className="admin-form" noValidate>
      {error && (
        <div className="admin-error" role="alert">
          {error}
        </div>
      )}

      <div className="admin-field">
        <label className="admin-label" htmlFor="project-title">
          Título del proyecto *
        </label>
        <input
          id="project-title"
          className="admin-input"
          type="text"
          placeholder="Ej: Comedor en roble para 6 puestos"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          required
        />
        {fieldErrors.title && <span className="admin-field-error">{fieldErrors.title}</span>}
      </div>

      <div className="admin-field">
        <label className="admin-label" htmlFor="project-description">
          Descripción *
        </label>
        <textarea
          id="project-description"
          className="admin-input admin-textarea"
          placeholder="Cuenta qué se diseñó, materiales, acabados y medidas especiales…"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          required
        />
        {fieldErrors.description && (
          <span className="admin-field-error">{fieldErrors.description}</span>
        )}
      </div>

      <div className="admin-form-grid">
        <div className="admin-field">
          <label className="admin-label" htmlFor="project-category">
            Categoría (texto libre) *
          </label>
          <input
            id="project-category"
            className="admin-input"
            type="text"
            list="category-suggestions"
            placeholder="Ej: Cocinas integrales"
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            required
          />
          <datalist id="category-suggestions">
            {CATEGORY_SUGGESTIONS.map((c) => (
              <option key={c} value={c} />
            ))}
          </datalist>
          {fieldErrors.category && (
            <span className="admin-field-error">{fieldErrors.category}</span>
          )}
        </div>

        <div className="admin-field">
          <label className="admin-label" htmlFor="project-location">
            Ubicación *
          </label>
          <input
            id="project-location"
            className="admin-input"
            type="text"
            placeholder="Ej: Bogotá, Usaquén"
            value={location}
            onChange={(e) => setLocation(e.target.value)}
            required
          />
          {fieldErrors.location && (
            <span className="admin-field-error">{fieldErrors.location}</span>
          )}
        </div>
      </div>

      <div className="admin-field">
        <label className="admin-label" htmlFor="project-images">
          Fotos del proyecto * <small>(la primera es la portada)</small>
        </label>
        <input
          id="project-images"
          className="admin-input admin-file"
          type="file"
          accept="image/*"
          multiple
          onChange={(e) => handleUpload(e, 'images')}
          disabled={uploading !== null}
        />
        {uploading === 'images' && <span className="admin-hint">Subiendo imágenes…</span>}
        {fieldErrors.images && <span className="admin-field-error">{fieldErrors.images}</span>}
        {images.length > 0 && (
          <div className="admin-uploaded">
            {images.map((url, i) => (
              <div key={`${url}-${i}`} className="admin-upload-item">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={url} alt={`Foto ${i + 1}`} className="admin-thumb-sm" />
                {i === 0 ? (
                  <span className="admin-cover-tag">Portada</span>
                ) : (
                  <button
                    type="button"
                    className="admin-thumb-action"
                    onClick={() => makeCover(i)}
                  >
                    Usar portada
                  </button>
                )}
                <button
                  type="button"
                  className="admin-thumb-remove"
                  onClick={() => removeAt('images', i)}
                  aria-label={`Quitar foto ${i + 1}`}
                >
                  ×
                </button>
              </div>
            ))}
          </div>
        )}
      </div>

      <div className="admin-field">
        <label className="admin-label" htmlFor="project-sketches">
          Bocetos y planos <small>(opcional)</small>
        </label>
        <input
          id="project-sketches"
          className="admin-input admin-file"
          type="file"
          accept="image/*"
          multiple
          onChange={(e) => handleUpload(e, 'sketches')}
          disabled={uploading !== null}
        />
        {uploading === 'sketches' && <span className="admin-hint">Subiendo bocetos…</span>}
        {sketches.length > 0 && (
          <div className="admin-uploaded">
            {sketches.map((url, i) => (
              <div key={`${url}-${i}`} className="admin-upload-item">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={url} alt={`Boceto ${i + 1}`} className="admin-thumb-sm" />
                <button
                  type="button"
                  className="admin-thumb-remove"
                  onClick={() => removeAt('sketches', i)}
                  aria-label={`Quitar boceto ${i + 1}`}
                >
                  ×
                </button>
              </div>
            ))}
          </div>
        )}
      </div>

      <label className="admin-checkbox">
        <input
          type="checkbox"
          checked={published}
          onChange={(e) => setPublished(e.target.checked)}
        />
        <span>
          Publicar en el portafolio
          <small>Si está desmarcado, el proyecto queda como borrador y no se ve en el sitio.</small>
        </span>
      </label>

      <div className="admin-form-actions">
        <button type="submit" className="admin-btn-primary" disabled={busy}>
          {saving ? 'Guardando…' : isEdit ? 'Guardar cambios' : 'Crear proyecto'}
        </button>
        <Link href="/admin/proyectos" className="admin-btn-secondary">
          Cancelar
        </Link>
      </div>
    </form>
  );
}
