// Pagina de la feature 'auth'.
import { LoginForm } from './components/LoginForm';

export function AuthPage() {
  return (
    <main className="min-h-screen grid place-items-center bg-brand-home px-4">
      <LoginForm />
    </main>
  );
}
