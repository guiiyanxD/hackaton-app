// Hook propio de auth: encapsula el flujo de login + estado.
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { login as loginService } from '../services/authService';
import { useAppStore } from '@/store/useAppStore';
import type { Credenciales } from '@/types';

export function useLogin() {
  const [isLoading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const setUser = useAppStore((s) => s.setUser);
  const navigate = useNavigate();

  async function login(cred: Credenciales) {
    setLoading(true);
    setError(null);
    try {
      const user = await loginService(cred);
      setUser(user);
      navigate('/dashboard');
    } catch (e) {
      setError(e instanceof Error ? e.message : 'Error al iniciar sesión');
    } finally {
      setLoading(false);
    }
  }

  return { login, isLoading, error };
}
