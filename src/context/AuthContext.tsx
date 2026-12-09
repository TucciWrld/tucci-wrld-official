import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import { signUp as apiSignUp, signIn as apiSignIn, signOut as apiSignOut, getStoredSession, clearSession } from '../lib/nfrApi';
import type { NfrSession } from '../lib/nfrApi';

type AuthValue = {
  session: NfrSession | null;
  loading: boolean;
  signIn: (email: string, password: string) => Promise<void>;
  signUp: (email: string, password: string, name: string) => Promise<{ needsConfirm: boolean }>;
  signOut: () => void;
};

const AuthContext = createContext<AuthValue | null>(null);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [session, setSession] = useState<NfrSession | null>(() => getStoredSession());
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    setSession(getStoredSession());
  }, []);

  const signIn = useCallback(async (email: string, password: string) => {
    setLoading(true);
    try {
      const s = await apiSignIn(email, password);
      setSession(s);
    } finally {
      setLoading(false);
    }
  }, []);

  const signUp = useCallback(async (email: string, password: string, name: string) => {
    setLoading(true);
    try {
      const s = await apiSignUp(email, password, name);
      if (s) setSession(s);
      return { needsConfirm: !s };
    } finally {
      setLoading(false);
    }
  }, []);

  const signOut = useCallback(() => {
    apiSignOut();
    clearSession();
    setSession(null);
  }, []);

  const value = useMemo(() => ({ session, loading, signIn, signUp, signOut }), [session, loading, signIn, signUp, signOut]);
  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used within AuthProvider');
  return ctx;
}
