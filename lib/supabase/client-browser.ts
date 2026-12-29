/**
 * Supabase client (browser-side)
 * Uses the public anon/publishable key. Safe for the browser.
 * Access control is enforced by Row Level Security (RLS) in Supabase.
 */

import { createBrowserClient } from '@supabase/ssr';
import type { SupabaseClient } from '@supabase/supabase-js';

let browserClient: SupabaseClient | null = null;

export function createClientBrowser(): SupabaseClient {
  if (!browserClient) {
    const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
    const key = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

    if (!url || !key) {
      throw new Error(
        'Missing Supabase browser env vars (NEXT_PUBLIC_SUPABASE_URL / NEXT_PUBLIC_SUPABASE_ANON_KEY). Reinicia el servidor después de editar .env.local.'
      );
    }

    browserClient = createBrowserClient(url, key);
  }

  return browserClient;
}
