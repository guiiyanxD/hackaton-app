# BancoSol — Proyecto base

Aplicación **React + TypeScript + Vite + Tailwind v3** con arquitectura **feature-based**, componentes completos y tematizados con la identidad de marca BancoSol (morado + naranja, Graphik, esquinas redondeadas). Es el proyecto definitivo: combina la estructura de carpetas deseada con los componentes ya implementados. Listo para construir las features reales encima.

## Arrancar

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # build de producción (tsc + vite)
npm run preview  # previsualizar la build (no abras dist/index.html directamente)
```

Requiere Node 18+.

## Qué incluye, ya funcional

- **Login con mock** (`/login`): cualquier correo y contraseña válidos inician sesión. Guarda el usuario en el store de Zustand.
- **Rutas protegidas**: `/dashboard` exige sesión; sin ella redirige a `/login` (`routes/ProtectedRoute.tsx`).
- **Dashboard** (`/dashboard`) con datos de ejemplo: tarjetas de métricas, gráficos (barras, líneas, progreso circular), tabla de clientes con orden/filtro/paginación, y formulario multipart con adjuntos y barra de progreso.
- **Navbar** responsive con Headless UI.

## Estructura

```
src/
├── assets/styles/globals.css   # ÚNICO CSS (Tailwind + @font-face Graphik)
├── components/
│   ├── ui/        # Button, Input, Card, Badge, DataTable (genéricos)
│   ├── layout/    # Navbar
│   └── charts/    # BrandBarChart, BrandLineChart, BrandProgress
├── features/
│   ├── auth/      # LoginForm, useLogin, authService (mock) + AuthPage
│   └── dashboard/ # StatsCards, DashboardCharts, ClientesTable,
│                  # FileUpload, SolicitudForm + DashboardPage
├── hooks/         # hooks compartidos (useMediaQuery)
├── context/       # ThemeContext (estado que cambia poco)
├── store/         # useAppStore (Zustand: sesión, toasts, UI)
├── services/      # api.ts (cliente base)
├── lib/           # cn (clsx), uploadMultipart
├── utils/         # formatDate
├── types/         # tipos compartidos (Cliente, Credenciales)
├── routes/        # AppRouter, ProtectedRoute
├── App.tsx · main.tsx · vite-env.d.ts
```

### Reglas de organización

1. **Genérico vs negocio.** Reutilizable y sin lógica de negocio → `components/`. Atado a una funcionalidad → dentro de su `features/<x>/components`.
2. **Regla de promoción.** Todo nace dentro de su feature; sube a `hooks/`, `services/` o `types/` globales solo cuando lo usan 2+ features.
3. **`store/` (Zustand) vs `context/`.** Zustand para estado de app (sesión, datos, UI); Context para valores que cambian poco (tema, idioma).
4. **`lib/` vs `utils/`.** `lib/` = utilidades técnicas genéricas; `utils/` = helpers de dominio.
5. **Solo Tailwind.** Sin `.css` por componente; el único CSS es `globals.css`.

## Conexión al backend

- **Login real:** reemplaza el cuerpo de `features/auth/services/authService.ts` por `api.post('/auth/login', cred)`.
- **Formulario multipart:** cambia la constante `ENDPOINT` en `features/dashboard/components/SolicitudForm.tsx`. El backend debe aceptar `multipart/form-data` con campos `nombre/email/monto` y archivos en `documentos`.
- **Tabla:** `ClientesTable` usa datos de ejemplo embebidos; sustitúyelos por una llamada al servicio.
- Base URL de la API: variable `VITE_API_URL` (ver `services/api.ts`).

## Notas

- **Graphik** es una fuente comercial (no gratuita). Coloca los `.woff2` con licencia en `public/fonts/`; sin licencia se usa la pila `system-ui` de respaldo automáticamente. Alternativa libre similar: *Inter* o *Manrope*.
- El chunk del dashboard supera 500 kB por recharts; si importa, aplica code-splitting adicional o `manualChunks`.

## Verificación

Compila en TypeScript estricto (`tsc --noEmit` sin errores) y genera build de producción correctamente (2547 módulos; `AuthPage` y `DashboardPage` como chunks separados por lazy-loading).
