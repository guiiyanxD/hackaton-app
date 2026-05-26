// Componente raiz: providers globales + router.
import { ThemeProvider } from './context/ThemeContext';
import { AppRouter } from './routes/AppRouter';

export function App() {
  return (
    <ThemeProvider>
      <AppRouter />
    </ThemeProvider>
  );
}
