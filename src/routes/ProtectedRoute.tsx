// Guard de rutas: si no hay sesion en el store, redirige a /login.
import { Navigate } from 'react-router-dom';
import { useAppStore } from '@/store/useAppStore';
import type { ReactNode } from 'react';

export function ProtectedRoute({ children }: { children: ReactNode }) {
  const user = useAppStore((s) => s.user);
  if (!user) return <Navigate to="/login" replace />;
  return <>{children}</>;
}
