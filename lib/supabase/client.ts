/**
 * Supabase admin client (server-only, optional)
 *
 * IMPORTANT:
 * - Never import this file from a Client Component ('use client') or from
 *   hooks/services used in the browser. It would leak the service role key
 *   or crash with "Missing Supabase environment variables on server".
 * - Lazy initialization: does not throw at module evaluation time.
 * - The app itself uses the browser client + RLS. This is only for scripts
 *   or server-only tasks that truly need to bypass RLS.
 */

import { createClient, type SupabaseClient } from '@supabase/supabase-js';

let adminClient: SupabaseClient | null = null;

export function getSupabaseAdmin(): SupabaseClient {
  const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const supabaseServiceKey = process.env.SUPABASE_SERVICE_ROLE_KEY;

  if (!supabaseUrl || !supabaseServiceKey) {
    throw new Error(
      'Missing Supabase server env vars (NEXT_PUBLIC_SUPABASE_URL / SUPABASE_SERVICE_ROLE_KEY).'
    );
  }

  if (!adminClient) {
    adminClient = createClient(supabaseUrl, supabaseServiceKey, {
      auth: {
        autoRefreshToken: false,
        persistSession: false,
      },
    });
  }

  return adminClient;
}
