'use client';

import { useEffect } from 'react';

import LoginForm from '@/components/login-form';
import { useInitializeAuth, useIsLoginOpen } from '@/store/auth';

export function Providers({ children }: { children: React.ReactNode }) {
  const initialize = useInitializeAuth();
  const isLoginOpen = useIsLoginOpen();

  useEffect(() => {
    const unsubscribe = initialize();
    return unsubscribe;
  }, [initialize]);

  return (
    <>
      {children}
      {isLoginOpen && <LoginForm />}
    </>
  );
}
