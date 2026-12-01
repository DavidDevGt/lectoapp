# admin/ — reglas del panel de administración

Complementa el `AGENTS.md` raíz. Detalle de patrones en `docs/CONVENTIONS.md`.

- Componentes funcionales en `src/components/<dominio>/`; páginas en `src/pages/`. Máximo unas 200 líneas por componente.
- Estilos con CSS Modules (`*.module.css`) y los tokens de `src/styles/`. Nunca Tailwind.
- Datos del servidor: un hook de TanStack Query por recurso (`src/hooks/useX.ts`) sobre un service
  (`src/services/x.service.ts`) que usa `api-client.ts`. No llamar a `fetch` desde componentes.
- Zustand solo para la sesión (`src/stores/`). El resto del estado es de servidor (TanStack Query) o local.
- Tests con Vitest + Testing Library, renderizando con `src/test/renderWithProviders.tsx`. Accesibilidad
  verificada con `src/test/axe.ts`.
- En desarrollo, Vite hace proxy de `/api` a `localhost:3000` (`vite.config.ts`).
- `pnpm size` impone un presupuesto de bundle (gzip). Subirlo es una decisión explícita, no un arreglo
  para que pase CI: preferir lazy loading de rutas o librerías pesadas (Recharts).
