// Servicio de auth. MOCK: simula una llamada de red con un retardo.
// Reemplaza el cuerpo por api.post('/auth/login', credenciales) cuando exista backend.
import type { Credenciales } from '@/types';
import type { User } from '@/store/useAppStore';

export async function login(cred: Credenciales): Promise<User> {
  await new Promise((r) => setTimeout(r, 600)); // simula latencia
  if (!cred.email || !cred.password) throw new Error('Credenciales incompletas');
  // MOCK: cualquier credencial no vacia es valida.
  return { id: 'u-1', nombre: 'Usuario Demo', email: cred.email };
}
