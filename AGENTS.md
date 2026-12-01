# AGENTS.md — LectoApp

Fuente única de instrucciones para agentes de IA (Claude Code, Antigravity, Cursor, Copilot, Codex).
Claude Code la carga vía `@AGENTS.md` desde `CLAUDE.md`. Las reglas específicas de cada paquete
viven en `backend/AGENTS.md`, `admin/AGENTS.md` y `mobile/AGENTS.md` y se cargan al trabajar ahí.

## Proyecto

LectoApp es una plataforma educativa gamificada de comprensión lectora para estudiantes en Guatemala.
El cliente (Giovanni, sector educativo) necesita **autonomía editorial total** sobre lecturas y
preguntas: es la razón de existir del proyecto.

| Paquete | Stack | Estado |
|---|---|---|
| `backend/` | Node 22, Express 4, Prisma 5, PostgreSQL 16, Zod 3, JWT | ✅ |
| `admin/` | React 18, Vite 5, TanStack Query 5, Zustand 4 (solo auth), CSS Modules | ✅ |
| `mobile/` | React Native + Expo SDK 54, Context API, `fetch`, Jest | ✅ MVP |
| IA (`backend/src/modules/ai`) | Ollama local (100 % self-hosted, sin APIs externas) | 🚧 en curso |
| Redis | — | 🔲 Fase 2, sin instalar a propósito (ADR-009) |

Cada paquete tiene su propio `package.json` y lockfile; no hay workspace raíz.
Package manager: **pnpm** (nunca npm/yarn/npx; usar `pnpm exec`).

## Comandos

Correr siempre dentro de la carpeta del paquete.

```bash
# backend/
pnpm check                                 # lint + test + build (equivale a CI)
pnpm test                                  # Vitest, suite completa
pnpm exec vitest run tests/modules/auth    # un archivo o carpeta
pnpm test:coverage                         # con umbrales de cobertura (CI)
pnpm exec prisma generate                  # obligatorio antes de tsc/vitest en un clone limpio
pnpm exec prisma migrate dev --name <descripcion_snake_case>

# admin/
pnpm check                                 # lint + test + build + presupuesto de bundle
pnpm exec vitest run src/components/readings
pnpm build-storybook --quiet               # CI también lo corre
pnpm tokens:build                          # regenera tokens de admin, mobile y portfolio desde contracts/design-tokens.json

# mobile/
pnpm typecheck && pnpm test                # tsc --noEmit + Jest
pnpm start                                 # Metro / Expo Go
```

CI (`.github/workflows/ci.yml`) corre lint, `test:coverage` y build en `backend/` y `admin/`.
Una tarea no está terminada sin `pnpm check` en verde en cada paquete tocado.

## Reglas transversales

- Idioma: responder en español; comentarios de código y mensajes de error de la API en español.
  Logs: seguir el idioma del archivo que se toca.
- Leer el archivo completo antes de modificarlo; tocar solo lo que pide la tarea.
- No instalar dependencias ni cambiar `tsconfig`, `package.json` o `schema.prisma` sin consultarlo.
  Librerías prohibidas: moment, lodash, axios (backend), jQuery (lista completa en `docs/TECHSTACK.md`).
- TypeScript estricto: sin `any` en código de producción (se tolera en mocks de test), tipos de
  retorno explícitos en funciones públicas, `interface` para contratos y `type` para uniones.
- Tokens de diseño: la fuente es `contracts/design-tokens.json`. Nunca editar a mano los archivos `tokens.generated.ts` / `tokens.css`; cambiar la fuente y correr `pnpm tokens:build` en `admin/`. Sin colores literales fuera de la capa de tokens (lo hacen cumplir los tests).
- Secretos solo en `.env` (nunca versionado; plantillas en `.env.example`).
- Todo endpoint responde `{ success, data, error, meta? }` con `meta = { page, limit, total, totalPages }`.
  Nunca stack traces en respuestas HTTP.
- Código nuevo con tests. Al cerrar una tarea, actualizar `docs/TASKS.md` y, si cambió un contrato o
  modelo, `docs/api-reference.md` / `docs/data-model.md` y `contracts/api.contract.json`.

## Dominio

- Niveles de comprensión de cada pregunta: **Literal** (lo que dice el texto), **Inferencial**
  (lo implícito) y **Crítico** (evaluar y opinar).
- Progresión del estudiante: Principiante → Intermedio → Avanzado → Experto → Supremo.
- Regla central: un cuestionario se aprueba con **≥ 70 %**, y entonces la lectura cuenta como
  completada. El estudiante debe completar todas las lecturas de su nivel para avanzar al siguiente.

## Documentación (leer según la tarea, no todo)

`docs/PRD.md` (qué y por qué) · `docs/ARCHITECTURE.md` (ADRs y riesgos) · `docs/CONVENTIONS.md` (naming y patrones)
· `docs/TECHSTACK.md` (versiones y librerías prohibidas) · `docs/TASKS.md` (estado actual) ·
`docs/SEC_IMPLEMENTATION.md` (seguridad) · `docs/api-reference.md` · `docs/data-model.md`.

## Decisiones pendientes (preguntar, no asumir)

- ¿Registro de estudiantes libre o por institución?
- ¿Hosting en Railway, Render o VPS propio?
- Umbral de aprobación: ¿70 % fijo o configurable por el admin?
