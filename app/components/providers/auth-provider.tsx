'use client';

import { useEffect } from 'react';
import { useAuthStore } from '@/store/auth.store';

interface AuthProviderProps {
  children: React.ReactNode;
}

export function AuthProvider({ children }: AuthProviderProps) {
  const checkAuth = useAuthStore((state) => state.checkAuth);

  useEffect(() => {
    // Only check auth on mount, let individual pages handle their own auth checks
    if (typeof window !== 'undefined') {
      checkAuth();
    }
  }, [checkAuth]);

  return <>{children}</>;
}
