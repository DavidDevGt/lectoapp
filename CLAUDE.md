@AGENTS.md

# Claude Code en este repo

Las reglas del proyecto están en `AGENTS.md` (importado arriba) y en el `AGENTS.md` de cada paquete,
que Claude Code carga al tocar archivos de `backend/`, `admin/` o `mobile/`. Este archivo solo agrega
lo propio de Claude Code. Preferencias personales: `CLAUDE.local.md` (ignorado por git).

## Lo que se aplica de forma determinista (`.claude/settings.json`)

- Leer o editar archivos `.env` está denegado por permisos. Usar `.env.example` como referencia.
- Un hook (`.claude/hooks/protect-migrations.mjs`) bloquea editar migraciones de Prisma ya versionadas
  en git. Para cambiar el schema, crear una migración nueva.
- Comandos de verificación (`pnpm test`, `lint`, `build`, `check`, `typecheck`, `prisma generate`) están
  pre-aprobados. `git push` y `prisma migrate reset` siempre piden confirmación.

## Pipeline de subagentes (`.claude/agents/`)

Para features o cambios de lógica de negocio con alcance claro, usar `/pipeline <tarea>`
(`.claude/skills/pipeline/`): especificador → codificador (TDD) → limpiador → arquitecto → hardener → qa.
No usarlo para fixes de una línea, cambios cosméticos ni exploración: el costo de 6 fases no se justifica.
Cualquier subagente se puede invocar suelto; por ejemplo, `qa` como verificación independiente antes de un PR.

## Verificación

Demostrar con evidencia, no con afirmaciones: citar el comando y su resultado. Antes de dar algo por
terminado, correr `pnpm check` (o `pnpm typecheck && pnpm test` en `mobile/`) en cada paquete tocado.
