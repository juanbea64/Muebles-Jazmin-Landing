'use client';

/**
 * Hook for admin authentication
 * Delegates to Supabase auth via browser client
 */

import { useState, useCallback, useEffect } from 'react';
import { createClientBrowser } from '@/lib/supabase/client-browser';
import type { User } from '@supabase/supabase-js';

export function useAuth() {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const supabase = createClientBrowser();

    // Get initial session
    supabase.auth.getSession().then(({ data: { session }, error }) => {
      setUser(session?.user ?? null);
      setLoading(false);
      if (error) setError(error.message);
    });

    // Listen for auth changes
    const { data: authListener } = supabase.auth.onAuthStateChange((_event, session) => {
      setUser(session?.user ?? null);
      setLoading(false);
    });

    return () => {
      authListener.subscription.unsubscribe();
    };
  }, []);

  const signIn = useCallback(async (email: string, password: string) => {
    setLoading(true);
    setError(null);
    const supabase = createClientBrowser();
    const { error } = await supabase.auth.signInWithPassword({ email, password });
    setLoading(false);
    if (error) {
      setError(error.message);
      return { success: false, error: error.message };
    }
    return { success: true };
  }, []);

  const signOut = useCallback(async () => {
    setLoading(true);
    setError(null);
    const supabase = createClientBrowser();
    const { error } = await supabase.auth.signOut();
    setLoading(false);
    if (error) {
      setError(error.message);
      return { success: false, error: error.message };
    }
    return { success: true };
  }, []);

  return { user, loading, error, signIn, signOut, isAuthenticated: !!user };
}
