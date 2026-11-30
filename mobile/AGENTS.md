# mobile/ — reglas de la app del estudiante

Complementa el `AGENTS.md` raíz.

- Expo **SDK 54** (React Native 0.81, React 19.1; ver `package.json`). Las APIs de Expo cambian entre SDKs:
  antes de usar una, consultar la documentación de esa versión en https://docs.expo.dev/versions/v54.0.0/
  y no la de `latest`.
- Objetivo: Android de gama baja (2 GB de RAM). Para listas de largo variable, usar `FlatList`, nunca
  `ScrollView` con `.map()`. Evitar re-renders innecesarios.
- HTTP solo a través de `src/api/http.ts`, que maneja timeout, rotación de refresh token y errores tipados
  (`ApiError` / `AbortedError`). No tragar errores.
- Estado de sesión en `src/context/AuthContext.tsx` (Context API). Sin librerías de estado global.
- Colores y estilos desde `src/theme/`. `tokens.generated.ts` es generado desde `contracts/design-tokens.json` (ver `AGENTS.md` raíz); no editarlo a mano. Navegación en `src/navigation/`.
- Tests con Jest (`jest-expo`) en carpetas `__tests__/` junto al código. Verificar con `pnpm typecheck && pnpm test`.
