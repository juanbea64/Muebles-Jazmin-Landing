/**
 * Supabase Storage service (browser client + RLS)
 * Buckets: `projects`, `sketches`, `materials` (todos públicos para lectura)
 * Subida/eliminación requieren sesión autenticada.
 */

import { createClientBrowser } from '@/lib/supabase/client-browser';

export type StorageBucket = 'projects' | 'sketches' | 'materials';

export interface UploadResult {
  path: string;
  url: string;
  error?: string;
}

/**
 * Sube un archivo a un bucket de Supabase Storage
 */
export async function uploadImage(
  file: File,
  bucket: StorageBucket,
  folder = 'uploads'
): Promise<UploadResult> {
  try {
    const supabase = createClientBrowser();
    const fileExt = file.name.split('.').pop() ?? 'jpg';
    const fileName = `${folder}/${crypto.randomUUID()}.${fileExt}`;

    const { error } = await supabase.storage.from(bucket).upload(fileName, file, {
      cacheControl: '3600',
      upsert: false,
    });

    if (error) throw error;

    const { data: urlData } = supabase.storage.from(bucket).getPublicUrl(fileName);

    return {
      path: fileName,
      url: urlData.publicUrl,
    };
  } catch (error) {
    const message = error instanceof Error ? error.message : 'Error al subir imagen';
    return { path: '', url: '', error: message };
  }
}

/**
 * Elimina una imagen de un bucket
 */
export async function deleteImage(
  bucket: StorageBucket,
  filePath: string
): Promise<{ error?: string }> {
  try {
    const supabase = createClientBrowser();
    const { error } = await supabase.storage.from(bucket).remove([filePath]);

    if (error) throw error;

    return {};
  } catch (error) {
    const message = error instanceof Error ? error.message : 'Error al eliminar imagen';
    return { error: message };
  }
}

/**
 * Obtiene la URL pública de un archivo en un bucket
 */
export function getImageUrl(bucket: StorageBucket, filePath: string): string {
  const supabase = createClientBrowser();
  const { data } = supabase.storage.from(bucket).getPublicUrl(filePath);
  return data.publicUrl;
}
