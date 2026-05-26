// Formulario de login (especifico de la feature auth).
import { useState, type FormEvent } from 'react';
import { LogIn } from 'lucide-react';
import { Input, Card, Button } from '@/components/ui';
import { useLogin } from '../hooks/useLogin';

export function LoginForm() {
  const { login, isLoading, error } = useLogin();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    login({ email, password });
  }

  return (
    <Card className="w-full max-w-sm">
      <div className="flex items-center gap-2 mb-1">
        <div className="h-8 w-8 rounded-full bg-brand-warm" aria-hidden />
        <span className="text-xl font-semibold text-primary-800">BancoSol</span>
      </div>
      <p className="text-sm text-ink-soft mb-5">Ingresa a tu banco.</p>

      <form onSubmit={handleSubmit} className="flex flex-col gap-4">
        <Input name="email" type="email" label="Correo electrónico"
          placeholder="tu@correo.com" value={email}
          onChange={(e) => setEmail(e.target.value)} required />
        <Input name="password" type="password" label="Contraseña"
          placeholder="••••••••" value={password}
          onChange={(e) => setPassword(e.target.value)} required />

        {error && <p className="text-sm text-accent">{error}</p>}

        <Button type="submit" variant="primary" isLoading={isLoading} rightIcon={<LogIn size={18} />}>
          Ingresar
        </Button>
        <p className="text-xs text-ink-muted text-center">Demo: cualquier correo y contraseña funcionan.</p>
      </form>
    </Card>
  );
}
