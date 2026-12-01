# backend/ — reglas de la API

Complementa el `AGENTS.md` raíz. Detalle de patrones en `docs/CONVENTIONS.md`.

## Capas

`Route → Middleware (auth, rate limit, upload) → Validator (Zod) → Controller → Service → Prisma`

- Controller: solo parsea el request, llama al service y arma la respuesta; los errores van a `next(error)`.
  Sin lógica de negocio ni acceso a Prisma.
- Service: toda la lógica de negocio. Prisma solo se usa aquí, vía el cliente de `src/config/database.ts`.
- Errores: lanzar las clases de `src/shared/errors/`; el middleware de errores las traduce al sobre estándar.
- Sin SQL crudo (`$queryRaw` / `$executeRaw`): siempre Prisma Client.
- Servicios externos (Ollama, disco) detrás de su servicio o provider (`shared/storage/StorageProvider`, ADR-007).
- `shared/` nunca importa de `modules/`.

Cada módulo en `src/modules/<dominio>/` tiene `<x>.routes.ts`, `.controller.ts`, `.service.ts`,
`.validator.ts` y, opcionalmente, `.types.ts`. Tests en `tests/` reflejando `src/` (`describe/it('should … when …')`),
con Prisma mockeado mediante `tests/helpers/prisma-mock.ts`.

## Seguridad

- Passwords con bcrypt, 12 salt rounds (`shared/utils/password.ts`).
- Zod valida la forma en el borde de cada endpoint. Además, todo texto libre del usuario que se persiste
  (`reading.title`, `reading.content`, `question.statement`, `question.explanation`, `question.options[].text`)
  pasa por `sanitizePlainText` (`shared/utils/sanitize-html.ts`) **dentro del service** en `create`/`update`,
  no en el validator. Hoy despoja todas las etiquetas; si algún día existe un editor rich-text, debe pasar a
  un allowlist explícito (`docs/ARCHITECTURE.md`, R-04).
- Refresh tokens con rotación, guardados hasheados (`shared/utils/token-hash.ts`).

## Base de datos (Prisma)

- Toda tabla tiene `id` y un timestamp de creación (`createdAt`; `UserAvatarItem` usa `purchasedAt` a propósito).
  `updatedAt` solo si el registro es mutable: `RefreshToken` y `QuizAttempt` son inmutables y no lo tienen.
- Soft delete con `deletedAt` solo en `User` y `Reading`, que son lo que un admin borra desde la UI.
  No asumir `deletedAt` en otros modelos: verificar en `schema.prisma`.
- Textos largos con `@db.Text`.
- Migraciones: editar `schema.prisma` y correr `pnpm exec prisma migrate dev --name <descripcion_snake_case>`.
  Después, `pnpm exec prisma generate` y actualizar `docs/data-model.md`.
  Las migraciones ya versionadas son inmutables; un hook de Claude Code bloquea su edición.
- Postgres local de desarrollo: contenedor Docker en el puerto **5433** (el 5432 lo ocupa un Postgres nativo de Windows).
